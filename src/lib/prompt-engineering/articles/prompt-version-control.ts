import type { Language } from "@/lib/blog/blogContent";
import type { PEArticle } from "@/lib/prompt-engineering/types";
import { keyToSlug } from "@/lib/prompt-engineering/slugs";
import { buildOgImageObject } from "@/lib/imageObjectSchema";

const OG_SLUG = keyToSlug('prompt-version-control');

export const article: Partial<Record<Language, PEArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    last_full_refresh: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Team Operations & Governance',
    designSkin: 'hub',
    heroImage: '/images/prompt-version-control-overview-hero-en.webp',
    title: 'Prompt Version Control: Tracking, Rollback & Team Workflows',
    intro: 'Unversioned prompts fail silently — without a change history, there is no rollback path when a prompt update degrades output quality or breaks downstream parsers. Semantic versioning (MAJOR.MINOR.PATCH), git branch workflows, automated regression tests, and structured changelogs apply the same discipline to prompt management that software teams already use for code.',
    publishDate: '2026-04-30',
    dateModified: '2026-12-23',
    lastFactChecked: '2026-12-23',
    educationalLevel: 'Advanced',
    audience: 'Developers managing LLM prompts in production, prompt engineers, engineering team leads',
    primaryTerm: 'Prompt Version Control',
    readTime: '10 min read',
    seoTitle: 'Prompt Version Control: Git, Semver & Rollback Guide',
    metaDescription: 'Prompt version control with git and semver: track every change, roll back in one step and see how Langfuse, LangSmith and MLflow handle versions.',
    toc: [
      { label: 'Why Version Control', anchor: 'why-version-control' },
      { label: 'Semantic Versioning for Prompts', anchor: 'semantic-versioning' },
      { label: 'Git Workflow Setup', anchor: 'git-workflow' },
      { label: 'Changelog Requirements', anchor: 'changelog' },
      { label: 'Rollback Strategies', anchor: 'rollback' },
      { label: 'Git or Prompt Registry', anchor: 'registry-labels' },
      { label: 'Team Collaboration', anchor: 'team-collaboration' },
      { label: 'Automated Testing', anchor: 'automated-testing' },
      { label: 'Common Mistakes', anchor: 'mistakes' },
      { label: 'Compliance & Audit', anchor: 'regional-considerations' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Related Reading', anchor: 'related-reading' },
      { label: 'Sources', anchor: 'sources' },
    ],
    leadAnswerBlock: '**Prompt version control tracks every change to an AI prompt using semantic versioning (MAJOR.MINOR.PATCH) and git workflows. It supports fast rollback, team collaboration, and regression detection — the same discipline applied to code, applied to prompts.**',
    quickFacts: [
      'Semantic versioning for prompts: MAJOR bumps on breaking output format changes, MINOR on quality improvements, PATCH on typo/clarification fixes',
      'A git revert on a prompt is a single command; without version history, the old text has to be reconstructed by hand',
      'Prompt changelogs require 5 fields: version, date, author, change type (MAJOR/MINOR/PATCH), and expected output delta',
      'Run automated regression tests against ≥10 golden test cases on every prompt PR before manual review',
      'Three branching patterns for prompts: feature/ (new capability), fix/ (regression), experiment/ (A/B test)',
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Prompt Version Control: Tracking, Rollback & Team Workflows',
      description: 'Unversioned prompts fail silently — no history means no rollback. Apply MAJOR.MINOR.PATCH versioning, git branch workflows, and automated regression tests to every prompt change.',
      datePublished: '2026-04-30',
      dateModified: '2026-12-23',
      inLanguage: 'en',
      proficiencyLevel: 'Advanced',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      url: 'https://www.promptquorum.com/prompt-engineering/prompt-version-control-workflows',
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
      image: buildOgImageObject(OG_SLUG, 'en'),
      keywords: ['prompt version control', 'prompt versioning workflow', 'git workflow for prompts', 'prompt change management', 'how to version control AI prompts'],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'git' },
        { '@type': 'SoftwareApplication', name: 'Langfuse' },
        { '@type': 'SoftwareApplication', name: 'LangSmith' },
        { '@type': 'SoftwareApplication', name: 'MLflow' },
        { '@type': 'SoftwareApplication', name: 'GitHub Actions' },
      ],
      about: [
        { '@type': 'Thing', name: 'Prompt Version Control', description: 'A system for tracking every change to an AI prompt, enabling rollback to any previous version and recording the author and reason for each modification' },
        { '@type': 'Thing', name: 'Semantic Versioning for Prompts', description: 'Application of MAJOR.MINOR.PATCH versioning to AI prompts: MAJOR for breaking output format changes, MINOR for quality improvements, PATCH for typo/clarification fixes' },
        { '@type': 'Thing', name: 'Prompt Rollback', description: 'The process of reverting an AI prompt to a previously approved version using git revert, feature flags, or environment variable overrides' },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Prompt Rollback Methods',
      inLanguage: 'en',
      numberOfItems: 3,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'git revert', description: 'Standard rollback: creates a new commit that undoes the breaking change. Typically fast, low risk, full audit trail. Recommended for non-emergency rollbacks.' },
        { '@type': 'ListItem', position: 2, name: 'Feature flag switch', description: 'Switch the flag to the previous prompt version with no deploy required. Typically executes in seconds with little or no downtime. Requires feature flags to be deployed in advance.' },
        { '@type': 'ListItem', position: 3, name: 'Environment variable override', description: 'Override the prompt content via environment variable without a code deploy. Fastest hotfix path; medium risk since changes bypass the normal review workflow.' },
      ],
    },
    sections: {
      tldrCallout: {
        callouts: [
          {
            type: 'tldr',
            label: 'TL;DR',
            text: 'Apply MAJOR.MINOR.PATCH versioning and git workflows to every prompt. Every change opens a PR, every PR runs automated regression tests, and every merge is tagged. Rollback is `git revert` — seconds to execute, full audit history preserved.',
          },
        ],
      },

      tldr: {
        title: 'Key Takeaways',
        isTldr: true,
        content: [
          '**TL;DR:** Prompt version control applies semantic versioning (MAJOR.MINOR.PATCH) and git workflows to AI prompts. Every change creates a PR, every PR runs automated regression tests, and every merge is tagged with a version. Rollback is a `git revert` away. Without version control, a quality drop is hard to detect and hard to undo.',
        ],
        items: [
          'Apply MAJOR.MINOR.PATCH to prompts: MAJOR for breaking output format changes, MINOR for quality improvements, PATCH for typo/wording fixes',
          'Store prompts in a `/prompts/` directory in git — treat them as code, not configuration',
          'Every prompt change opens a PR; automated regression tests run on every PR before manual review',
          'A prompt changelog requires 5 fields: version, date, author, change type, and expected output delta',
          'Roll back using `git revert` (standard), feature flags (zero downtime), or env variable override (hotfix)',
          'Assign one prompt owner per feature area to prevent merge conflicts and unclear accountability',
          'A golden test set of 10–20 representative inputs is a common starting point for a production prompt',
        ],
      },

      whyVersionControl: {
        id: 'why-version-control',
        title: 'Why Prompt Version Control Prevents Silent Regressions',
        content: [
          '**Without version control, a prompt change that degrades output quality leaves no trace — no error log, no diff, no rollback path.** The model returns plausible-sounding wrong answers instead of throwing exceptions. By the time the quality drop is noticed (via user complaints, accuracy metrics, or downstream parsing errors), the original prompt may be gone.',
          'Three failure modes that version control prevents: (1) Silent regression — a wording change subtly shifts model behavior, degrading output quality across thousands of requests before anyone notices. (2) No-rollback trap — without history, restoring the previous prompt requires reconstructing it from memory or old deployment logs. (3) Conflict during collaboration — two engineers edit the same prompt independently, and one overwrites the other\'s change with no record of what was lost.',
        ],
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'Prompt version control is a system that tracks every change to an AI prompt, enables rollback to any previous version, and records the author and reason for each modification.',
          },
        ],
        callouts: [
          { type: 'Warning', label: 'Silent Regression', text: 'Prompts fail silently — they return plausible-sounding wrong answers instead of errors. Your error logs will not catch quality drops. Only regression tests against a golden test set will.' },
        ],
      },

      semanticVersioning: {
        id: 'semantic-versioning',
        title: 'How Semantic Versioning Works for AI Prompts',
        content: [
          '**MAJOR.MINOR.PATCH versioning tells every caller whether a prompt change is safe to adopt without retesting their downstream code.** MAJOR means the output format changed (downstream parsers will break). MINOR means quality improved but the format is stable. PATCH means only wording or clarity changed with no behavioral impact.',
        ],
        columns: ['Change Type', 'When to Bump', 'Example', 'Backwards-Compatible?'],
        rows: [
          { 'Change Type': 'MAJOR', 'When to Bump': 'Output format changes — JSON to markdown, new required fields, field removal', 'Example': 'vX.Y.Z → v(X+1).0.0', 'Backwards-Compatible?': 'No — update all callers' },
          { 'Change Type': 'MINOR', 'When to Bump': 'Quality improvement, latency optimization, better instruction following', 'Example': 'vX.Y.Z → vX.(Y+1).0', 'Backwards-Compatible?': 'Yes — safe to adopt' },
          { 'Change Type': 'PATCH', 'When to Bump': 'Typo fix, clarification, minor wording that does not alter model behavior', 'Example': 'vX.Y.Z → vX.Y.(Z+1)', 'Backwards-Compatible?': 'Yes — no behavior change expected' },
        ],
        callouts: [
          { type: 'Key Point', label: 'MAJOR trigger', text: 'Bump MAJOR whenever downstream code that parses your prompt\'s output would break. If your output changes from a JSON array to a markdown list, that is a MAJOR bump even if the content is identical.' },
          { type: 'Pro Tip', label: 'Tag in git', text: 'Tag every version after merging: `git tag vX.Y.Z -m "Improved date reasoning in extraction prompt"`. This creates a permanent reference for rollback.' },
        ],
      },

      gitWorkflow: {
        id: 'git-workflow',
        title: 'How to Set Up a Git Workflow for Prompt Changes',
        content: [
          '**The standard workflow is: create branch → edit prompt → run regression tests → open PR → merge and tag.** Every step mirrors a software code change — because a prompt is code.',
        ],
        numberedItems: [
          'Create a feature branch: `git checkout -b feature/add-json-output`. Use prefixes `feature/` (new capability), `fix/` (regression fix), or `experiment/` (A/B test).',
          'Edit the prompt file at `/prompts/[name].txt`. Update the version comment at the top: `# version: X.Y.Z | changed: JSON output format | author: jane`.',
          'Run the automated regression suite against your golden test set (minimum 10 cases). Tests must cover: format validation, output comparison against golden answers, hallucination flag, and latency. All tests must pass before opening a PR.',
          'Open a PR with a description covering: what changed, why, which version bump (MAJOR/MINOR/PATCH), and expected output delta. Reviewer checks: clarity, hallucination risk, output format, and security.',
          'After approval, merge to main and tag the release: `git tag vX.Y.Z -m "JSON output format — MAJOR"` then `git push origin vX.Y.Z`.',
        ],
        codeBlock: `# .github/workflows/prompt-regression.yml
name: Prompt Regression Tests
on:
  pull_request:
    paths:
      - 'prompts/**'

jobs:
  test:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v7
      - name: Run prompt regression tests
        run: npm run test:prompts
        env:
          OPENAI_API_KEY: \${{ secrets.OPENAI_API_KEY }}`,
        codeLanguage: 'yaml',
        callouts: [
          { type: 'Pro Tip', label: 'Directory structure', text: 'Store prompts in `/prompts/` and test fixtures in `/prompts/tests/`. This keeps prompt files reviewable on their own, separate from application code, while staying in the same repo.' },
        ],
      },

      changelog: {
        id: 'changelog',
        itemHeadings: true,
        title: 'What Every Prompt Changelog Entry Must Include',
        content: [
          '**A prompt changelog entry requires 5 fields: version, date, author, change type, and expected output delta.** The output delta is the most important field: it describes how the model\'s response will differ after the change, so downstream callers know what to update.',
        ],
        columns: ['Field', 'Required', 'Example'],
        rows: [
          { 'Field': 'version', 'Required': 'Yes', 'Example': '`vX.Y.Z`' },
          { 'Field': 'date', 'Required': 'Yes', 'Example': '`YYYY-MM-DD`' },
          { 'Field': 'author', 'Required': 'Yes', 'Example': '`jane.smith@company.com`' },
          { 'Field': 'change type', 'Required': 'Yes', 'Example': '`MINOR — improved date extraction reasoning`' },
          { 'Field': 'expected output delta', 'Required': 'Yes', 'Example': '`Date fields now consistently use ISO 8601 (YYYY-MM-DD). Previous: MM/DD/YYYY in ~30% of edge cases.`' },
        ],
        codeBlock: `## [vX.Y.Z] — YYYY-MM-DD

**Author:** jane.smith@company.com
**Change type:** MINOR — improved date extraction reasoning
**Expected output delta:** Date fields now consistently use ISO 8601 format (YYYY-MM-DD).
  Previous behavior: returned MM/DD/YYYY in ~30% of edge cases.
  Backwards-compatible — parsers accepting ISO 8601 require no update.

**Test results:** 18/18 golden test cases passed (previously 15/18).`,
        codeLanguage: 'markdown',
        callouts: [
          { type: 'Best Practice', label: 'Write changelog first', text: 'Write the changelog entry before writing the prompt change — it forces you to clarify intent. If you cannot describe the expected output delta, you do not yet understand what you are changing.' },
        ],
      },

      rollback: {
        id: 'rollback',
        title: 'When and How to Roll Back a Prompt to a Previous Version',
        content: [
          '**`git revert` is the standard rollback path — it creates a new commit that undoes the breaking change without erasing history.** Know the rollback triggers and match the method to the urgency.',
          'Rollback triggers: (1) Production quality drop detected via accuracy metrics or user reports. (2) Security issue found in the deployed prompt. (3) Model version update breaks compatibility with the existing prompt. (4) Business logic changed making the previous output format incorrect.',
        ],
        columns: ['Rollback Method', 'Speed', 'Risk', 'When to Use'],
        rows: [
          { 'Rollback Method': '`git revert <commit>`', 'Speed': 'Seconds to create, minutes to deploy', 'Risk': 'Low — creates a documented revert commit', 'When to Use': 'Standard non-emergency rollback; preserves full audit history' },
          { 'Rollback Method': 'Feature flag switch', 'Speed': 'Seconds — no deploy required', 'Risk': 'Low — zero downtime if flags are pre-deployed', 'When to Use': 'When prompt selection is already behind a flag and the flag system is live' },
          { 'Rollback Method': 'Environment variable override', 'Speed': 'Seconds — no code deploy', 'Risk': 'Medium — bypasses normal review workflow', 'When to Use': 'Emergency hotfix only; follow up with a proper `git revert` PR immediately after' },
        ],
        callouts: [
          { type: 'Warning', label: 'Test before rollback', text: 'Run regression tests before you roll back — you may reintroduce a previously fixed bug. The bug the rolled-back version fixed could be worse than the regression you are escaping.' },
        ],
      },

      registryLabels: {
        id: 'registry-labels',
        title: 'When Git Is Enough and When a Prompt Registry Helps',
        content: [
          '**Git covers history, review and rollback for prompts stored as files; a prompt registry adds named versions, environment labels and lookup at runtime.** In the documentation read on 23 December 2026, the pattern is similar across the three tools: a movable label, tag or alias such as `production` points at one version, and the MLflow documentation states that its versions are immutable. A rollback then means moving the label back, not redeploying the application.',
          'According to each vendor\'s own documentation (read on 23 December 2026), Langfuse lets you assign labels to prompt versions, LangSmith lets you assign commit tags and keeps a rollback history for its Staging and Production environments, and the MLflow Prompt Registry points aliases at immutable versions. PromptQuorum did not test these products; features, plans and limits can differ from the documentation, so check the vendor pages listed under Sources.',
          'Version more than the text. A prompt version is only reproducible together with the model identifier, sampling parameters, tool definitions and template variables it ran with, because a change to any of them can shift behavior while the prompt text stays the same. Log the prompt version with every request, so a production error can be traced back to the version that served it.',
        ],
        items: [
          'Git alone is often enough when one team owns the prompts, prompts ship together with the application, and a rollback through a normal deploy is acceptable.',
          'A registry or label system helps when prompts change faster than the application releases, non-engineers edit prompts, or production has to move back to an older version without a deploy.',
          'Treat saving and releasing as two steps: save a version for review and tests, then release it by moving the label after the tests pass.',
          'In tests, pin an exact version instead of a moving alias; the MLflow documentation (read on 23 December 2026) describes a reserved alias that points to the newest version and moves with every new one.',
          'Decide the rollback trigger and the version you would move back to before you release, for example a failed golden-set check or a rise in format errors.',
        ],
        callouts: [
          { type: 'Key Point', label: 'Log the version', text: 'Without the prompt version in each request log, a registry shows which versions existed but not which one produced a given answer.' },
        ],
      },

      teamCollaboration: {
        id: 'team-collaboration',
        title: 'How Teams Collaborate on Prompt Changes Without Conflicts',
        content: [
          '**Ownership prevents merge conflicts: assign one prompt owner per feature area, and all changes to that prompt require that owner\'s review.** Without clear ownership, two engineers edit the same prompt in parallel, and the later merge silently overwrites the earlier change.',
          'Two repository patterns work for teams: (1) Monorepo with `/prompts/` directory — best when prompts are tightly coupled to a single service and prompt changes need to deploy with the app. (2) Dedicated prompt repo or package — best when prompts are shared across multiple services, or when prompt engineers need independent review cycles without app repo access.',
        ],
        callouts: [
          { type: 'Best Practice', label: 'Ownership model', text: 'Assign one prompt owner per feature area (e.g., extraction-prompt owner, classification-prompt owner). Every change to that prompt goes through that owner\'s review — no exceptions.' },
        ],
      },

      automatedTesting: {
        id: 'automated-testing',
        title: 'What Automated Tests Catch Before a Prompt Change Ships',
        content: [
          '**Regression tests catch format breaks; LLM-as-judge catches quality drops.** Four test types cover the main failure modes before a prompt change reaches production.',
          'The four test types: (1) Format validation — assert the output matches the expected schema (JSON structure, required fields, data types). Runs in milliseconds and catches the most common breaking changes. (2) Golden set comparison — compare output against manually verified correct answers on 10–20 representative inputs. LLM-as-judge or string similarity metrics score the comparison. (3) Hallucination flag — detect factual claims in the output not grounded in the provided context. Flag any response that asserts facts not present in the input. (4) Latency check — assert that median response time stays within an acceptable range (e.g., p95 ≤ 3s). Catches prompts that cause excessive model computation.',
        ],
        callouts: [
          { type: 'Key Point', label: 'Starting test set', text: 'A golden test set of 10–20 representative inputs is a practical starting point for a production prompt (a PromptQuorum rule of thumb, not a standard). Cover: happy path, edge cases (empty/very long input), adversarial inputs, and known failure modes.' },
        ],
      },

      mistakes: {
        id: 'mistakes',
        title: 'Common Mistakes in Prompt Version Control',
        mistakes: [
          {
            mistake: 'No versioning scheme from day one',
            problem: 'Silent breaking changes ship when the team grows and multiple engineers edit prompts without a shared versioning convention',
            fix: 'Adopt MAJOR.MINOR.PATCH from the first prompt in production — even if only one engineer writes prompts today, the next hire inherits the system',
          },
          {
            mistake: 'Storing prompts inside application code instead of a `/prompts/` directory',
            problem: 'Prompts buried in application code cannot be reviewed, tested, or versioned independently — they change with every app deploy',
            fix: 'Move all prompts to `/prompts/` with test fixtures in `/prompts/tests/`. This makes them reviewable as standalone artifacts without touching application code',
          },
          {
            mistake: 'No changelog requirement per PR',
            problem: 'When a regression appears weeks later, there is no record of what changed, when, or why — forcing time-consuming archaeology through git log',
            fix: 'Make a CHANGELOG.md entry a mandatory PR requirement via CI check — the PR fails if no changelog entry exists for the changed prompt file',
          },
          {
            mistake: 'Testing only the happy path',
            problem: 'Edge cases that work in the previous version break silently after a prompt change — detected only by user complaints or downstream parsing errors in production',
            fix: 'Require a minimum of 10 golden test cases including at least 2 edge cases and 1 adversarial input — no PR merges without full test suite passing',
          },
          {
            mistake: 'Rolling back without running regression tests',
            problem: 'The reverted version reintroduces a bug that the now-reverted change had fixed, creating a second regression on top of the first',
            fix: 'Always run the full regression suite before merging a revert PR — treat rollback commits as production changes requiring the same test gate as forward changes',
          },
        ],
      },

      regionalConsiderations: {
        id: 'regional-considerations',
        title: 'Compliance and Audit Requirements for Prompt Changes',
        content: [
          'Regulations such as the EU AI Act place documentation and record-keeping duties on providers and deployers of high-risk AI systems, and their application dates and details have been adjusted before, so check the official EU timeline for your use case. A version-controlled prompt history with author, date, change type, and approval record can support those duties, but it does not by itself make a system compliant.',
          'GDPR Article 22 concerns decisions based solely on automated processing that significantly affect individuals. Version control and audit logs can serve as evidence of human oversight of prompt changes. Teams in healthcare or finance often face sector-specific retention and tamper-evidence expectations (for example under MiFID II, HIPAA, or MDR); retention periods differ by rule and jurisdiction, so confirm them with your compliance or legal advisor. This section is general information, not legal advice.',
        ],
      },

      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is prompt version control?',
            a: 'Prompt version control is a system that tracks every change to an AI prompt, enables rollback to any previous version, and records the author and reason for each modification. It applies semantic versioning (MAJOR.MINOR.PATCH) to prompts: MAJOR for breaking output format changes, MINOR for quality improvements, PATCH for typo/wording fixes. Prompts are stored in git as text files, changes go through PR review, and releases are tagged.',
          },
          {
            q: 'Do I need a separate git repo for prompts or can I use my existing app repo?',
            a: 'For teams under 5 engineers or fewer than 20 prompts: use a /prompts/ directory in your existing app repo. For larger teams or when prompts are shared across multiple services: a dedicated prompt repo gives cleaner ownership, independent versioning, and access control. Use the app repo if prompts are tightly coupled to app logic; use a separate repo if prompts serve multiple services or teams.',
          },
          {
            q: 'How is prompt versioning different from model versioning?',
            a: 'Prompt versioning tracks changes to the text instructions you send to a model. Model versioning tracks which AI model and release your application calls. Both require separate version control. When you change the target model, treat it as a MAJOR prompt version bump even if the prompt text is identical — different models respond differently to the same prompt.',
          },
          { q: 'What is a good minimum test suite size for a production prompt?', a: 'A golden set of 10–20 test cases is a common starting point; PromptQuorum uses it as a rule of thumb, and no standard fixes a number. Cover: happy path, edge cases (empty input, very long input), adversarial inputs (attempts to override instructions), and known failure modes. Very small sets miss edge cases and very large sets are costly to maintain, so grow the set when a real failure shows a gap.' },
          {
            q: 'How do I handle versioning when the same prompt is used across different models?',
            a: 'Maintain a separate version history per prompt+model combination. Use a metadata header in your prompt file: `# version: X.Y.Z | model: model-a`. When deploying to a new model, create a new variant file rather than overwriting the existing one. Run your full golden test suite against every model variant before promoting.',
          },
          {
            q: 'Should every wording change bump the version?',
            a: 'Yes — every change bumps the version at some level. Typo fixes: PATCH. Quality improvements without format changes: MINOR. Format/structure changes that break downstream parsers: MAJOR. Never skip the version bump — even small wording changes can affect model behavior unexpectedly, and an unversioned change is hard to roll back.',
          },
          { q: 'What tools support prompt version control natively?', a: 'Besides plain git, the documentation (read on 23 December 2026) describes native prompt versioning in Langfuse, LangSmith and the MLflow Prompt Registry (see the question above and the Sources section). PromptQuorum did not test them. [PromptQuorum](/how-it-works) can send the same versioned prompt to several models at once, so you can compare outputs before deployment. For simpler setups, plain git with a /prompts/ directory covers diff, history and rollback.' },
          { q: 'How do I roll back a prompt if I don\'t use git?', a: 'If you use a prompt management tool such as Langfuse, LangSmith or the MLflow Prompt Registry, the documentation (read on 23 December 2026) describes moving a label, environment or alias back to the previous version; PromptQuorum did not test these tools. If you store prompts in environment variables, keep a backup before every change and restore via your deployment pipeline. Going forward, add at minimum a CHANGELOG.md file — even without git, this gives you a rollback reference.' },
          { q: 'Which tools support prompt rollback and history tracking?', a: 'Plain git supports both for prompts stored as files: `git log` shows the history and `git revert` undoes a change. Among dedicated tools, the documentation (read on 23 December 2026) describes Langfuse (versions plus labels such as `production`, so a rollback moves the label), LangSmith (commit tags and Staging and Production environments with a rollback history) and the MLflow Prompt Registry (immutable versions and aliases). PromptQuorum did not test these products, so check each vendor\'s current documentation and plan limits.' },
          { q: 'How do I trace errors from production back to specific prompt versions?', a: 'Attach the prompt version identifier, the model identifier and the key parameters to every request as metadata in your logs or traces. When an error appears, filter by that version to see whether it started with a specific release. Without this record, version history shows what existed but not what served a given request. Check your privacy rules before logging inputs and outputs, since they can contain personal data.' },
          { q: 'How to version and roll back prompts across environments?', a: 'Keep each change as its own unchanged version and use labels or tags such as `staging` and `production` to state which version each environment runs. Promote a version by moving the label after the tests pass; a rollback moves the label back to the previous version. With git only, use tags and `git revert`, then redeploy. In tests, pin an exact version so the test does not change when a new version is registered.' },
        ],
      },

      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Prompt Review Workflow for Teams](/prompt-engineering/prompt-review-workflow-for-teams) — 7-point checklist and CI/CD gates for reviewing prompt changes before deployment',
          '[Build Quality Checks for LLM Outputs](/prompt-engineering/build-quality-checks) — Automated quality checks that run as part of the prompt PR gate',
          '[How to Test Prompts Across Models](/prompt-engineering/how-to-test-prompts-across-models) — Cross-model regression testing for validating prompt consistency before shipping',
          '[AI Hallucinations: How to Stop Them](/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — Hallucination detection techniques for the automated testing step in version control workflow',
          '[RTF Prompt Framework](/prompt-engineering/rtf-framework) — Structured prompt format (Role, Task, Format) that simplifies versioning by making output format explicit',
        ],
      },

      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Semantic Versioning Specification ([semver.org](https://semver.org))](https://semver.org/) — Canonical MAJOR.MINOR.PATCH specification, directly applicable to prompt versioning',
          '[Git Documentation: git revert](https://git-scm.com/docs/git-revert) — Official reference for the primary rollback mechanism used in prompt version control workflows',
          '[Langfuse Documentation: Prompt Version Control](https://langfuse.com/docs/prompt-management/features/prompt-version-control) — Vendor documentation on prompt versions and labels, read on 23 December 2026',
          '[LangSmith Documentation: Manage prompts](https://docs.langchain.com/langsmith/manage-prompts) — Vendor documentation on commit tags, environments and rollback history, read on 23 December 2026',
          '[MLflow Documentation: Prompt Registry](https://mlflow.org/docs/latest/genai/prompt-registry/) — Vendor documentation on immutable prompt versions and aliases, read on 23 December 2026',
        ],
      },
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    theme: 'Team Operations & Governance',
    designSkin: 'hub',
    heroImage: '/images/prompt-version-control-overview-hero-de.webp',
    title: 'Prompt-Versionskontrolle: Tracking, Rollback & Team-Workflows',
    intro: 'Unversionierte Prompts schlagen lautlos fehl — ohne Änderungshistorie gibt es keinen Rollback-Pfad, wenn ein Prompt-Update die Ausgabequalität verschlechtert oder nachgelagerte Parser beschädigt. Semantisches Versioning (MAJOR.MINOR.PATCH), Git-Branch-Workflows, automatisierte Regressionstests und strukturierte Changelogs wenden dieselbe Disziplin auf das Prompt-Management an, die Software-Teams bereits für Code einsetzen.',
    publishDate: '2026-04-30',
    dateModified: '2026-12-23',
    educationalLevel: 'Advanced',
    audience: 'Entwickler, die LLM-Prompts in der Produktion verwalten, Prompt-Engineers, Engineering-Team-Leads',
    primaryTerm: 'Prompt-Versionskontrolle',
    readTime: '10 Min. Lesezeit',
    seoTitle: 'Prompt-Versionskontrolle: Git-Workflow & Rollback-Guide',
    metaDescription: 'Unversionierte Prompts schlagen lautlos fehl. MAJOR.MINOR.PATCH-Versioning und Git-Workflows auf jeden Prompt-Change anwenden – Rollback in Sekunden.',
    leadAnswerBlock: '**Prompt-Versionskontrolle erfasst jede Änderung an einem KI-Prompt mithilfe von semantischem Versioning (MAJOR.MINOR.PATCH) und Git-Workflows. Sie ermöglicht schnellen Rollback, Team-Zusammenarbeit und Regressionserkennung — dieselbe Disziplin, die für Code gilt, auf Prompts angewendet.**',
    quickFacts: [
      'Semantisches Versioning für Prompts: MAJOR bei brechenden Ausgabeformat-Änderungen, MINOR bei Qualitätsverbesserungen, PATCH bei Tippfehler-/Klärungskorrekturen',
      'Ein `git revert` eines Prompts ist ein einzelner Befehl; ohne Versionshistorie muss der alte Text von Hand rekonstruiert werden',
      'Prompt-Changelogs erfordern 5 Felder: Version, Datum, Autor, Änderungstyp (MAJOR/MINOR/PATCH) und erwartetes Ausgabedelta',
      'Automatisierte Regressionstests gegen ≥10 goldene Testfälle für jeden Prompt-PR durchführen, bevor eine manuelle Prüfung erfolgt',
      'Drei Branching-Muster für Prompts: feature/ (neue Funktion), fix/ (Regression), experiment/ (A/B-Test)',
    ],
    toc: [
      { label: 'Warum Versionskontrolle', anchor: 'why-version-control' },
      { label: 'Semantisches Versioning für Prompts', anchor: 'semantic-versioning' },
      { label: 'Git-Workflow einrichten', anchor: 'git-workflow' },
      { label: 'Anforderungen an den Changelog', anchor: 'changelog' },
      { label: 'Rollback-Strategien', anchor: 'rollback' },
      { label: 'Git oder Prompt-Registry', anchor: 'registry-labels' },
      { label: 'Team-Zusammenarbeit', anchor: 'team-collaboration' },
      { label: 'Automatisierte Tests', anchor: 'automated-testing' },
      { label: 'Häufige Fehler', anchor: 'mistakes' },
      { label: 'Compliance & Audit', anchor: 'regional-considerations' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
      { label: 'Quellen', anchor: 'sources' },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Prompt-Versionskontrolle: Tracking, Rollback & Team-Workflows',
      description: 'Unversionierte Prompts schlagen lautlos fehl. MAJOR.MINOR.PATCH-Versioning und Git-Workflows auf jeden Prompt-Change anwenden – Rollback in Sekunden.',
      datePublished: '2026-04-30',
      dateModified: '2026-12-23',
      inLanguage: 'de',
      proficiencyLevel: 'Advanced',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      url: 'https://www.promptquorum.com/de/prompt-engineering/prompt-version-control-workflows',
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      image: buildOgImageObject(OG_SLUG, 'de'),
      keywords: ['Prompt-Versionskontrolle', 'Prompt-Versioning', 'Git-Workflow für Prompts', 'Prompt-Änderungsmanagement', 'KI-Prompts versionieren'],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'git' },
        { '@type': 'SoftwareApplication', name: 'Langfuse' },
        { '@type': 'SoftwareApplication', name: 'LangSmith' },
        { '@type': 'SoftwareApplication', name: 'MLflow' },
        { '@type': 'SoftwareApplication', name: 'GitHub Actions' },
      ],
      about: [
        { '@type': 'Thing', name: 'Prompt-Versionskontrolle', description: 'Ein System zur Verfolgung jeder Änderung an einem KI-Prompt, das Rollback auf jede frühere Version ermöglicht und Autor sowie Grund jeder Änderung aufzeichnet' },
        { '@type': 'Thing', name: 'Semantisches Versioning für Prompts', description: 'Anwendung von MAJOR.MINOR.PATCH-Versioning auf KI-Prompts: MAJOR für brechende Ausgabeformat-Änderungen, MINOR für Qualitätsverbesserungen, PATCH für Tippfehler-/Klärungskorrekturen' },
        { '@type': 'Thing', name: 'Prompt-Rollback', description: 'Der Prozess des Zurücksetzens eines KI-Prompts auf eine zuvor genehmigte Version mittels git revert, Feature Flags oder Umgebungsvariablen-Override' },
      ],
      audience: { '@type': 'Audience', audienceType: 'Entwickler, die LLM-Prompts in der Produktion verwalten, Prompt-Engineers, Engineering-Team-Leads' },
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Prompt-Rollback-Methoden',
      inLanguage: 'de',
      numberOfItems: 3,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'git revert', description: 'Standard-Rollback: Erstellt einen neuen Commit, der die brechende Änderung rückgängig macht. Meist schnell, geringes Risiko, vollständige Audithistorie. Empfohlen für Rollbacks außerhalb von Notfällen.' },
        { '@type': 'ListItem', position: 2, name: 'Feature-Flag-Umschaltung', description: 'Den Flag auf die vorherige Prompt-Version umschalten ohne Deploy. Läuft meist in Sekunden mit wenig oder keiner Ausfallzeit. Erfordert vorab deployte Feature Flags.' },
        { '@type': 'ListItem', position: 3, name: 'Umgebungsvariablen-Override', description: 'Prompt-Inhalt über Umgebungsvariable überschreiben ohne Code-Deploy. Schnellster Hotfix-Pfad; mittleres Risiko, da Änderungen den normalen Review-Workflow umgehen.' },
      ],
    },
    sections: {
      tldrCallout: {
        callouts: [
          {
            type: 'tldr',
            label: 'TL;DR',
            text: 'MAJOR.MINOR.PATCH-Versioning und Git-Workflows auf jeden Prompt anwenden. Jede Änderung öffnet einen PR, jeder PR durchläuft automatisierte Regressionstests, und jeder Merge wird mit einer Version getaggt. Rollback ist ein `git revert` — in Sekunden ausgeführt, vollständige Audithistorie erhalten.',
          },
        ],
      },

      tldr: {
        title: 'Zusammenfassung',
        isTldr: true,
        content: [
          '**Zusammenfassung:** Prompt-Versionskontrolle wendet semantisches Versioning (MAJOR.MINOR.PATCH) und Git-Workflows auf KI-Prompts an. Jede Änderung erstellt einen PR, jeder PR führt automatisierte Regressionstests aus, und jeder Merge wird mit einer Version getaggt. Der Rollback ist ein `git revert`. Ohne Versionskontrolle sind Qualitätseinbrüche schwer zu erkennen und schwer rückgängig zu machen.',
        ],
        items: [
          'MAJOR.MINOR.PATCH auf Prompts anwenden: MAJOR bei brechenden Ausgabeformat-Änderungen, MINOR bei Qualitätsverbesserungen, PATCH bei Tippfehler-/Wortlautkorrekturen',
          'Prompts in einem `/prompts/`-Verzeichnis in Git speichern – wie Code behandeln, nicht wie Konfiguration',
          'Jede Prompt-Änderung öffnet einen PR; automatisierte Regressionstests laufen auf jedem PR vor der manuellen Prüfung',
          'Ein Prompt-Changelog erfordert 5 Felder: Version, Datum, Autor, Änderungstyp und erwartetes Ausgabedelta',
          'Rollback über `git revert` (Standard), Feature Flags (Zero-Downtime) oder Umgebungsvariablen-Override (Hotfix)',
          'Einen Prompt-Eigentümer pro Funktionsbereich benennen, um Merge-Konflikte und unklare Verantwortlichkeiten zu verhindern',
          'Ein goldenes Testset mit 10–20 repräsentativen Eingaben ist ein üblicher Startpunkt für jeden Produktions-Prompt',
        ],
      },

      whyVersionControl: {
        id: 'why-version-control',
        title: 'Warum Prompt-Versionskontrolle stille Regressionen verhindert',
        content: [
          '**Ohne Versionskontrolle hinterlässt eine Prompt-Änderung, die die Ausgabequalität verschlechtert, keine Spur — kein Fehlerlog, kein Diff, kein Rollback-Pfad.** Das Modell liefert plausibel klingende falsche Antworten statt Ausnahmen auszulösen. Bis der Qualitätseinbruch bemerkt wird (durch Nutzerbeschwerden, Genauigkeitsmetriken oder Parsing-Fehler nachgelagerter Systeme), ist der ursprüngliche Prompt möglicherweise verloren.',
          'Drei Fehlermuster, die Versionskontrolle verhindert: (1) Stille Regression — eine Formulierungsänderung verändert das Modellverhalten subtil und verschlechtert die Ausgabequalität über Tausende von Anfragen, bevor es jemandem auffällt. (2) Kein-Rollback-Falle — ohne Verlauf erfordert die Wiederherstellung des vorherigen Prompts eine Rekonstruktion aus dem Gedächtnis oder alten Deployment-Logs. (3) Kollisionen bei der Zusammenarbeit — zwei Entwickler bearbeiten denselben Prompt parallel, und der spätere Merge überschreibt die frühere Änderung ohne jede Aufzeichnung.',
        ],
        snippets: [
          { type: 'in-one-sentence', text: 'Prompt-Versionskontrolle ist ein System, das jede Änderung an einem KI-Prompt verfolgt, einen Rollback auf jede frühere Version ermöglicht und Autor sowie Grund jeder Änderung festhält.' },
        ],
        callouts: [
          { type: 'Warning', label: 'Stille Regression', text: 'Prompts schlagen lautlos fehl — sie liefern plausibel klingende falsche Antworten statt Fehlern. Ihre Fehler-Logs erfassen keine Qualitätseinbrüche. Nur Regressionstests gegen ein goldenes Testset decken diese auf.' },
        ],
      },

      semanticVersioning: {
        id: 'semantic-versioning',
        title: 'Wie semantisches Versioning für KI-Prompts funktioniert',
        content: [
          '**MAJOR.MINOR.PATCH-Versioning teilt jedem Aufrufer mit, ob eine Prompt-Änderung sicher übernommen werden kann, ohne den nachgelagerten Code erneut zu testen.** MAJOR bedeutet, dass sich das Ausgabeformat geändert hat (nachgelagerte Parser brechen). MINOR bedeutet, dass sich die Qualität verbessert hat, das Format aber stabil geblieben ist. PATCH bedeutet, dass sich nur Formulierung oder Klarheit geändert haben, ohne verhaltensrelevante Auswirkungen.',
        ],
        columns: ['Änderungstyp', 'Wann inkrementieren', 'Beispiel', 'Rückwärtskompatibel?'],
        rows: [
          { 'Änderungstyp': 'MAJOR', 'Wann inkrementieren': 'Ausgabeformat ändert sich — JSON zu Markdown, neue Pflichtfelder, Felder entfernt', 'Beispiel': 'vX.Y.Z → v(X+1).0.0', 'Rückwärtskompatibel?': 'Nein — alle Aufrufer aktualisieren' },
          { 'Änderungstyp': 'MINOR', 'Wann inkrementieren': 'Qualitätsverbesserung, Latenzoptimierung, bessere Instruktionsbefolgung', 'Beispiel': 'vX.Y.Z → vX.(Y+1).0', 'Rückwärtskompatibel?': 'Ja — sicher zu übernehmen' },
          { 'Änderungstyp': 'PATCH', 'Wann inkrementieren': 'Tippfehler, Klärung, kleinere Formulierungsänderung ohne Verhaltensauswirkung', 'Beispiel': 'vX.Y.Z → vX.Y.(Z+1)', 'Rückwärtskompatibel?': 'Ja — keine Verhaltensänderung zu erwarten' },
        ],
        callouts: [
          { type: 'Key Point', label: 'MAJOR-Auslöser', text: 'Inkrementieren Sie MAJOR immer dann, wenn nachgelagerter Code, der die Ausgabe Ihres Prompts verarbeitet, brechen würde. Wenn sich die Ausgabe von einem JSON-Array zu einer Markdown-Liste ändert, ist das ein MAJOR-Bump, auch wenn der Inhalt identisch ist.' },
          { type: 'Pro Tip', label: 'In Git taggen', text: 'Taggen Sie jede Version nach dem Merge: `git tag vX.Y.Z -m "Verbesserte Datumsextraktion in Extraktions-Prompt"`. Das schafft eine permanente Referenz für den Rollback.' },
        ],
      },

      gitWorkflow: {
        id: 'git-workflow',
        title: 'Git-Workflow für Prompt-Änderungen einrichten',
        content: [
          '**Der Standardworkflow lautet: Branch erstellen → Prompt bearbeiten → Regressionstests ausführen → PR öffnen → Mergen und taggen.** Jeder Schritt spiegelt eine Software-Code-Änderung wider — denn ein Prompt ist Code.',
        ],
        numberedItems: [
          'Feature-Branch erstellen: `git checkout -b feature/add-json-output`. Präfixe verwenden: `feature/` (neue Funktion), `fix/` (Regressionsbehebung) oder `experiment/` (A/B-Test).',
          'Prompt-Datei unter `/prompts/[name].txt` bearbeiten. Den Versionskommentar am Anfang aktualisieren: `# version: X.Y.Z | changed: JSON output format | author: jane`.',
          'Automatisierte Regressionssuite gegen das goldene Testset ausführen (mindestens 10 Testfälle). Tests müssen abdecken: Formatvalidierung, Ausgabevergleich mit goldenen Antworten, Halluzinations-Flag und Latenz. Alle Tests müssen bestehen, bevor ein PR geöffnet wird.',
          'PR öffnen mit einer Beschreibung, die enthält: Was wurde geändert, warum, welcher Versions-Bump (MAJOR/MINOR/PATCH) und erwartetes Ausgabedelta. Reviewer prüft: Klarheit, Halluzinationsrisiko, Ausgabeformat und Sicherheit.',
          'Nach Genehmigung in main mergen und Release taggen: `git tag vX.Y.Z -m "JSON output format — MAJOR"` dann `git push origin vX.Y.Z`.',
        ],
        codeBlock: `# .github/workflows/prompt-regression.yml
name: Prompt Regression Tests
on:
  pull_request:
    paths:
      - 'prompts/**'

jobs:
  test:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v7
      - name: Run prompt regression tests
        run: npm run test:prompts
        env:
          OPENAI_API_KEY: \${{ secrets.OPENAI_API_KEY }}`,
        codeLanguage: 'yaml',
        callouts: [
          { type: 'Pro Tip', label: 'Verzeichnisstruktur', text: 'Prompts in `/prompts/` und Test-Fixtures in `/prompts/tests/` ablegen. So sind Prompt-Dateien als eigenständige Artefakte prüfbar — getrennt vom Anwendungscode, aber im selben Repository.' },
        ],
      },

      changelog: {
        id: 'changelog',
        itemHeadings: true,
        title: 'Was jeder Prompt-Changelog-Eintrag enthalten muss',
        content: [
          '**Ein Prompt-Changelog-Eintrag erfordert 5 Felder: Version, Datum, Autor, Änderungstyp und erwartetes Ausgabedelta.** Das Ausgabedelta ist das wichtigste Feld: Es beschreibt, wie die Modellantwort sich nach der Änderung unterscheiden wird, damit nachgelagerte Aufrufer wissen, was sie anpassen müssen.',
        ],
        columns: ['Feld', 'Pflichtfeld', 'Beispiel'],
        rows: [
          { 'Feld': 'version', 'Pflichtfeld': 'Ja', 'Beispiel': '`vX.Y.Z`' },
          { 'Feld': 'date', 'Pflichtfeld': 'Ja', 'Beispiel': '`YYYY-MM-DD`' },
          { 'Feld': 'author', 'Pflichtfeld': 'Ja', 'Beispiel': '`jane.smith@company.com`' },
          { 'Feld': 'change type', 'Pflichtfeld': 'Ja', 'Beispiel': '`MINOR — verbesserte Datumsextraktion`' },
          { 'Feld': 'expected output delta', 'Pflichtfeld': 'Ja', 'Beispiel': '`Datumsfelder verwenden jetzt konsistent ISO 8601 (JJJJ-MM-TT). Zuvor: MM.TT.JJJJ in ~30 % der Randfälle.`' },
        ],
        codeBlock: `## [vX.Y.Z] — YYYY-MM-DD

**Author:** jane.smith@company.com
**Change type:** MINOR — improved date extraction reasoning
**Expected output delta:** Date fields now consistently use ISO 8601 format (YYYY-MM-DD).
  Previous behavior: returned MM/DD/YYYY in ~30% of edge cases.
  Backwards-compatible — parsers accepting ISO 8601 require no update.

**Test results:** 18/18 golden test cases passed (previously 15/18).`,
        codeLanguage: 'markdown',
        callouts: [
          { type: 'Best Practice', label: 'Zuerst Changelog schreiben', text: 'Schreiben Sie den Changelog-Eintrag, bevor Sie die Prompt-Änderung verfassen — das zwingt Sie, die Absicht zu klären. Wenn Sie das erwartete Ausgabedelta nicht beschreiben können, haben Sie noch nicht verstanden, was Sie ändern.' },
        ],
      },

      rollback: {
        id: 'rollback',
        title: 'Wann und wie Sie einen Prompt auf eine frühere Version zurücksetzen',
        content: [
          '**`git revert` ist der Standard-Rollback-Pfad — er erstellt einen neuen Commit, der die brechende Änderung rückgängig macht, ohne die Historie zu löschen.** Kennen Sie die Rollback-Auslöser und wählen Sie die Methode passend zur Dringlichkeit.',
          'Rollback-Auslöser: (1) Qualitätseinbruch in der Produktion erkannt über Genauigkeitsmetriken oder Nutzermeldungen. (2) Sicherheitsproblem im eingesetzten Prompt gefunden. (3) Modell-Versionsupdate bricht Kompatibilität mit dem bestehenden Prompt. (4) Geschäftslogik geändert, was das vorherige Ausgabeformat inkorrekt macht.',
        ],
        columns: ['Rollback-Methode', 'Geschwindigkeit', 'Risiko', 'Verwendung'],
        rows: [
          { 'Rollback-Methode': '`git revert <commit>`', 'Geschwindigkeit': 'Sekunden zum Erstellen, Minuten bis zum Deploy', 'Risiko': 'Niedrig — erstellt einen dokumentierten Revert-Commit', 'Verwendung': 'Standard-Rollback ohne Zeitdruck; vollständige Audithistorie bleibt erhalten' },
          { 'Rollback-Methode': 'Feature-Flag-Umschaltung', 'Geschwindigkeit': 'Sekunden — kein Deploy nötig', 'Risiko': 'Niedrig — Zero-Downtime bei vordeployten Flags', 'Verwendung': 'Wenn Prompt-Auswahl bereits hinter einem Flag liegt und das Flag-System aktiv ist' },
          { 'Rollback-Methode': 'Umgebungsvariablen-Override', 'Geschwindigkeit': 'Sekunden — kein Code-Deploy', 'Risiko': 'Mittel — umgeht den normalen Review-Workflow', 'Verwendung': 'Nur für Notfall-Hotfixes; sofort anschließend einen ordentlichen `git revert`-PR erstellen' },
        ],
        callouts: [
          { type: 'Warning', label: 'Vor dem Rollback testen', text: 'Führen Sie Regressionstests aus, bevor Sie zurückrollen — Sie könnten einen zuvor behobenen Bug erneut einführen. Der Bug, den die zurückgerollte Version behoben hatte, könnte schlimmer sein als die Regression, der Sie entkommen.' },
        ],
      },

      registryLabels: {
        id: 'registry-labels',
        title: 'Wann Git genügt und wann eine Prompt-Registry hilft',
        content: [
          '**Git deckt Verlauf, Review und Rollback für Prompts ab, die als Dateien vorliegen; eine Prompt-Registry ergänzt benannte Versionen, Umgebungs-Labels und den Abruf zur Laufzeit.** In den Dokumentationen (gelesen am 23. Dezember 2026) ist das Muster bei den drei Tools ähnlich: Ein verschiebbares Label, Tag oder Alias wie `production` zeigt auf genau eine Version, und die MLflow-Dokumentation nennt ihre Versionen unveränderlich. Ein Rollback bedeutet dann, das Label zurückzusetzen, statt die Anwendung neu auszurollen.',
          'Laut der eigenen Dokumentation der Hersteller (gelesen am 23. Dezember 2026) können Sie in Langfuse Labels an Prompt-Versionen vergeben und in LangSmith Commit-Tags setzen; LangSmith führt außerdem für seine Umgebungen Staging und Production einen Rollback-Verlauf, und die MLflow Prompt Registry lässt Aliase auf unveränderliche Versionen zeigen. PromptQuorum hat diese Produkte nicht getestet; Funktionen, Tarife und Grenzen können von der Dokumentation abweichen. Prüfen Sie die Herstellerseiten im Abschnitt Quellen.',
          'Versionieren Sie mehr als den Text. Eine Prompt-Version ist nur zusammen mit Modellkennung, Sampling-Parametern, Tool-Definitionen und Template-Variablen reproduzierbar, mit denen sie lief, denn die Änderung jedes dieser Punkte kann das Verhalten verschieben, obwohl der Prompt-Text gleich bleibt. Protokollieren Sie die Prompt-Version bei jeder Anfrage, damit sich ein Produktionsfehler auf die Version zurückführen lässt, die ihn ausgeliefert hat.',
        ],
        items: [
          'Git allein reicht oft, wenn ein Team die Prompts besitzt, die Prompts zusammen mit der Anwendung ausgeliefert werden und ein Rollback über ein normales Deployment akzeptabel ist.',
          'Eine Registry oder ein Label-System hilft, wenn sich Prompts schneller ändern als die Anwendung veröffentlicht wird, Nicht-Entwickler Prompts bearbeiten oder die Produktion ohne Deployment auf eine ältere Version zurückgesetzt werden muss.',
          'Trennen Sie Speichern und Veröffentlichen: Speichern Sie eine Version für Review und Tests und veröffentlichen Sie sie, indem Sie das Label nach bestandenen Tests verschieben.',
          'Fixieren Sie in Tests eine exakte Version statt eines beweglichen Alias; die MLflow-Dokumentation (gelesen am 23. Dezember 2026) beschreibt einen reservierten Alias, der auf die neueste Version zeigt und sich mit jeder neuen Version verschiebt.',
          'Legen Sie vor dem Release fest, bei welchem Auslöser Sie zurückrollen und auf welche Version, zum Beispiel bei einem fehlgeschlagenen Golden-Set-Test oder mehr Formatfehlern.',
        ],
        callouts: [
          { type: 'Key Point', label: 'Version protokollieren', text: 'Ohne die Prompt-Version im Log jeder Anfrage zeigt eine Registry, welche Versionen es gab, aber nicht, welche eine bestimmte Antwort erzeugt hat.' },
        ],
      },

      teamCollaboration: {
        id: 'team-collaboration',
        title: 'Wie Teams konfliktfrei an Prompt-Änderungen zusammenarbeiten',
        content: [
          '**Eigentümerschaft verhindert Merge-Konflikte: Weisen Sie einen Prompt-Eigentümer pro Funktionsbereich zu, und alle Änderungen an diesem Prompt erfordern die Prüfung durch diesen Eigentümer.** Ohne klare Eigentümerschaft bearbeiten zwei Entwickler denselben Prompt parallel, und der spätere Merge überschreibt die frühere Änderung ohne jede Aufzeichnung.',
          'Zwei Repository-Muster funktionieren für Teams: (1) Monorepo mit `/prompts/`-Verzeichnis — am besten, wenn Prompts eng mit einem einzelnen Dienst gekoppelt sind und Prompt-Änderungen mit der App deployt werden müssen. (2) Dediziertes Prompt-Repository oder -Paket — am besten, wenn Prompts über mehrere Dienste geteilt werden oder Prompt-Engineers unabhängige Review-Zyklen ohne Zugriff auf das App-Repo benötigen.',
        ],
        callouts: [
          { type: 'Best Practice', label: 'Eigentümerschaftsmodell', text: 'Weisen Sie einen Prompt-Eigentümer pro Funktionsbereich zu (z. B. Extraktions-Prompt-Eigentümer, Klassifizierungs-Prompt-Eigentümer). Jede Änderung an diesem Prompt durchläuft die Prüfung dieses Eigentümers — ohne Ausnahmen.' },
        ],
      },

      automatedTesting: {
        id: 'automated-testing',
        title: 'Was automatisierte Tests vor dem Release einer Prompt-Änderung prüfen',
        content: [
          '**Regressionstests erkennen Format-Brüche; LLM-als-Richter erkennt Qualitätseinbrüche.** Vier Testtypen decken die wichtigsten Fehlermuster ab, bevor eine Prompt-Änderung die Produktion erreicht.',
          'Die vier Testtypen: (1) Formatvalidierung — prüft, ob die Ausgabe dem erwarteten Schema entspricht (JSON-Struktur, Pflichtfelder, Datentypen). Läuft in Millisekunden und erkennt die häufigsten brechenden Änderungen. (2) Goldener-Satz-Vergleich — vergleicht Ausgabe mit manuell verifizierten korrekten Antworten für 10–20 repräsentative Eingaben. LLM-als-Richter oder Zeichenkettenähnlichkeitsmetriken bewerten den Vergleich. (3) Halluzinations-Flag — erkennt sachliche Behauptungen in der Ausgabe, die nicht im bereitgestellten Kontext verankert sind. Markiert jede Antwort, die Fakten behauptet, die nicht in der Eingabe vorhanden sind. (4) Latenzprüfung — prüft, ob die mediane Antwortzeit in einem akzeptablen Bereich bleibt (z. B. p95 ≤ 3 s). Erkennt Prompts, die übermäßige Modellberechnungen verursachen.',
        ],
        callouts: [
          { type: 'Key Point', label: 'Start-Testset', text: 'Ein goldenes Testset mit 10–20 repräsentativen Eingaben ist ein praktischer Startpunkt für jeden Produktions-Prompt (Faustregel von PromptQuorum, keine Norm). Abdecken: Happy Path, Randfälle (leere/sehr lange Eingabe), adversarielle Eingaben und bekannte Fehlermuster.' },
        ],
      },

      mistakes: {
        id: 'mistakes',
        title: 'Häufige Fehler bei der Prompt-Versionskontrolle',
        mistakes: [
          {
            mistake: 'Kein Versionierungsschema vom ersten Tag an',
            problem: 'Stille brechende Änderungen gelangen in die Produktion, wenn das Team wächst und mehrere Entwickler Prompts ohne eine gemeinsame Versionierungskonvention bearbeiten',
            fix: 'MAJOR.MINOR.PATCH ab dem ersten Produktions-Prompt verwenden — auch wenn heute nur ein Entwickler Prompts schreibt, erbt der nächste Mitarbeiter das System',
          },
          {
            mistake: 'Prompts im Anwendungscode statt in einem `/prompts/`-Verzeichnis ablegen',
            problem: 'Im Anwendungscode vergrabene Prompts können nicht unabhängig geprüft, getestet oder versioniert werden — sie ändern sich mit jedem App-Deploy',
            fix: 'Alle Prompts nach `/prompts/` mit Test-Fixtures in `/prompts/tests/` verschieben. So sind sie als eigenständige Artefakte prüfbar, ohne den Anwendungscode zu berühren',
          },
          {
            mistake: 'Keine Changelog-Pflicht pro PR',
            problem: 'Wenn Wochen später eine Regression auftritt, gibt es keine Aufzeichnung darüber, was wann und warum geändert wurde — was zeitaufwändige Archäologie im Git-Log erzwingt',
            fix: 'Einen CHANGELOG.md-Eintrag per CI-Check zur Pflichtanforderung im PR machen — der PR schlägt fehl, wenn für die geänderte Prompt-Datei kein Changelog-Eintrag existiert',
          },
          {
            mistake: 'Nur den Happy Path testen',
            problem: 'Randfälle, die in der vorherigen Version funktionieren, brechen nach einer Prompt-Änderung lautlos — erst durch Nutzerbeschwerden oder Parsing-Fehler in der Produktion erkannt',
            fix: 'Mindestens 10 goldene Testfälle vorschreiben, darunter mindestens 2 Randfälle und 1 adversarielle Eingabe — kein PR merged ohne bestandene vollständige Test-Suite',
          },
          {
            mistake: 'Rollback ohne vorherige Regressionstests durchführen',
            problem: 'Die zurückgerollte Version führt einen Bug erneut ein, den die nun zurückgerollte Änderung behoben hatte — eine zweite Regression obendrauf',
            fix: 'Vor dem Merge eines Revert-PRs immer die vollständige Regressionssuite ausführen — Rollback-Commits wie Vorwärtsänderungen behandeln, die dasselbe Test-Gate erfordern',
          },
        ],
      },

      regionalConsiderations: {
        id: 'regional-considerations',
        title: 'Compliance- und Audit-Anforderungen für Prompt-Änderungen',
        content: [
          'Regelwerke wie der EU AI Act sehen Dokumentations- und Aufbewahrungspflichten für Anbieter und Betreiber von Hochrisiko-KI-Systemen vor; Anwendungstermine und Details wurden bereits angepasst, prüfen Sie daher den offiziellen EU-Zeitplan für Ihren Anwendungsfall. Eine versionskontrollierte Prompt-Historie mit Autor, Datum, Änderungstyp und Genehmigungsnachweis kann solche Pflichten unterstützen, macht ein System aber nicht von selbst konform.',
          'Art. 22 DSGVO betrifft Entscheidungen, die ausschließlich auf automatisierter Verarbeitung beruhen und Personen erheblich beeinträchtigen. Versionskontrolle und Audit-Logs können als Nachweis menschlicher Aufsicht über Prompt-Änderungen dienen. Werden Prompts mit personenbezogenen Daten über Cloud-APIs an externe Anbieter gesendet, sind zusätzlich die Regeln zur Auftragsverarbeitung (Art. 28 DSGVO) zu prüfen; die Prompt-Versionshistorie dokumentiert, welche Instruktionen zu welchem Zeitpunkt übermittelt wurden.',
          'Unternehmen in Deutschland, Österreich und der Schweiz (DACH), die nach BSI IT-Grundschutz arbeiten, können Git-basierte Prompt-Versionskontrolle als Baustein für Änderungsnachverfolgung, Rollback und Freigabeprozesse nutzen; welche Anforderungen des Grundschutz-Kompendiums damit abgedeckt sind, klären Sie am besten mit Ihrer IT-Sicherheitsberatung. Für sektorspezifische Vorschriften (z. B. MiFID II, HIPAA, MDR) gelten eigene Aufbewahrungs- und Nachweisanforderungen, die je nach Regelwerk und Rechtsraum variieren. Dieser Abschnitt ist eine allgemeine Information und keine Rechtsberatung.',
        ],
      },

      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Was ist Prompt-Versionskontrolle?', a: 'Prompt-Versionskontrolle ist ein System, das jede Änderung an einem KI-Prompt verfolgt, einen Rollback auf jede frühere Version ermöglicht und Autor sowie Grund jeder Änderung festhält. Es wendet semantisches Versioning (MAJOR.MINOR.PATCH) auf Prompts an: MAJOR für brechende Ausgabeformat-Änderungen, MINOR für Qualitätsverbesserungen, PATCH für Tippfehler-/Wortlautkorrekturen. Prompts werden als Textdateien in Git gespeichert, Änderungen durchlaufen PR-Reviews, und Releases werden getaggt.' },
          { q: 'Benötige ich ein separates Git-Repository für Prompts oder kann ich mein bestehendes App-Repo nutzen?', a: 'Für Teams unter 5 Entwicklern oder weniger als 20 Prompts: Verwenden Sie ein /prompts/-Verzeichnis im bestehenden App-Repo. Für größere Teams oder wenn Prompts über mehrere Dienste geteilt werden: Ein dediziertes Prompt-Repo bietet sauberere Eigentümerschaft, unabhängige Versionierung und Zugriffssteuerung. Nutzen Sie das App-Repo, wenn Prompts eng mit der App-Logik gekoppelt sind; ein separates Repo, wenn Prompts mehreren Diensten oder Teams dienen.' },
          { q: 'Wie unterscheidet sich Prompt-Versionierung von Modell-Versionierung?', a: 'Prompt-Versionierung verfolgt Änderungen an den Textinstruktionen, die Sie an ein Modell senden. Modell-Versionierung verfolgt, welches KI-Modell in welcher Version Ihre Anwendung aufruft. Beide erfordern separate Versionskontrolle. Wenn Sie das Zielmodell wechseln, behandeln Sie es als MAJOR-Prompt-Versions-Bump, auch wenn der Prompt-Text identisch ist — verschiedene Modelle antworten unterschiedlich auf denselben Prompt.' },
          { q: 'Wie groß sollte ein Testset für einen Produktions-Prompt mindestens sein?', a: '10–20 goldene Testfälle sind ein üblicher Startpunkt; PromptQuorum nutzt das als Faustregel, eine Norm legt keine Zahl fest. Abdecken: Happy Path, Randfälle (leere Eingabe, sehr lange Eingabe), adversarielle Eingaben (Versuche, Instruktionen zu überschreiben) und bekannte Fehlermuster. Sehr kleine Sets übersehen Randfälle, sehr große kosten viel Pflegeaufwand; erweitern Sie das Set, wenn ein echter Fehler eine Lücke zeigt.' },
          { q: 'Wie gehe ich mit Versionierung um, wenn derselbe Prompt über verschiedene Modelle verwendet wird?', a: 'Pflegen Sie eine separate Versionshistorie pro Prompt+Modell-Kombination. Verwenden Sie einen Metadaten-Header: `# version: X.Y.Z | model: model-a`. Beim Deployen auf ein neues Modell erstellen Sie eine neue Variantendatei statt die bestehende zu überschreiben. Führen Sie Ihre vollständige goldene Test-Suite gegen jede Modellvariante aus, bevor Sie sie in die Produktion überführen.' },
          { q: 'Muss jede Formulierungsänderung die Version inkrementieren?', a: 'Ja — jede Änderung inkrementiert die Version auf irgendeiner Ebene. Tippfehler-Korrekturen: PATCH. Qualitätsverbesserungen ohne Formatänderungen: MINOR. Format-/Strukturänderungen, die nachgelagerte Parser brechen: MAJOR. Den Versions-Bump niemals überspringen — selbst kleine Formulierungsänderungen können das Modellverhalten unerwartet beeinflussen, und eine unversionierte Änderung lässt sich schwer zurückrollen.' },
          { q: 'Welche Tools unterstützen Prompt-Versionskontrolle nativ?', a: 'Neben reinem Git beschreibt die Dokumentation (gelesen am 23. Dezember 2026) native Prompt-Versionierung in Langfuse, LangSmith und der MLflow Prompt Registry (siehe die Frage oben und den Abschnitt Quellen). PromptQuorum hat sie nicht getestet. [PromptQuorum](/de/how-it-works) kann denselben versionierten Prompt gleichzeitig an mehrere Modelle senden, sodass Sie die Ausgaben vor dem Deployment vergleichen können. Für einfachere Setups deckt reines Git mit einem /prompts/-Verzeichnis Diff, Historie und Rollback ab.' },
          { q: 'Wie rolle ich einen Prompt zurück, wenn ich Git nicht nutze?', a: 'Wenn Sie ein Prompt-Management-Tool wie Langfuse, LangSmith oder die MLflow Prompt Registry nutzen, beschreibt die Dokumentation (gelesen am 23. Dezember 2026), ein Label, eine Umgebung oder einen Alias auf die vorherige Version zurückzusetzen; PromptQuorum hat diese Tools nicht getestet. Liegen Ihre Prompts in Umgebungsvariablen, sichern Sie vor jeder Änderung den Stand und stellen ihn über Ihre Deployment-Pipeline wieder her. Legen Sie künftig mindestens eine CHANGELOG.md an — auch ohne Git ergibt das einen Rollback-Bezugspunkt.' },
          { q: 'Welche Tools unterstützen Prompt-Rollback und Versionsverlauf?', a: 'Reines Git unterstützt beides für Prompts, die als Dateien vorliegen: `git log` zeigt den Verlauf, `git revert` macht eine Änderung rückgängig. Bei spezialisierten Tools beschreibt die Dokumentation (gelesen am 23. Dezember 2026) Langfuse (Versionen und Labels wie `production`, ein Rollback verschiebt das Label), LangSmith (Commit-Tags sowie Staging- und Production-Umgebungen mit Rollback-Verlauf) und die MLflow Prompt Registry (unveränderliche Versionen und Aliase). PromptQuorum hat diese Produkte nicht getestet; prüfen Sie die aktuelle Dokumentation und die Tarifgrenzen des jeweiligen Herstellers.' },
          { q: 'Wie verfolge ich einen Produktionsfehler zu einer Prompt-Version zurück?', a: 'Hängen Sie Prompt-Versionskennung, Modellkennung und die wichtigsten Parameter bei jeder Anfrage als Metadaten an Ihre Logs oder Traces. Tritt ein Fehler auf, filtern Sie nach dieser Version und sehen, ob er mit einem bestimmten Release begann. Ohne diese Angabe zeigt der Versionsverlauf, was existierte, aber nicht, was eine konkrete Anfrage bedient hat. Prüfen Sie Ihre Datenschutzvorgaben, bevor Sie Ein- und Ausgaben protokollieren, da sie personenbezogene Daten enthalten können.' },
          { q: 'Wie versioniere ich Prompts über Umgebungen hinweg und rolle sie zurück?', a: 'Behandeln Sie jede Änderung als eigene, unveränderte Version und legen Sie mit Labels oder Tags wie `staging` und `production` fest, welche Version jede Umgebung ausführt. Befördern Sie eine Version, indem Sie das Label nach bestandenen Tests verschieben; ein Rollback setzt das Label auf die vorherige Version zurück. Mit reinem Git nutzen Sie Tags und `git revert` und rollen danach neu aus. Fixieren Sie in Tests eine exakte Version, damit sich der Test nicht ändert, wenn eine neue Version registriert wird.' },
          { q: 'Muss ich bei der Versionskontrolle von Prompts die DSGVO beachten?', a: 'In zwei Hinsichten kann sie relevant sein. Erstens betrifft Art. 22 DSGVO Entscheidungen, die ausschließlich auf automatisierter Verarbeitung beruhen; ein Git-Log mit signierten Commits und PR-Genehmigungen kann als Nachweis menschlicher Aufsicht über Prompt-Änderungen dienen. Zweitens ist Art. 28 DSGVO zu prüfen, wenn Prompts personenbezogene Daten enthalten und über Cloud-APIs an externe Anbieter gesendet werden: Die Prompt-Versionshistorie dokumentiert, welche Verarbeitungslogik zu welchem Zeitpunkt eingesetzt wurde. Ob eine Maßnahme konkrete Anforderungen des BSI IT-Grundschutzes abdeckt, klären Sie mit Ihrer Datenschutz- bzw. IT-Sicherheitsberatung; dies ist keine Rechtsberatung.' },
          { q: 'Ist Git-basierte Prompt-Versionskontrolle für den deutschen Mittelstand geeignet?', a: 'In vielen Fällen ja. Git ist laut git-scm.com ein freies Open-Source-Versionskontrollsystem und in vielen IT-Teams verbreitet. Mittelständische Unternehmen ohne dedizierten MLOps-Stack können mit einem einfachen /prompts/-Verzeichnis im bestehenden Anwendungsrepository starten, ohne ein zusätzliches Tool einzuführen. Für Unternehmen mit BSI-IT-Grundschutz-Anforderungen kann dieser Ansatz die Änderungsnachverfolgung unterstützen. Wer eine vollständigere Lösung benötigt, kann dedizierte Prompt-Management-Tools prüfen (siehe Quellen); Hosting-Optionen (z. B. in der EU) und Datenschutzdetails sollten Sie in der Dokumentation des jeweiligen Anbieters nachlesen.' },
        ],
      },

      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Prompt-Review-Workflow für Teams](/de/prompt-engineering/prompt-review-workflow-for-teams) — 7-Punkte-Checkliste und CI/CD-Gates zur Prüfung von Prompt-Änderungen vor dem Deployment',
          '[Build-Qualitätsprüfungen für LLM-Ausgaben](/de/prompt-engineering/build-quality-checks) — Automatisierte Qualitätsprüfungen als Teil des Prompt-PR-Gates',
          '[Prompts über Modelle hinweg testen](/de/prompt-engineering/how-to-test-prompts-across-models) — Cross-Modell-Regressionstests zur Validierung der Prompt-Konsistenz vor dem Release',
          '[KI-Halluzinationen verhindern](/de/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — Halluzinations-Erkennungstechniken für den automatisierten Testschritt im Versionskontroll-Workflow',
          '[RTF-Prompt-Framework](/de/prompt-engineering/rtf-framework) — Strukturiertes Prompt-Format (Rolle, Aufgabe, Format), das Versionierung vereinfacht, indem das Ausgabeformat explizit gemacht wird',
        ],
      },

      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Semantic Versioning Specification ([semver.org](https://semver.org))](https://semver.org/) — Kanonische MAJOR.MINOR.PATCH-Spezifikation, direkt auf Prompt-Versionierung anwendbar',
          '[Git-Dokumentation: git revert](https://git-scm.com/docs/git-revert) — Offizielle Referenz für den primären Rollback-Mechanismus in Prompt-Versionskontroll-Workflows',
          '[Langfuse-Dokumentation: Prompt Version Control](https://langfuse.com/docs/prompt-management/features/prompt-version-control) — Herstellerdokumentation zu Prompt-Versionen und Labels, gelesen am 23. Dezember 2026',
          '[LangSmith-Dokumentation: Manage prompts](https://docs.langchain.com/langsmith/manage-prompts) — Herstellerdokumentation zu Commit-Tags, Umgebungen und Rollback-Verlauf, gelesen am 23. Dezember 2026',
          '[MLflow-Dokumentation: Prompt Registry](https://mlflow.org/docs/latest/genai/prompt-registry/) — Herstellerdokumentation zu unveränderlichen Prompt-Versionen und Aliasen, gelesen am 23. Dezember 2026',
        ],
      },
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    theme: 'Team Operations & Governance',
    designSkin: 'hub',
    heroImage: '/images/prompt-version-control-overview-hero-es.webp',
    title: 'Control de versiones de prompts: seguimiento, rollback y flujos de trabajo en equipo',
    intro: 'Los prompts sin versionar fallan silenciosamente — sin un historial de cambios, no hay ruta de rollback cuando una actualización del prompt degrada la calidad de salida o rompe los parsers posteriores. El versionado semántico (MAJOR.MINOR.PATCH), los flujos de trabajo de branches de Git, las pruebas de regresión automatizadas y los changelogs estructurados aplican a la gestión de prompts la misma disciplina que los equipos de software ya usan para el código.',
    publishDate: '2026-04-30',
    dateModified: '2026-12-23',
    educationalLevel: 'Advanced',
    audience: 'Desarrolladores que gestionan prompts LLM en producción, prompt engineers, líderes de equipos de ingeniería',
    primaryTerm: 'Prompt Version Control',
    readTime: '10 min de lectura',
    seoTitle: 'Control de versiones de prompts: Git, Semver y rollback',
    metaDescription: 'Los prompts sin versionar fallan en silencio: sin rollback ni historial. Aplica el versionado MAJOR.MINOR.PATCH y Git a cada cambio de prompt.',
    leadAnswerBlock: '**El control de versiones de prompts rastrea cada cambio de un prompt de IA usando versionado semántico (MAJOR.MINOR.PATCH) y flujos de trabajo de Git. Permite rollback rápido, colaboración en equipo y detección de regresiones — la misma disciplina que se aplica al código, aplicada a los prompts.**',
    quickFacts: [
      'Versionado semántico para prompts: MAJOR en cambios de formato de salida que rompen compatibilidad, MINOR en mejoras de calidad, PATCH en correcciones de errores tipográficos/clarificaciones',
      'Un git revert en un prompt es un solo comando; sin historial de versiones, hay que reconstruir el texto anterior a mano',
      'Los changelogs de prompts requieren 5 campos: versión, fecha, autor, tipo de cambio (MAJOR/MINOR/PATCH) y delta de salida esperado',
      'Ejecuta pruebas de regresión automatizadas contra ≥10 casos de prueba golden en cada PR de prompt antes de la revisión manual',
      'Tres patrones de branching para prompts: feature/ (nueva capacidad), fix/ (regresión), experiment/ (prueba A/B)',
    ],
    toc: [
      { label: 'Por qué el control de versiones', anchor: 'why-version-control' },
      { label: 'Versionado semántico para prompts', anchor: 'semantic-versioning' },
      { label: 'Configuración del flujo de trabajo en Git', anchor: 'git-workflow' },
      { label: 'Requisitos del changelog', anchor: 'changelog' },
      { label: 'Estrategias de rollback', anchor: 'rollback' },
      { label: 'Git o registro de prompts', anchor: 'registry-labels' },
      { label: 'Colaboración en equipo', anchor: 'team-collaboration' },
      { label: 'Pruebas automatizadas', anchor: 'automated-testing' },
      { label: 'Errores comunes', anchor: 'mistakes' },
      { label: 'Cumplimiento y auditoría', anchor: 'regional-considerations' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Lectura relacionada', anchor: 'related-reading' },
      { label: 'Fuentes', anchor: 'sources' },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Control de versiones de prompts: seguimiento, rollback y flujos de trabajo en equipo',
      description: 'Los prompts sin versionar fallan silenciosamente — sin historial no hay rollback. Aplica el versionado MAJOR.MINOR.PATCH, flujos de trabajo de Git y pruebas de regresión automatizadas a cada cambio de prompt.',
      datePublished: '2026-04-30',
      dateModified: '2026-12-23',
      inLanguage: 'es',
      proficiencyLevel: 'Advanced',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      url: 'https://www.promptquorum.com/es/prompt-engineering/prompt-version-control-workflows',
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      image: buildOgImageObject(OG_SLUG, 'es'),
      keywords: ['control de versiones de prompts', 'versionado de prompts', 'flujo de trabajo Git para prompts', 'gestión de cambios de prompts', 'cómo versionar prompts de IA'],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'git' },
        { '@type': 'SoftwareApplication', name: 'Langfuse' },
        { '@type': 'SoftwareApplication', name: 'LangSmith' },
        { '@type': 'SoftwareApplication', name: 'MLflow' },
        { '@type': 'SoftwareApplication', name: 'GitHub Actions' },
      ],
      about: [
        { '@type': 'Thing', name: 'Control de versiones de prompts', description: 'Un sistema para rastrear cada cambio de un prompt de IA, permitir el rollback a cualquier versión anterior y registrar el autor y la razón de cada modificación' },
        { '@type': 'Thing', name: 'Versionado semántico para prompts', description: 'Aplicación del versionado MAJOR.MINOR.PATCH a prompts de IA: MAJOR para cambios de formato de salida que rompen compatibilidad, MINOR para mejoras de calidad, PATCH para correcciones de errores tipográficos/clarificaciones' },
        { '@type': 'Thing', name: 'Rollback de prompt', description: 'El proceso de revertir un prompt de IA a una versión previamente aprobada usando git revert, feature flags o anulaciones de variables de entorno' },
      ],
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Métodos de rollback de prompts',
      inLanguage: 'es',
      numberOfItems: 3,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'git revert', description: 'Rollback estándar: crea un nuevo commit que deshace el cambio problemático. Normalmente rápido, bajo riesgo, historial de auditoría completo. Recomendado para los rollbacks que no sean de emergencia.' },
        { '@type': 'ListItem', position: 2, name: 'Cambio de feature flag', description: 'Cambia el flag a la versión anterior del prompt sin necesidad de despliegue. Suele ejecutarse en segundos, con poco o ningún tiempo de inactividad. Requiere que los feature flags estén desplegados de antemano.' },
        { '@type': 'ListItem', position: 3, name: 'Anulación de variable de entorno', description: 'Anula el contenido del prompt vía variable de entorno sin un despliegue de código. Ruta de hotfix más rápida; riesgo medio ya que los cambios omiten el flujo de trabajo de revisión normal.' },
      ],
    },
    sections: {
      tldrCallout: {
        callouts: [
          {
            type: 'tldr',
            label: 'TL;DR',
            text: 'Aplica el versionado MAJOR.MINOR.PATCH y los flujos de trabajo de Git a cada prompt. Cada cambio abre un PR, cada PR ejecuta pruebas de regresión automatizadas y cada merge se etiqueta con una versión. El rollback es un `git revert` — se ejecuta en segundos, con el historial de auditoría completo preservado.',
          },
        ],
      },

      tldr: {
        title: 'Puntos clave',
        isTldr: true,
        content: [
          '**Resumen:** El control de versiones de prompts aplica el versionado semántico (MAJOR.MINOR.PATCH) y los flujos de trabajo de Git a prompts de IA. Cada cambio crea un PR, cada PR ejecuta pruebas de regresión automatizadas y cada merge se etiqueta con una versión. El rollback es un `git revert`. Sin control de versiones, una caída de calidad es difícil de detectar y difícil de deshacer.',
        ],
        items: [
          'Aplica MAJOR.MINOR.PATCH a los prompts: MAJOR para cambios de formato de salida que rompen compatibilidad, MINOR para mejoras de calidad, PATCH para correcciones de errores tipográficos/redacción',
          'Almacena los prompts en un directorio `/prompts/` en Git — trátalos como código, no como configuración',
          'Cada cambio de prompt abre un PR; las pruebas de regresión automatizadas se ejecutan en cada PR antes de la revisión manual',
          'Un changelog de prompt requiere 5 campos: versión, fecha, autor, tipo de cambio y delta de salida esperado',
          'Rollback usando `git revert` (estándar), feature flags (sin tiempo de inactividad) o anulación de variable de entorno (hotfix)',
          'Asigna un propietario de prompt por área funcional para evitar conflictos de merge y responsabilidades poco claras',
          'Un golden test set de 10–20 entradas representativas es un punto de partida habitual para cualquier prompt de producción',
        ],
      },

      whyVersionControl: {
        id: 'why-version-control',
        title: 'Por qué el control de versiones de prompts previene las regresiones silenciosas',
        content: [
          '**Sin control de versiones, un cambio de prompt que degrada la calidad de salida no deja rastro — sin log de error, sin diff, sin ruta de rollback.** El modelo devuelve respuestas plausibles pero incorrectas en lugar de lanzar excepciones. Cuando la caída de calidad se detecta (mediante quejas de usuarios, métricas de precisión o errores de parseo posteriores), el prompt original puede haberse perdido.',
          'Tres modos de fallo que el control de versiones previene: (1) Regresión silenciosa — un cambio de redacción altera sutilmente el comportamiento del modelo, degradando la calidad de salida en miles de solicitudes antes de que alguien lo note. (2) Trampa sin rollback — sin historial, restaurar el prompt anterior requiere reconstruirlo desde la memoria o logs de despliegue antiguos. (3) Conflicto durante la colaboración — dos ingenieros editan el mismo prompt de forma independiente y uno sobreescribe el cambio del otro sin registro de qué se perdió.',
        ],
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'El control de versiones de prompts es un sistema que rastrea cada cambio de un prompt de IA, permite el rollback a cualquier versión anterior y registra el autor y la razón de cada modificación.',
          },
        ],
        callouts: [
          { type: 'Warning', label: 'Regresión silenciosa', text: 'Los prompts fallan silenciosamente — devuelven respuestas plausibles pero incorrectas en lugar de errores. Tus logs de error no detectarán las caídas de calidad. Solo las pruebas de regresión contra un golden test set lo harán.' },
        ],
      },

      semanticVersioning: {
        id: 'semantic-versioning',
        title: 'Cómo funciona el versionado semántico para prompts de IA',
        content: [
          '**El versionado MAJOR.MINOR.PATCH indica a cada llamador si un cambio de prompt es seguro de adoptar sin volver a probar su código posterior.** MAJOR significa que el formato de salida cambió (los parsers posteriores se romperán). MINOR significa que la calidad mejoró pero el formato es estable. PATCH significa que solo cambió la redacción o la claridad sin impacto en el comportamiento.',
        ],
        columns: ['Tipo de cambio', 'Cuándo incrementar', 'Ejemplo', '¿Compatible hacia atrás?'],
        rows: [
          { 'Tipo de cambio': 'MAJOR', 'Cuándo incrementar': 'El formato de salida cambia — de JSON a markdown, nuevos campos requeridos, eliminación de campos', 'Ejemplo': 'vX.Y.Z → v(X+1).0.0', '¿Compatible hacia atrás?': 'No — actualiza todos los llamadores' },
          { 'Tipo de cambio': 'MINOR', 'Cuándo incrementar': 'Mejora de calidad, optimización de latencia, mejor seguimiento de instrucciones', 'Ejemplo': 'vX.Y.Z → vX.(Y+1).0', '¿Compatible hacia atrás?': 'Sí — seguro de adoptar' },
          { 'Tipo de cambio': 'PATCH', 'Cuándo incrementar': 'Corrección de error tipográfico, clarificación, redacción menor que no altera el comportamiento del modelo', 'Ejemplo': 'vX.Y.Z → vX.Y.(Z+1)', '¿Compatible hacia atrás?': 'Sí — sin cambio de comportamiento esperado' },
        ],
        callouts: [
          { type: 'Key Point', label: 'Detonador MAJOR', text: 'Incrementa MAJOR cada vez que el código posterior que analiza la salida de tu prompt se rompería. Si la salida cambia de un array JSON a una lista markdown, eso es un incremento MAJOR aunque el contenido sea idéntico.' },
          { type: 'Pro Tip', label: 'Etiqueta en Git', text: 'Etiqueta cada versión tras el merge: `git tag vX.Y.Z -m "Razonamiento de extracción de fechas mejorado"`. Esto crea una referencia permanente para el rollback.' },
        ],
      },

      gitWorkflow: {
        id: 'git-workflow',
        title: 'Cómo configurar un flujo de trabajo de Git para cambios de prompts',
        content: [
          '**El flujo de trabajo estándar es: crear branch → editar prompt → ejecutar pruebas de regresión → abrir PR → hacer merge y etiquetar.** Cada paso refleja un cambio de código de software — porque un prompt es código.',
        ],
        numberedItems: [
          'Crea un feature branch: `git checkout -b feature/add-json-output`. Usa prefijos `feature/` (nueva capacidad), `fix/` (corrección de regresión) o `experiment/` (prueba A/B).',
          'Edita el archivo del prompt en `/prompts/[name].txt`. Actualiza el comentario de versión al principio: `# version: X.Y.Z | changed: JSON output format | author: jane`.',
          'Ejecuta la suite de regresión automatizada contra tu golden test set (mínimo 10 casos). Las pruebas deben cubrir: validación de formato, comparación de salida contra respuestas golden, flag de alucinación y latencia. Todas las pruebas deben pasar antes de abrir un PR.',
          'Abre un PR con una descripción que cubra: qué cambió, por qué, qué incremento de versión (MAJOR/MINOR/PATCH) y el delta de salida esperado. El revisor comprueba: claridad, riesgo de alucinación, formato de salida y seguridad.',
          'Tras la aprobación, hace merge a main y etiqueta la versión: `git tag vX.Y.Z -m "JSON output format — MAJOR"` luego `git push origin vX.Y.Z`.',
        ],
        codeBlock: `# .github/workflows/prompt-regression.yml
name: Prompt Regression Tests
on:
  pull_request:
    paths:
      - 'prompts/**'

jobs:
  test:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v7
      - name: Run prompt regression tests
        run: npm run test:prompts
        env:
          OPENAI_API_KEY: \${{ secrets.OPENAI_API_KEY }}`,
        codeLanguage: 'yaml',
        callouts: [
          { type: 'Pro Tip', label: 'Estructura de directorios', text: 'Almacena los prompts en `/prompts/` y los fixtures de prueba en `/prompts/tests/`. Esto hace que los archivos de prompts sean revisables por sí solos, separados del código de la aplicación, mientras permanecen en el mismo repositorio.' },
        ],
      },

      changelog: {
        id: 'changelog',
        itemHeadings: true,
        title: 'Qué debe incluir cada entrada del changelog de un prompt',
        content: [
          '**Una entrada del changelog de un prompt requiere 5 campos: versión, fecha, autor, tipo de cambio y delta de salida esperado.** El delta de salida es el campo más importante: describe cómo diferirá la respuesta del modelo tras el cambio, para que los llamadores posteriores sepan qué actualizar.',
        ],
        columns: ['Campo', 'Requerido', 'Ejemplo'],
        rows: [
          { 'Campo': 'version', 'Requerido': 'Sí', 'Ejemplo': '`vX.Y.Z`' },
          { 'Campo': 'date', 'Requerido': 'Sí', 'Ejemplo': '`YYYY-MM-DD`' },
          { 'Campo': 'author', 'Requerido': 'Sí', 'Ejemplo': '`jane.smith@empresa.com`' },
          { 'Campo': 'change type', 'Requerido': 'Sí', 'Ejemplo': '`MINOR — razonamiento de extracción de fechas mejorado`' },
          { 'Campo': 'expected output delta', 'Requerido': 'Sí', 'Ejemplo': '`Los campos de fecha ahora usan consistentemente ISO 8601 (YYYY-MM-DD). Anterior: MM/DD/YYYY en ~30% de casos límite.`' },
        ],
        codeBlock: `## [vX.Y.Z] — YYYY-MM-DD

**Author:** jane.smith@empresa.com
**Change type:** MINOR — improved date extraction reasoning
**Expected output delta:** Date fields now consistently use ISO 8601 format (YYYY-MM-DD).
  Previous behavior: returned MM/DD/YYYY in ~30% of edge cases.
  Backwards-compatible — parsers accepting ISO 8601 require no update.

**Test results:** 18/18 golden test cases passed (previously 15/18).`,
        codeLanguage: 'markdown',
        callouts: [
          { type: 'Best Practice', label: 'Escribe el changelog primero', text: 'Escribe la entrada del changelog antes de escribir el cambio del prompt — eso te obliga a clarificar la intención. Si no puedes describir el delta de salida esperado, aún no entiendes qué estás cambiando.' },
        ],
      },

      rollback: {
        id: 'rollback',
        title: 'Cuándo y cómo revertir un prompt a una versión anterior',
        content: [
          '**`git revert` es la ruta estándar de rollback — crea un nuevo commit que deshace el cambio problemático sin borrar el historial.** Conoce los detonadores de rollback y adapta el método a la urgencia.',
          'Detonadores de rollback: (1) Caída de calidad en producción detectada vía métricas de precisión o reportes de usuarios. (2) Problema de seguridad encontrado en el prompt desplegado. (3) Actualización de versión del modelo rompe la compatibilidad con el prompt existente. (4) Lógica de negocio cambiada haciendo incorrecto el formato de salida anterior.',
        ],
        columns: ['Método de rollback', 'Velocidad', 'Riesgo', 'Cuándo usarlo'],
        rows: [
          { 'Método de rollback': '`git revert <commit>`', 'Velocidad': 'Segundos para crear, minutos para desplegar', 'Riesgo': 'Bajo — crea un commit de reversión documentado', 'Cuándo usarlo': 'Rollback estándar sin emergencia; preserva el historial de auditoría completo' },
          { 'Método de rollback': 'Cambio de feature flag', 'Velocidad': 'Segundos — sin necesidad de despliegue', 'Riesgo': 'Bajo — sin tiempo de inactividad si los flags están pre-desplegados', 'Cuándo usarlo': 'Cuando la selección del prompt ya está detrás de un flag y el sistema de flags está activo' },
          { 'Método de rollback': 'Anulación de variable de entorno', 'Velocidad': 'Segundos — sin despliegue de código', 'Riesgo': 'Medio — omite el flujo de trabajo de revisión normal', 'Cuándo usarlo': 'Solo para hotfix de emergencia; haz seguimiento inmediato con un PR de `git revert` correcto' },
        ],
        callouts: [
          { type: 'Warning', label: 'Prueba antes del rollback', text: 'Ejecuta las pruebas de regresión antes de hacer rollback — podrías reintroducir un bug previamente corregido. El bug que la versión revertida había corregido podría ser peor que la regresión que estás escapando.' },
        ],
      },

      registryLabels: {
        id: 'registry-labels',
        title: 'Cuándo basta con Git y cuándo ayuda un registro de prompts',
        content: [
          '**Git cubre historial, revisión y rollback para prompts guardados como archivos; un registro de prompts añade versiones con nombre, etiquetas por entorno y consulta en tiempo de ejecución.** En la documentación leída el 23 de diciembre de 2026, el patrón es similar en las tres herramientas: una etiqueta, tag o alias móvil como `production` apunta a una sola versión, y la documentación de MLflow indica que sus versiones son inmutables. Un rollback consiste entonces en mover la etiqueta de vuelta, sin volver a desplegar la aplicación.',
          'Según la propia documentación de cada proveedor (leída el 23 de diciembre de 2026), Langfuse permite asignar etiquetas a las versiones de un prompt, LangSmith permite asignar tags de commit y mantiene un historial de rollback para sus entornos Staging y Production, y el MLflow Prompt Registry hace que los alias apunten a versiones inmutables. PromptQuorum no probó estos productos; las funciones, los planes y los límites pueden diferir de la documentación, así que revisa las páginas de los proveedores en la sección Fuentes.',
          'Versiona más que el texto. Una versión de prompt solo es reproducible junto con el identificador del modelo, los parámetros de muestreo, las definiciones de herramientas y las variables de plantilla con los que se ejecutó, porque un cambio en cualquiera de ellos puede alterar el comportamiento aunque el texto del prompt siga igual. Registra la versión del prompt en cada solicitud, para poder rastrear un error de producción hasta la versión que lo atendió.',
        ],
        items: [
          'Git por sí solo suele bastar cuando un equipo es dueño de los prompts, los prompts se publican junto con la aplicación y un rollback mediante un despliegue normal es aceptable.',
          'Un registro o un sistema de etiquetas ayuda cuando los prompts cambian más rápido que las versiones de la aplicación, personas sin perfil técnico editan prompts o producción debe volver a una versión anterior sin desplegar.',
          'Separa guardar y publicar: guarda una versión para revisión y pruebas, y publícala moviendo la etiqueta cuando las pruebas pasen.',
          'En las pruebas, fija una versión exacta en lugar de un alias móvil; la documentación de MLflow (leída el 23 de diciembre de 2026) describe un alias reservado que apunta a la versión más reciente y se mueve con cada versión nueva.',
          'Antes de publicar, decide qué disparador provoca el rollback y a qué versión volverías, por ejemplo una prueba fallida del golden set o más errores de formato.',
        ],
        callouts: [
          { type: 'Key Point', label: 'Registra la versión', text: 'Sin la versión del prompt en el log de cada solicitud, un registro muestra qué versiones existieron, pero no cuál produjo una respuesta concreta.' },
        ],
      },

      teamCollaboration: {
        id: 'team-collaboration',
        title: 'Cómo los equipos colaboran en cambios de prompts sin conflictos',
        content: [
          '**La propiedad previene los conflictos de merge: asigna un propietario de prompt por área funcional, y todos los cambios a ese prompt requieren la revisión de ese propietario.** Sin propiedad clara, dos ingenieros editan el mismo prompt en paralelo y el merge posterior sobreescribe silenciosamente el cambio anterior.',
          'Dos patrones de repositorio funcionan para equipos: (1) Monorepo con directorio `/prompts/` — mejor cuando los prompts están estrechamente acoplados a un único servicio y los cambios de prompts necesitan desplegarse con la aplicación. (2) Repositorio o paquete de prompts dedicado — mejor cuando los prompts se comparten entre múltiples servicios, o cuando los prompt engineers necesitan ciclos de revisión independientes sin acceso al repositorio de la aplicación.',
        ],
        callouts: [
          { type: 'Best Practice', label: 'Modelo de propiedad', text: 'Asigna un propietario de prompt por área funcional (por ejemplo, propietario del prompt de extracción, propietario del prompt de clasificación). Cada cambio a ese prompt pasa por la revisión de ese propietario — sin excepciones.' },
        ],
      },

      automatedTesting: {
        id: 'automated-testing',
        title: 'Qué detectan las pruebas automatizadas antes de que se despliegue un cambio de prompt',
        content: [
          '**Las pruebas de regresión detectan roturas de formato; el LLM-as-judge detecta caídas de calidad.** Cuatro tipos de prueba cubren los principales modos de fallo antes de que un cambio de prompt llegue a producción.',
          'Los cuatro tipos de prueba: (1) Validación de formato — verifica que la salida coincide con el esquema esperado (estructura JSON, campos requeridos, tipos de datos). Se ejecuta en milisegundos y detecta los cambios problemáticos más comunes. (2) Comparación de golden set — compara la salida contra respuestas correctas verificadas manualmente en 10–20 entradas representativas. LLM-as-judge o métricas de similitud de cadenas puntúan la comparación. (3) Flag de alucinación — detecta afirmaciones factuales en la salida no basadas en el contexto proporcionado. Marca cualquier respuesta que afirme hechos no presentes en la entrada. (4) Comprobación de latencia — verifica que el tiempo de respuesta mediano se mantiene dentro de un rango aceptable (por ejemplo, p95 ≤ 3s). Detecta prompts que causan cómputo excesivo del modelo.',
        ],
        callouts: [
          { type: 'Key Point', label: 'Conjunto de pruebas inicial', text: 'Un golden test set de 10–20 entradas representativas es un punto de partida práctico para cualquier prompt de producción (regla práctica de PromptQuorum, no una norma). Cubre: happy path, casos límite (entrada vacía/muy larga), entradas adversariales y modos de fallo conocidos.' },
        ],
      },

      mistakes: {
        id: 'mistakes',
        title: 'Errores comunes en el control de versiones de prompts',
        mistakes: [
          {
            mistake: 'Sin esquema de versionado desde el primer día',
            problem: 'Los cambios problemáticos silenciosos se despliegan cuando el equipo crece y múltiples ingenieros editan prompts sin una convención de versionado compartida',
            fix: 'Adopta MAJOR.MINOR.PATCH desde el primer prompt en producción — aunque hoy solo un ingeniero escriba prompts, el próximo contratado hereda el sistema',
          },
          {
            mistake: 'Almacenar los prompts dentro del código de la aplicación en lugar de un directorio `/prompts/`',
            problem: 'Los prompts enterrados en el código de la aplicación no pueden revisarse, probarse ni versionarse de forma independiente — cambian con cada despliegue de la aplicación',
            fix: 'Mueve todos los prompts a `/prompts/` con los fixtures de prueba en `/prompts/tests/`. Esto los hace revisables como artefactos independientes sin tocar el código de la aplicación',
          },
          {
            mistake: 'Sin requisito de changelog por PR',
            problem: 'Cuando una regresión aparece semanas después, no hay registro de qué cambió, cuándo ni por qué — lo que obliga a una arqueología laboriosa a través del git log',
            fix: 'Haz obligatoria una entrada en CHANGELOG.md como requisito del PR mediante una comprobación de CI — el PR falla si no existe ninguna entrada de changelog para el archivo de prompt modificado',
          },
          {
            mistake: 'Probar solo el happy path',
            problem: 'Los casos límite que funcionan en la versión anterior fallan silenciosamente después de un cambio de prompt — detectados solo por quejas de usuarios o errores de parseo posterior en producción',
            fix: 'Requiere un mínimo de 10 casos de prueba golden incluyendo al menos 2 casos límite y 1 entrada adversarial — ningún PR hace merge sin que la suite de pruebas completa pase',
          },
          {
            mistake: 'Hacer rollback sin ejecutar pruebas de regresión',
            problem: 'La versión revertida reintroduce un bug que el cambio ahora revertido había corregido, creando una segunda regresión encima de la primera',
            fix: 'Siempre ejecuta la suite de regresión completa antes de hacer merge de un PR de reversión — trata los commits de rollback como cambios de producción que requieren el mismo gate de pruebas que los cambios hacia adelante',
          },
        ],
      },

      regionalConsiderations: {
        id: 'regional-considerations',
        title: 'Requisitos de cumplimiento y auditoría para cambios de prompts',
        content: [
          'Normativas como el EU AI Act establecen obligaciones de documentación y conservación de registros para proveedores y responsables del despliegue de sistemas de IA de alto riesgo, y sus fechas de aplicación y detalles ya se han ajustado antes, así que consulta el calendario oficial de la UE para tu caso. Un historial de versiones de prompts con autor, fecha, tipo de cambio y registro de aprobación puede apoyar esas obligaciones, pero no hace que un sistema cumpla la norma por sí solo.',
          'El artículo 22 del RGPD se refiere a decisiones basadas únicamente en tratamiento automatizado que afectan significativamente a las personas. El control de versiones y los registros de auditoría pueden servir como evidencia de supervisión humana sobre los cambios de prompts. Los equipos de salud y finanzas suelen enfrentar expectativas sectoriales de conservación y resistencia a manipulaciones (por ejemplo MiFID II, HIPAA o MDR); los plazos varían según la norma y la jurisdicción, así que confírmalos con tu asesoría legal o de cumplimiento. Si operas en Latinoamérica, revisa además la normativa local de protección de datos. Esta sección es información general, no asesoría jurídica.',
        ],
      },

      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué es el control de versiones de prompts?',
            a: 'El control de versiones de prompts es un sistema que rastrea cada cambio de un prompt de IA, permite el rollback a cualquier versión anterior y registra el autor y la razón de cada modificación. Aplica el versionado semántico (MAJOR.MINOR.PATCH) a los prompts: MAJOR para cambios de formato de salida que rompen compatibilidad, MINOR para mejoras de calidad, PATCH para correcciones de errores tipográficos/redacción. Los prompts se almacenan en Git como archivos de texto, los cambios pasan por revisión de PR y las versiones se etiquetan.',
          },
          {
            q: '¿Necesito un repositorio de Git separado para prompts o puedo usar mi repositorio de aplicación existente?',
            a: 'Para equipos de menos de 5 ingenieros o menos de 20 prompts: usa un directorio /prompts/ en tu repositorio de aplicación existente. Para equipos más grandes o cuando los prompts se comparten entre múltiples servicios: un repositorio de prompts dedicado ofrece una propiedad más clara, versionado independiente y control de acceso. Usa el repositorio de la aplicación si los prompts están estrechamente acoplados a la lógica de la aplicación; usa un repositorio separado si los prompts sirven a múltiples servicios o equipos.',
          },
          {
            q: '¿En qué se diferencia el versionado de prompts del versionado de modelos?',
            a: 'El versionado de prompts rastrea los cambios en las instrucciones de texto que envías a un modelo. El versionado de modelos rastrea qué modelo de IA y qué versión llama tu aplicación. Ambos requieren control de versiones separado. Cuando cambias el modelo objetivo, trátalo como un incremento MAJOR de la versión del prompt aunque el texto del prompt sea idéntico — los diferentes modelos responden de forma diferente al mismo prompt.',
          },
          { q: '¿Cuál es el tamaño mínimo recomendado de un conjunto de pruebas para un prompt de producción?', a: 'Un golden test set de 10–20 casos es un punto de partida habitual; PromptQuorum lo usa como regla práctica y ninguna norma fija un número. Cubre: happy path, casos límite (entrada vacía, entrada muy larga), entradas adversariales (intentos de anular las instrucciones) y modos de fallo conocidos. Los conjuntos muy pequeños pasan por alto casos límite y los muy grandes cuestan mucho de mantener; amplía el conjunto cuando un fallo real muestre una laguna.' },
          {
            q: '¿Cómo gestiono el versionado cuando el mismo prompt se usa en diferentes modelos?',
            a: 'Mantén un historial de versiones separado por combinación prompt+modelo. Usa un encabezado de metadatos en tu archivo de prompt: `# version: X.Y.Z | model: model-a`. Al desplegarlo en un nuevo modelo, crea un nuevo archivo variante en lugar de sobreescribir el existente. Ejecuta tu golden test set completo contra cada variante del modelo antes de promoverla.',
          },
          {
            q: '¿Debe cada cambio de redacción incrementar la versión?',
            a: 'Sí — cada cambio incrementa la versión en algún nivel. Correcciones de errores tipográficos: PATCH. Mejoras de calidad sin cambios de formato: MINOR. Cambios de formato/estructura que rompen los parsers posteriores: MAJOR. Nunca omitas el incremento de versión — incluso pequeños cambios de redacción pueden afectar inesperadamente el comportamiento del modelo, y un cambio sin versionar es difícil de revertir.',
          },
          { q: '¿Qué herramientas soportan el control de versiones de prompts de forma nativa?', a: 'Además de Git por sí solo, la documentación (leída el 23 de diciembre de 2026) describe versionado nativo de prompts en Langfuse, LangSmith y el MLflow Prompt Registry (consulta la pregunta anterior y la sección Fuentes). PromptQuorum no los probó. [PromptQuorum](/es/how-it-works) puede enviar el mismo prompt versionado a varios modelos a la vez para que compares las salidas antes del despliegue. Para configuraciones más simples, Git con un directorio /prompts/ cubre diff, historial y rollback.' },
          { q: '¿Cómo hago rollback de un prompt si no uso Git?', a: 'Si usas una herramienta de gestión de prompts como Langfuse, LangSmith o el MLflow Prompt Registry, la documentación (leída el 23 de diciembre de 2026) describe devolver una etiqueta, un entorno o un alias a la versión anterior; PromptQuorum no probó estas herramientas. Si guardas los prompts en variables de entorno, haz una copia antes de cada cambio y restaura mediante tu pipeline de despliegue. De ahora en adelante, añade al menos un archivo CHANGELOG.md — incluso sin Git, te da una referencia de rollback.' },
          { q: '¿Qué herramientas admiten rollback e historial de versiones de prompts?', a: 'Git por sí solo admite ambos para prompts guardados como archivos: `git log` muestra el historial y `git revert` deshace un cambio. Entre las herramientas dedicadas, la documentación (leída el 23 de diciembre de 2026) describe Langfuse (versiones y etiquetas como `production`; el rollback mueve la etiqueta), LangSmith (tags de commit y entornos Staging y Production con historial de rollback) y el MLflow Prompt Registry (versiones inmutables y alias). PromptQuorum no probó estos productos; consulta la documentación vigente y los límites de plan de cada proveedor.' },
          { q: '¿Cómo rastreo un error de producción hasta una versión del prompt?', a: 'Adjunta el identificador de la versión del prompt, el identificador del modelo y los parámetros principales a cada solicitud, como metadatos en tus logs o trazas. Cuando aparezca un error, filtra por esa versión para ver si empezó con un lanzamiento concreto. Sin ese registro, el historial de versiones muestra lo que existía, pero no lo que atendió una solicitud determinada. Revisa tus reglas de privacidad antes de registrar entradas y salidas, porque pueden contener datos personales.' },
          { q: '¿Cómo versiono y hago rollback de prompts entre entornos?', a: 'Trata cada cambio como una versión propia y sin modificar, y usa etiquetas o tags como `staging` y `production` para indicar qué versión ejecuta cada entorno. Promociona una versión moviendo la etiqueta cuando las pruebas pasen; el rollback devuelve la etiqueta a la versión anterior. Solo con Git, usa tags y `git revert` y vuelve a desplegar. En las pruebas, fija una versión exacta para que la prueba no cambie cuando se registre una versión nueva.' },
        ],
      },

      relatedReading: {
        id: 'related-reading',
        title: 'Lectura relacionada',
        items: [
          '[Flujo de revisión de prompts para equipos](/es/prompt-engineering/prompt-review-workflow-for-teams) — Lista de verificación de 7 puntos y gates CI/CD para revisar cambios de prompts antes del despliegue',
          '[Controles de calidad de build para salidas LLM](/es/prompt-engineering/build-quality-checks) — Controles de calidad automatizados que se ejecutan como parte del gate de PR de prompts',
          '[Cómo probar prompts en múltiples modelos](/es/prompt-engineering/how-to-test-prompts-across-models) — Pruebas de regresión multi-modelo para validar la consistencia del prompt antes del despliegue',
          '[Alucinaciones de IA: cómo detenerlas](/es/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — Técnicas de detección de alucinaciones para el paso de pruebas automatizadas en el flujo de trabajo de control de versiones',
          '[Framework RTF para prompts](/es/prompt-engineering/rtf-framework) — Formato de prompt estructurado (Rol, Tarea, Formato) que simplifica el versionado al hacer explícito el formato de salida',
        ],
      },

      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Semantic Versioning Specification ([semver.org](https://semver.org))](https://semver.org/) — Especificación canónica MAJOR.MINOR.PATCH, directamente aplicable al versionado de prompts',
          '[Git Documentation: git revert](https://git-scm.com/docs/git-revert) — Referencia oficial para el mecanismo de rollback principal usado en flujos de trabajo de control de versiones de prompts',
          '[Documentación de Langfuse: Prompt Version Control](https://langfuse.com/docs/prompt-management/features/prompt-version-control) — Documentación del proveedor sobre versiones y etiquetas de prompts, leída el 23 de diciembre de 2026',
          '[Documentación de LangSmith: Manage prompts](https://docs.langchain.com/langsmith/manage-prompts) — Documentación del proveedor sobre tags de commit, entornos e historial de rollback, leída el 23 de diciembre de 2026',
          '[Documentación de MLflow: Prompt Registry](https://mlflow.org/docs/latest/genai/prompt-registry/) — Documentación del proveedor sobre versiones inmutables de prompts y alias, leída el 23 de diciembre de 2026',
        ],
      },
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    theme: 'Team Operations & Governance',
    designSkin: 'hub',
    heroImage: '/images/prompt-version-control-overview-hero-ar.webp',
    title: 'التحكم في إصدارات الموجّهات: التتبع والتراجع وسير عمل الفريق',
    intro: 'الموجّهات غير الخاضعة للتحكم في الإصدارات تفشل بصمت — بدون سجل تغييرات، لا توجد مسار للتراجع عندما يُدهور تحديث الموجّه جودة المخرجات أو يُعطل المُحلِّلات اللاحقة. الإصدار الدلالي (MAJOR.MINOR.PATCH) وسير عمل فروع Git واختبارات الانحدار الآلية وسجلات التغييرات المهيكلة تطبّق على إدارة الموجّهات نفس الانضباط الذي تستخدمه فرق البرمجيات بالفعل للكود.',
    publishDate: '2026-04-30',
    dateModified: '2026-12-23',
    educationalLevel: 'Advanced',
    audience: 'المطورون الذين يديرون موجّهات LLM في الإنتاج، ومهندسو الموجّهات، وقادة فرق الهندسة',
    primaryTerm: 'Prompt Version Control',
    readTime: '10 دقائق للقراءة',
    seoTitle: 'التحكم في إصدارات الموجّهات: ⁨Git⁩ و⁨Semver⁩ والتراجع',
    metaDescription: '⁨git revert⁩ على موجّه يستغرق ثوانٍ؛ إعادة الاختبار بدون سجل تستغرق ساعات. طبّق ⁨MAJOR.MINOR.PATCH⁩ و⁨Git⁩ على كل تغيير في الموجّه لتراجع فوري.',
    leadAnswerBlock: '**التحكم في إصدارات الموجّهات يتتبع كل تغيير في موجّه الذكاء الاصطناعي باستخدام الإصدار الدلالي (MAJOR.MINOR.PATCH) وسير عمل Git. يُتيح التراجع السريع والتعاون في الفريق واكتشاف الانحدارات — نفس الانضباط المطبّق على الكود، مطبَّق على الموجّهات.**',
    quickFacts: [
      'الإصدار الدلالي للموجّهات: MAJOR عند تغييرات تنسيق المخرجات التي تُعطل التوافق، MINOR عند تحسينات الجودة، PATCH عند تصحيح الأخطاء الإملائية والتوضيحات',
      'تراجع `git revert` على موجّه أمر واحد؛ وبدون سجل إصدارات يجب إعادة بناء النص القديم يدوياً',
      'سجلات التغييرات في الموجّهات تتطلب 5 حقول: الإصدار والتاريخ والمؤلف ونوع التغيير (MAJOR/MINOR/PATCH) والتغيير المتوقع في المخرجات',
      'شغّل اختبارات الانحدار الآلية مقابل ≥10 حالات اختبار ذهبية في كل PR للموجّه قبل المراجعة اليدوية',
      'ثلاثة أنماط تفريع للموجّهات: feature/ (قدرة جديدة)، fix/ (انحدار)، experiment/ (اختبار A/B)',
    ],
    toc: [
      { label: 'لماذا نستخدم التحكم في الإصدارات', anchor: 'why-version-control' },
      { label: 'الإصدار الدلالي للموجّهات', anchor: 'semantic-versioning' },
      { label: 'إعداد سير عمل Git', anchor: 'git-workflow' },
      { label: 'متطلبات سجل التغييرات', anchor: 'changelog' },
      { label: 'استراتيجيات التراجع', anchor: 'rollback' },
      { label: 'Git أم سجل الموجّهات', anchor: 'registry-labels' },
      { label: 'التعاون في الفريق', anchor: 'team-collaboration' },
      { label: 'الاختبارات الآلية', anchor: 'automated-testing' },
      { label: 'الأخطاء الشائعة', anchor: 'mistakes' },
      { label: 'الامتثال والتدقيق', anchor: 'regional-considerations' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
      { label: 'المصادر', anchor: 'sources' },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'التحكم في إصدارات الموجّهات: التتبع والتراجع وسير عمل الفريق',
      description: 'الموجّهات غير الخاضعة للتحكم في الإصدارات تفشل بصمت — بدون سجل لا يوجد تراجع. طبّق الإصدار MAJOR.MINOR.PATCH وسير عمل Git واختبارات الانحدار الآلية على كل تغيير في الموجّه.',
      datePublished: '2026-04-30',
      dateModified: '2026-12-23',
      inLanguage: 'ar',
      proficiencyLevel: 'Advanced',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      url: 'https://www.promptquorum.com/ar/prompt-engineering/prompt-version-control-workflows',
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      image: buildOgImageObject(OG_SLUG, 'ar'),
      keywords: ['التحكم في إصدارات الموجّهات', 'إصدار الموجّهات', 'سير عمل Git للموجّهات', 'إدارة تغييرات الموجّهات', 'كيفية إصدار موجّهات الذكاء الاصطناعي'],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'git' },
        { '@type': 'SoftwareApplication', name: 'Langfuse' },
        { '@type': 'SoftwareApplication', name: 'LangSmith' },
        { '@type': 'SoftwareApplication', name: 'MLflow' },
        { '@type': 'SoftwareApplication', name: 'GitHub Actions' },
      ],
      about: [
        { '@type': 'Thing', name: 'التحكم في إصدارات الموجّهات', description: 'نظام لتتبع كل تغيير في موجّه الذكاء الاصطناعي، والتراجع إلى أي إصدار سابق، وتسجيل المؤلف وسبب كل تعديل' },
        { '@type': 'Thing', name: 'الإصدار الدلالي للموجّهات', description: 'تطبيق إصدار MAJOR.MINOR.PATCH على موجّهات الذكاء الاصطناعي: MAJOR لتغييرات تنسيق المخرجات التي تُعطل التوافق، MINOR لتحسينات الجودة، PATCH لتصحيح الأخطاء الإملائية والتوضيحات' },
        { '@type': 'Thing', name: 'التراجع عن الموجّه', description: 'عملية إعادة موجّه الذكاء الاصطناعي إلى إصدار معتمد سابق باستخدام git revert أو feature flags أو تجاوزات متغيرات البيئة' },
      ],
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'طرق التراجع عن الموجّهات',
      inLanguage: 'ar',
      numberOfItems: 3,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'git revert', description: 'التراجع القياسي: ينشئ commit جديداً يتراجع عن التغيير الإشكالي. عادةً سريع وقليل المخاطر مع سجل تدقيق كامل. موصى به لعمليات التراجع غير الطارئة.' },
        { '@type': 'ListItem', position: 2, name: 'تغيير feature flag', description: 'تغيير العلم إلى الإصدار السابق من الموجّه بدون الحاجة إلى نشر. يُنفَّذ عادةً في ثوانٍ مع توقف ضئيل أو بلا توقف. يتطلب نشر feature flags مسبقاً.' },
        { '@type': 'ListItem', position: 3, name: 'تجاوز متغير البيئة', description: 'تجاوز محتوى الموجّه عبر متغير البيئة بدون نشر كود. أسرع مسار hotfix؛ مخاطر متوسطة إذ تتجاوز التغييرات سير عمل المراجعة الطبيعي.' },
      ],
    },
    sections: {
      tldrCallout: {
        callouts: [
          {
            type: 'tldr',
            label: 'TL;DR',
            text: 'طبّق إصدار MAJOR.MINOR.PATCH وسير عمل Git على كل موجّه. كل تغيير يفتح PR، وكل PR يُشغّل اختبارات انحدار آلية، وكل دمج يُوسَم بإصدار. التراجع هو `git revert` — يُنفَّذ في ثوانٍ مع الحفاظ الكامل على سجل التدقيق.',
          },
        ],
      },

      tldr: {
        title: 'النقاط الرئيسية',
        isTldr: true,
        content: [
          '**ملخص:** التحكم في إصدارات الموجّهات يطبّق الإصدار الدلالي (MAJOR.MINOR.PATCH) وسير عمل Git على موجّهات الذكاء الاصطناعي. كل تغيير ينشئ PR، وكل PR يُشغّل اختبارات انحدار آلية، وكل دمج يُوسَم بإصدار. التراجع هو `git revert`. بدون التحكم في الإصدارات يصعب اكتشاف انخفاض الجودة ويصعب التراجع عنه.',
        ],
        items: [
          'طبّق MAJOR.MINOR.PATCH على الموجّهات: MAJOR لتغييرات تنسيق المخرجات التي تُعطل التوافق، MINOR لتحسينات الجودة، PATCH لتصحيح الأخطاء الإملائية/الصياغة',
          'خزّن الموجّهات في مجلد `/prompts/` في Git — عامِلها ككود وليس كإعدادات',
          'كل تغيير في الموجّه يفتح PR؛ تُشغَّل اختبارات الانحدار الآلية في كل PR قبل المراجعة اليدوية',
          'سجل التغييرات للموجّه يتطلب 5 حقول: الإصدار والتاريخ والمؤلف ونوع التغيير والتغيير المتوقع في المخرجات',
          'التراجع باستخدام `git revert` (قياسي)، أو feature flags (بدون توقف)، أو تجاوز متغير البيئة (hotfix)',
          'عيّن مالكاً للموجّه لكل منطقة وظيفية لتجنب تعارضات الدمج والمسؤوليات غير الواضحة',
          'مجموعة اختبار ذهبية من 10–20 مدخلاً تمثيلياً نقطة بداية شائعة لأي موجّه إنتاجي',
        ],
      },

      whyVersionControl: {
        id: 'why-version-control',
        title: 'لماذا يمنع التحكم في إصدارات الموجّهات الانحدارات الصامتة',
        content: [
          '**بدون التحكم في الإصدارات، تغيير الموجّه الذي يُدهور جودة المخرجات لا يترك أثراً — بدون سجل خطأ، بدون diff، بدون مسار للتراجع.** يُعيد النموذج ردوداً معقولة لكنها غير صحيحة بدلاً من رمي استثناءات. عندما تُكتشف انخفاض الجودة (عبر شكاوى المستخدمين أو مقاييس الدقة أو أخطاء التحليل اللاحقة)، قد يكون الموجّه الأصلي قد ضاع.',
          'ثلاثة أنماط فشل يمنعها التحكم في الإصدارات: (1) الانحدار الصامت — تغيير في الصياغة يُعدّل سلوك النموذج بشكل خفي، مما يُدهور جودة المخرجات في آلاف الطلبات قبل أن يلاحظ أحد. (2) فخ بلا تراجع — بدون سجل، استعادة الموجّه السابق تتطلب إعادة بنائه من الذاكرة أو سجلات النشر القديمة. (3) التعارض أثناء التعاون — مهندسان يُعدّلان نفس الموجّه بشكل مستقل ويُكتب أحدهما فوق تغيير الآخر بدون سجل لما ضاع.',
        ],
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'التحكم في إصدارات الموجّهات هو نظام يتتبع كل تغيير في موجّه الذكاء الاصطناعي، ويتيح التراجع إلى أي إصدار سابق، ويسجّل المؤلف وسبب كل تعديل.',
          },
        ],
        callouts: [
          { type: 'Warning', label: 'الانحدار الصامت', text: 'الموجّهات تفشل بصمت — تُعيد ردوداً معقولة لكنها غير صحيحة بدلاً من أخطاء. سجلات الأخطاء لديك لن تكتشف انخفاضات الجودة. فقط اختبارات الانحدار مقابل مجموعة اختبار ذهبية ستفعل ذلك.' },
        ],
      },

      semanticVersioning: {
        id: 'semantic-versioning',
        title: 'كيف يعمل الإصدار الدلالي لموجّهات الذكاء الاصطناعي',
        content: [
          '**إصدار MAJOR.MINOR.PATCH يُخبر كل مستدعٍ إذا كان تغيير الموجّه آمناً للتبني بدون إعادة اختبار الكود اللاحق.** MAJOR يعني أن تنسيق المخرجات تغيّر (المحللات اللاحقة ستنكسر). MINOR يعني أن الجودة تحسّنت لكن التنسيق مستقر. PATCH يعني أن الصياغة أو الوضوح فقط تغيّرا بدون تأثير على السلوك.',
        ],
        columns: ['نوع التغيير', 'متى ترفع الرقم', 'مثال', 'متوافق للخلف؟'],
        rows: [
          { 'نوع التغيير': 'MAJOR', 'متى ترفع الرقم': 'تنسيق المخرجات يتغيّر — من JSON إلى markdown، حقول مطلوبة جديدة، حذف حقول', 'مثال': 'vX.Y.Z → v(X+1).0.0', 'متوافق للخلف؟': 'لا — حدّث جميع المستدعين' },
          { 'نوع التغيير': 'MINOR', 'متى ترفع الرقم': 'تحسين الجودة، تحسين زمن الاستجابة، اتباع أفضل للتعليمات', 'مثال': 'vX.Y.Z → vX.(Y+1).0', 'متوافق للخلف؟': 'نعم — آمن للتبني' },
          { 'نوع التغيير': 'PATCH', 'متى ترفع الرقم': 'تصحيح خطأ إملائي، توضيح، صياغة طفيفة لا تُغيّر سلوك النموذج', 'مثال': 'vX.Y.Z → vX.Y.(Z+1)', 'متوافق للخلف؟': 'نعم — لا تغيير في السلوك المتوقع' },
        ],
        callouts: [
          { type: 'Key Point', label: 'مُشغّل MAJOR', text: 'ارفع MAJOR في كل مرة ينكسر فيها الكود اللاحق الذي يُحلّل مخرجات موجّهك. إذا تغيّرت المخرجات من مصفوفة JSON إلى قائمة markdown، فهذا رفع MAJOR حتى لو كان المحتوى متطابقاً.' },
          { type: 'Pro Tip', label: 'وسم في Git', text: 'وسّم كل إصدار بعد الدمج: `git tag vX.Y.Z -m "تحسين استنتاج استخراج التواريخ"`. هذا ينشئ مرجعاً دائماً للتراجع.' },
        ],
      },

      gitWorkflow: {
        id: 'git-workflow',
        title: 'كيفية إعداد سير عمل Git لتغييرات الموجّهات',
        content: [
          '**سير العمل القياسي هو: إنشاء فرع → تعديل الموجّه → تشغيل اختبارات الانحدار → فتح PR → دمج ووسم.** كل خطوة تعكس تغيير كود البرنامج — لأن الموجّه هو كود.',
        ],
        numberedItems: [
          'أنشئ فرع feature: `git checkout -b feature/add-json-output`. استخدم بوادئ `feature/` (قدرة جديدة)، `fix/` (تصحيح انحدار)، أو `experiment/` (اختبار A/B).',
          'عدّل ملف الموجّه في `/prompts/[name].txt`. حدّث تعليق الإصدار في البداية: `# version: X.Y.Z | changed: JSON output format | author: jane`.',
          'شغّل مجموعة الانحدار الآلية مقابل مجموعة الاختبار الذهبية (10 حالات على الأقل). يجب أن تشمل الاختبارات: التحقق من التنسيق، ومقارنة المخرجات مقابل الردود الذهبية، وعلم الهلوسة، والكمون. يجب أن تنجح جميع الاختبارات قبل فتح PR.',
          'افتح PR بوصف يغطي: ما الذي تغيّر، ولماذا، وأي رفع للإصدار (MAJOR/MINOR/PATCH) والتغيير المتوقع في المخرجات. المراجع يتحقق من: الوضوح، مخاطر الهلوسة، تنسيق المخرجات، والأمان.',
          'بعد الموافقة، ادمج في main وسّم الإصدار: `git tag vX.Y.Z -m "JSON output format — MAJOR"` ثم `git push origin vX.Y.Z`.',
        ],
        codeBlock: `# .github/workflows/prompt-regression.yml
name: Prompt Regression Tests
on:
  pull_request:
    paths:
      - 'prompts/**'

jobs:
  test:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v7
      - name: Run prompt regression tests
        run: npm run test:prompts
        env:
          OPENAI_API_KEY: \${{ secrets.OPENAI_API_KEY }}`,
        codeLanguage: 'yaml',
        callouts: [
          { type: 'Pro Tip', label: 'هيكل المجلدات', text: 'خزّن الموجّهات في `/prompts/` وأدوات الاختبار في `/prompts/tests/`. هذا يجعل ملفات الموجّهات قابلة للمراجعة بشكل مستقل، منفصلة عن كود التطبيق، بينما تبقى في نفس المستودع.' },
        ],
      },

      changelog: {
        id: 'changelog',
        itemHeadings: true,
        title: 'ما يجب أن تتضمنه كل إدخال في سجل التغييرات للموجّه',
        content: [
          '**إدخال سجل التغييرات للموجّه يتطلب 5 حقول: الإصدار والتاريخ والمؤلف ونوع التغيير والتغيير المتوقع في المخرجات.** التغيير في المخرجات هو الحقل الأهم: يصف كيف ستختلف استجابة النموذج بعد التغيير، لكي يعرف المستدعون اللاحقون ما يجب تحديثه.',
        ],
        columns: ['الحقل', 'مطلوب', 'مثال'],
        rows: [
          { 'الحقل': 'version', 'مطلوب': 'نعم', 'مثال': '`vX.Y.Z`' },
          { 'الحقل': 'date', 'مطلوب': 'نعم', 'مثال': '`YYYY-MM-DD`' },
          { 'الحقل': 'author', 'مطلوب': 'نعم', 'مثال': '`jane.smith@company.com`' },
          { 'الحقل': 'change type', 'مطلوب': 'نعم', 'مثال': '`MINOR — تحسين استنتاج استخراج التواريخ`' },
          { 'الحقل': 'expected output delta', 'مطلوب': 'نعم', 'مثال': '`حقول التاريخ تستخدم الآن ISO 8601 باستمرار (YYYY-MM-DD). السابق: MM/DD/YYYY في ~30% من الحالات الحدية.`' },
        ],
        codeBlock: `## [vX.Y.Z] — YYYY-MM-DD

**Author:** jane.smith@company.com
**Change type:** MINOR — improved date extraction reasoning
**Expected output delta:** Date fields now consistently use ISO 8601 format (YYYY-MM-DD).
  Previous behavior: returned MM/DD/YYYY in ~30% of edge cases.
  Backwards-compatible — parsers accepting ISO 8601 require no update.

**Test results:** 18/18 golden test cases passed (previously 15/18).`,
        codeLanguage: 'markdown',
        callouts: [
          { type: 'Best Practice', label: 'اكتب سجل التغييرات أولاً', text: 'اكتب إدخال سجل التغييرات قبل كتابة تغيير الموجّه — هذا يُجبرك على توضيح النية. إذا لم تستطع وصف التغيير المتوقع في المخرجات، فأنت لم تفهم بعد ما تُغيّره.' },
        ],
      },

      rollback: {
        id: 'rollback',
        title: 'متى وكيف تتراجع عن موجّه إلى إصدار سابق',
        content: [
          '**`git revert` هو مسار التراجع القياسي — ينشئ commit جديداً يتراجع عن التغيير الإشكالي بدون حذف السجل.** اعرف مُشغّلات التراجع وكيّف الطريقة حسب الإلحاح.',
          'مُشغّلات التراجع: (1) انخفاض الجودة في الإنتاج مكتشف عبر مقاييس الدقة أو تقارير المستخدمين. (2) مشكلة أمنية وُجدت في الموجّه المنشور. (3) تحديث إصدار النموذج يُعطل التوافق مع الموجّه الحالي. (4) منطق الأعمال تغيّر مما يجعل تنسيق المخرجات السابق غير صحيح.',
        ],
        columns: ['طريقة التراجع', 'السرعة', 'المخاطر', 'متى تستخدمها'],
        rows: [
          { 'طريقة التراجع': '`git revert <commit>`', 'السرعة': 'ثوانٍ للإنشاء، دقائق للنشر', 'المخاطر': 'منخفض — ينشئ commit عكس موثّق', 'متى تستخدمها': 'تراجع قياسي غير طارئ؛ يحفظ سجل التدقيق الكامل' },
          { 'طريقة التراجع': 'تغيير feature flag', 'السرعة': 'ثوانٍ — بدون حاجة للنشر', 'المخاطر': 'منخفض — بدون توقف إذا كانت العلامات مُنشرة مسبقاً', 'متى تستخدمها': 'عندما يكون اختيار الموجّه خلف علم بالفعل والنظام نشط' },
          { 'طريقة التراجع': 'تجاوز متغير البيئة', 'السرعة': 'ثوانٍ — بدون نشر كود', 'المخاطر': 'متوسط — يتجاوز سير عمل المراجعة الطبيعي', 'متى تستخدمها': 'فقط لـ hotfix الطارئ؛ تابع فوراً بـ PR لـ `git revert` صحيح' },
        ],
        callouts: [
          { type: 'Warning', label: 'اختبر قبل التراجع', text: 'شغّل اختبارات الانحدار قبل التراجع — فقد تُعيد إدخال خطأ تم تصحيحه سابقاً. الخطأ الذي كان الإصدار المتراجع عنه قد صحّحه قد يكون أسوأ من الانحدار الذي تهرب منه.' },
        ],
      },

      registryLabels: {
        id: 'registry-labels',
        title: 'متى يكفي Git ومتى يفيد سجل الموجّهات',
        content: [
          '**يغطي Git السجل والمراجعة والتراجع للموجّهات المحفوظة كملفات؛ ويضيف سجل الموجّهات إصدارات مسمّاة وتسميات للبيئات وجلباً وقت التشغيل.** في الوثائق التي قُرئت في 23 ديسمبر 2026 يتشابه النمط عبر الأدوات الثلاث: تسمية أو وسم أو اسم بديل (alias) قابل للنقل مثل `production` يشير إلى إصدار واحد، وتذكر وثائق MLflow أن إصداراتها غير قابلة للتعديل. ويعني التراجع حينئذٍ نقل التسمية إلى الإصدار السابق بدل إعادة نشر التطبيق.',
          'وفق وثائق كل مزوّد (قُرئت في 23 ديسمبر 2026)، تتيح Langfuse منح تسميات (labels) لإصدارات الموجّه، وتتيح LangSmith منح وسوم commit وتحتفظ بسجل تراجع لبيئتي Staging وProduction، ويجعل MLflow Prompt Registry الأسماء البديلة (aliases) تشير إلى إصدارات غير قابلة للتعديل. لم تختبر PromptQuorum هذه المنتجات، وقد تختلف الميزات والخطط والحدود عن الوثائق، فراجع صفحات المزوّدين في قسم المصادر.',
          'لا تُرقِّم إصدارات النص وحده. لا يمكن إعادة إنتاج إصدار الموجّه إلا مع معرّف النموذج ومعاملات أخذ العينات وتعريفات الأدوات ومتغيرات القالب التي عمل بها، لأن تغيّر أيٍّ منها قد يبدّل السلوك بينما يبقى نص الموجّه كما هو. سجّل إصدار الموجّه مع كل طلب كي يمكن تتبّع خطأ الإنتاج إلى الإصدار الذي خدمه.',
        ],
        items: [
          'يكفي Git وحده غالباً عندما يملك فريق واحد الموجّهات، وتُنشر الموجّهات مع التطبيق، ويكون التراجع عبر نشر عادي مقبولاً.',
          'يفيد السجل أو نظام التسميات عندما تتغير الموجّهات أسرع من إصدارات التطبيق، أو يعدّل الموجّهات أشخاص غير مطوّرين، أو يجب إرجاع بيئة الإنتاج إلى إصدار أقدم دون نشر.',
          'افصل بين الحفظ والإصدار: احفظ إصداراً للمراجعة والاختبار، ثم أصدره بنقل التسمية بعد نجاح الاختبارات.',
          'ثبّت في الاختبارات إصداراً محدداً بدل اسم بديل متحرك؛ فوثائق MLflow (قُرئت في 23 ديسمبر 2026) تصف اسماً بديلاً محجوزاً يشير إلى أحدث إصدار ويتحرك مع كل إصدار جديد.',
          'حدّد قبل الإصدار ما الذي يستدعي التراجع وإلى أي إصدار ستعود، مثل فشل اختبار المجموعة الذهبية أو ازدياد أخطاء التنسيق.',
        ],
        callouts: [
          { type: 'Key Point', label: 'سجّل الإصدار', text: 'دون إصدار الموجّه في سجل كل طلب، يُظهر السجل الإصدارات التي وُجدت لكنه لا يبيّن أيها أنتج إجابة بعينها.' },
        ],
      },

      teamCollaboration: {
        id: 'team-collaboration',
        title: 'كيف تتعاون الفرق على تغييرات الموجّهات بدون تعارضات',
        content: [
          '**الملكية تمنع تعارضات الدمج: عيّن مالكاً للموجّه لكل منطقة وظيفية، وكل التغييرات على هذا الموجّه تتطلب مراجعة ذلك المالك.** بدون ملكية واضحة، مهندسان يُعدّلان نفس الموجّه بالتوازي والدمج اللاحق يُكتب بصمت فوق التغيير السابق.',
          'نمطان للمستودع يعملان للفرق: (1) Monorepo مع مجلد `/prompts/` — أفضل عندما تكون الموجّهات مرتبطة ارتباطاً وثيقاً بخدمة واحدة وتحتاج تغييرات الموجّهات للنشر مع التطبيق. (2) مستودع أو حزمة موجّهات مخصصة — أفضل عندما تُشارَك الموجّهات بين خدمات متعددة، أو عندما يحتاج مهندسو الموجّهات إلى دورات مراجعة مستقلة بدون الوصول إلى مستودع التطبيق.',
        ],
        callouts: [
          { type: 'Best Practice', label: 'نموذج الملكية', text: 'عيّن مالكاً للموجّه لكل منطقة وظيفية (مثلاً، مالك موجّه الاستخراج، مالك موجّه التصنيف). كل تغيير على هذا الموجّه يمر بمراجعة ذلك المالك — بدون استثناءات.' },
        ],
      },

      automatedTesting: {
        id: 'automated-testing',
        title: 'ما تكتشفه الاختبارات الآلية قبل نشر تغيير الموجّه',
        content: [
          '**اختبارات الانحدار تكتشف كسر التنسيق؛ LLM-as-judge يكتشف انخفاضات الجودة.** أربعة أنواع من الاختبارات تغطي أنماط الفشل الرئيسية قبل أن يصل تغيير الموجّه إلى الإنتاج.',
          'الأنواع الأربعة من الاختبارات: (1) التحقق من التنسيق — يتحقق أن المخرجات تتطابق مع المخطط المتوقع (هيكل JSON، الحقول المطلوبة، أنواع البيانات). يُشغَّل في ميلي ثانية ويكتشف أكثر التغييرات الإشكالية شيوعاً. (2) مقارنة المجموعة الذهبية — يقارن المخرجات مقابل ردود صحيحة تحقق منها يدوياً البشر على 10–20 مدخلاً تمثيلياً. LLM-as-judge أو مقاييس تشابه السلاسل تُقيّم المقارنة. (3) علم الهلوسة — يكتشف الادعاءات الواقعية في المخرجات غير المستندة إلى السياق المُقدَّم. يُعلّم أي رد يدّعي حقائق غير موجودة في المدخل. (4) فحص الكمون — يتحقق أن متوسط وقت الاستجابة يبقى ضمن نطاق مقبول (مثلاً p95 ≤ 3s). يكتشف الموجّهات التي تُسبّب حوسبة مفرطة للنموذج.',
        ],
        callouts: [
          { type: 'Key Point', label: 'مجموعة اختبار مبدئية', text: 'مجموعة اختبار ذهبية من 10–20 مدخلاً تمثيلياً نقطة بداية عملية لأي موجّه إنتاجي (قاعدة عملية لدى PromptQuorum وليست معياراً). تغطي: المسار الطبيعي، الحالات الحدية (مدخل فارغ/طويل جداً)، المدخلات التعارضية وأنماط الفشل المعروفة.' },
        ],
      },

      mistakes: {
        id: 'mistakes',
        title: 'الأخطاء الشائعة في التحكم في إصدارات الموجّهات',
        mistakes: [
          {
            mistake: 'بدون مخطط إصدار منذ اليوم الأول',
            problem: 'التغييرات الإشكالية الصامتة تُنشر عندما يكبر الفريق ويُعدّل مهندسون متعددون الموجّهات بدون اتفاقية إصدار مشتركة',
            fix: 'تبنَّ MAJOR.MINOR.PATCH من أول موجّه في الإنتاج — حتى لو كان مهندس واحد فقط يكتب الموجّهات اليوم، المُوظَّف التالي يرث النظام',
          },
          {
            mistake: 'تخزين الموجّهات داخل كود التطبيق بدلاً من مجلد `/prompts/`',
            problem: 'الموجّهات المدفونة في كود التطبيق لا يمكن مراجعتها أو اختبارها أو إصدارها بشكل مستقل — تتغيّر مع كل نشر للتطبيق',
            fix: 'انقل جميع الموجّهات إلى `/prompts/` مع أدوات الاختبار في `/prompts/tests/`. هذا يجعلها قابلة للمراجعة كمنتجات مستقلة بدون لمس كود التطبيق',
          },
          {
            mistake: 'بدون اشتراط سجل تغييرات لكل PR',
            problem: 'عندما تظهر انحدارات بعد أسابيع، لا يوجد سجل لما تغيّر، متى، أو لماذا — مما يُجبر على تنقيب مُضنٍ عبر git log',
            fix: 'اجعل إدخال CHANGELOG.md إلزامياً كاشتراط PR عبر فحص CI — يفشل PR إذا لم يوجد إدخال سجل تغييرات لملف الموجّه المُعدَّل',
          },
          {
            mistake: 'اختبار المسار الطبيعي فقط',
            problem: 'الحالات الحدية التي تعمل في الإصدار السابق تفشل بصمت بعد تغيير الموجّه — تُكتشف فقط من خلال شكاوى المستخدمين أو أخطاء التحليل اللاحقة في الإنتاج',
            fix: 'اشترط 10 حالات اختبار ذهبية على الأقل تشمل حالتين حديتين على الأقل ومدخلاً تعارضياً واحداً — لا يُدمج أي PR بدون نجاح مجموعة الاختبار الكاملة',
          },
          {
            mistake: 'التراجع بدون تشغيل اختبارات الانحدار',
            problem: 'الإصدار المتراجع عنه يُعيد إدخال خطأ كان التغيير المُتراجَع عنه قد صحّحه، مما يخلق انحداراً ثانياً فوق الأول',
            fix: 'شغّل دائماً مجموعة الانحدار الكاملة قبل دمج PR للتراجع — عامِل commits التراجع كتغييرات إنتاج تتطلب نفس بوابة الاختبار للتغييرات الأمامية',
          },
        ],
      },

      regionalConsiderations: {
        id: 'regional-considerations',
        title: 'متطلبات الامتثال والتدقيق لتغييرات الموجّهات',
        content: [
          'تفرض لوائح مثل EU AI Act التزامات توثيق وحفظ سجلات على مزوّدي ومشغّلي أنظمة الذكاء الاصطناعي عالية المخاطر، وقد جرى تعديل مواعيد تطبيقها وتفاصيلها سابقاً، لذا راجع الجدول الزمني الرسمي للاتحاد الأوروبي لحالتك. سجل إصدارات الموجّهات مع المؤلف والتاريخ ونوع التغيير وسجل الموافقة قد يدعم هذه الالتزامات، لكنه لا يجعل النظام ممتثلاً بمفرده.',
          'تتعلق المادة 22 من GDPR بالقرارات المبنية على معالجة آلية بحتة وتؤثر في الأفراد تأثيراً كبيراً. يمكن أن تكون سجلات التحكم في الإصدارات والتدقيق دليلاً على الإشراف البشري على تغييرات الموجّهات. كثيراً ما تواجه فرق الصحة والمالية توقعات قطاعية لحفظ السجلات ومنع التلاعب بها (مثل MiFID II وHIPAA)، وتختلف مدد الحفظ حسب النظام والولاية القضائية، فتأكد منها مع مستشارك القانوني أو فريق الامتثال. في دول الخليج، راجع كذلك أنظمة حماية البيانات الوطنية مثل PDPL في السعودية. هذا القسم معلومات عامة وليس استشارة قانونية.',
        ],
      },

      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما هو التحكم في إصدارات الموجّهات؟',
            a: 'التحكم في إصدارات الموجّهات هو نظام يتتبع كل تغيير في موجّه الذكاء الاصطناعي، ويتيح التراجع إلى أي إصدار سابق، ويسجّل المؤلف وسبب كل تعديل. يطبّق الإصدار الدلالي (MAJOR.MINOR.PATCH) على الموجّهات: MAJOR لتغييرات تنسيق المخرجات التي تُعطل التوافق، MINOR لتحسينات الجودة، PATCH لتصحيح الأخطاء الإملائية/الصياغة. تُخزَّن الموجّهات في Git كملفات نصية، التغييرات تمر بمراجعة PR، والإصدارات تُوسَم.',
          },
          {
            q: 'هل أحتاج مستودع Git منفصل للموجّهات أم يمكنني استخدام مستودع التطبيق الحالي؟',
            a: 'للفرق التي تضم أقل من 5 مهندسين أو أقل من 20 موجّهاً: استخدم مجلد /prompts/ في مستودع تطبيقك الحالي. للفرق الأكبر أو عندما تُشارَك الموجّهات بين خدمات متعددة: مستودع موجّهات مخصص يوفر ملكية أوضح، إصداراً مستقلاً، وتحكماً في الوصول. استخدم مستودع التطبيق إذا كانت الموجّهات مرتبطة ارتباطاً وثيقاً بمنطق التطبيق؛ استخدم مستودعاً منفصلاً إذا كانت الموجّهات تخدم خدمات أو فرقاً متعددة.',
          },
          {
            q: 'كيف يختلف إصدار الموجّهات عن إصدار النماذج؟',
            a: 'إصدار الموجّهات يتتبع التغييرات في تعليمات النص التي ترسلها إلى نموذج. إصدار النماذج يتتبع أي إصدار من الذكاء الاصطناعي تستدعيه تطبيقاتك. كلاهما يتطلب تحكماً مستقلاً في الإصدارات. عندما تغيّر النموذج المستهدف، عامِله كرفع MAJOR لإصدار الموجّه حتى لو كان نص الموجّه متطابقاً — نماذج مختلفة تستجيب بشكل مختلف لنفس الموجّه.',
          },
          { q: 'ما الحجم الأدنى الموصى به لمجموعة الاختبار لموجّه إنتاجي؟', a: 'تُعدّ 10–20 حالة اختبار ذهبية نقطة بداية شائعة؛ تستخدمها PromptQuorum قاعدة عملية، ولا يحدّد معيار رقماً بعينه. غطِّ: المسار الطبيعي والحالات الحدية (مدخل فارغ، مدخل طويل جداً) والمدخلات التعارضية (محاولات تجاوز التعليمات) وأنماط الفشل المعروفة. المجموعات الصغيرة جداً تُفوّت حالات حدية، والكبيرة جداً مكلفة الصيانة؛ وسّع المجموعة عندما يكشف فشل حقيقي ثغرة.' },
          {
            q: 'كيف أدير الإصدار عندما يُستخدم نفس الموجّه على نماذج مختلفة؟',
            a: 'احتفظ بسجل إصدارات منفصل لكل مجموعة موجّه+نموذج. استخدم رأس بيانات وصفية في ملف موجّهك: `# version: X.Y.Z | model: model-a`. عند نشره على نموذج جديد، أنشئ ملف متغير جديد بدلاً من الكتابة فوق الموجود. شغّل مجموعة اختبارك الذهبية الكاملة مقابل كل متغير نموذج قبل ترقيته.',
          },
          {
            q: 'هل يجب أن يرفع كل تغيير في الصياغة الإصدار؟',
            a: 'نعم — كل تغيير يرفع الإصدار على مستوى ما. تصحيحات الأخطاء الإملائية: PATCH. تحسينات الجودة بدون تغييرات في التنسيق: MINOR. تغييرات التنسيق/الهيكل التي تُعطل المحللات اللاحقة: MAJOR. لا تتخطَّ رفع الإصدار أبداً — حتى تغييرات الصياغة الصغيرة يمكن أن تؤثر بشكل غير متوقع على سلوك النموذج، ويصعب التراجع عن تغيير بدون إصدار.',
          },
          { q: 'ما الأدوات التي تدعم التحكم في إصدارات الموجّهات بشكل أصلي؟', a: 'إلى جانب Git وحده، تصف الوثائق (قُرئت في 23 ديسمبر 2026) إصدارات الموجّهات الأصلية في Langfuse وLangSmith وMLflow Prompt Registry (انظر السؤال أعلاه وقسم المصادر). لم تختبرها PromptQuorum. يمكن لـ [PromptQuorum](/ar/how-it-works) إرسال الموجّه المُصدَر نفسه إلى عدة نماذج في وقت واحد لمقارنة المخرجات قبل النشر. وللإعدادات الأبسط يغطي Git مع مجلد /prompts/ الفروقات والسجل والتراجع.' },
          { q: 'كيف أتراجع عن موجّه إذا كنت لا أستخدم Git؟', a: 'إذا استخدمت أداة لإدارة الموجّهات مثل Langfuse أو LangSmith أو MLflow Prompt Registry، فإن الوثائق (قُرئت في 23 ديسمبر 2026) تصف إعادة تسمية أو بيئة أو اسم بديل إلى الإصدار السابق؛ ولم تختبر PromptQuorum هذه الأدوات. إذا خزّنت الموجّهات في متغيرات بيئة، فاحتفظ بنسخة احتياطية قبل كل تغيير واستعدها عبر مسار النشر لديك. وأضف مستقبلاً ملف CHANGELOG.md على الأقل — حتى دون Git يمنحك مرجعاً للتراجع.' },
          { q: 'ما الأدوات التي تدعم التراجع وسجل الإصدارات للموجّهات؟', a: 'يدعم Git الأمرين للموجّهات المحفوظة كملفات: يعرض `git log` السجل ويلغي `git revert` تغييراً ما. وبين الأدوات المتخصصة، تصف الوثائق (قُرئت في 23 ديسمبر 2026) Langfuse (إصدارات وتسميات مثل `production`، ويتم التراجع بنقل التسمية)، وLangSmith (وسوم commit وبيئتا Staging وProduction مع سجل تراجع)، وMLflow Prompt Registry (إصدارات غير قابلة للتعديل وأسماء بديلة). لم تختبر PromptQuorum هذه المنتجات، فراجع الوثائق الحالية وحدود الخطة لدى كل مزوّد.' },
          { q: 'كيف أتتبّع خطأ في الإنتاج إلى إصدار موجّه؟', a: 'أرفق معرّف إصدار الموجّه ومعرّف النموذج وأهم المعاملات بكل طلب كبيانات وصفية في السجلات أو التتبعات. عند ظهور خطأ، صفِّ بحسب هذا الإصدار لترى هل بدأ مع إصدار بعينه. دون هذا السجل يبيّن تاريخ الإصدارات ما كان موجوداً، لا ما خدم طلباً محدداً. راجع قواعد الخصوصية لديك قبل تسجيل المدخلات والمخرجات، فقد تحتوي بيانات شخصية.' },
          { q: 'كيف أُصدر الموجّهات وأتراجع عنها عبر البيئات؟', a: 'اعتبر كل تغيير إصداراً مستقلاً لا يتغير، واستخدم تسميات أو وسوماً مثل `staging` و`production` لتحديد الإصدار الذي تشغّله كل بيئة. رقِّ الإصدار بنقل التسمية بعد نجاح الاختبارات، وتراجع بنقلها إلى الإصدار السابق. مع Git وحده استخدم الوسوم و`git revert` ثم أعد النشر. ثبّت في الاختبارات إصداراً محدداً كي لا يتغير الاختبار عند تسجيل إصدار جديد.' },
        ],
      },

      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[سير عمل مراجعة الموجّهات للفرق](/ar/prompt-engineering/prompt-review-workflow-for-teams) — قائمة تحقق من 7 نقاط وبوابات CI/CD لمراجعة تغييرات الموجّهات قبل النشر',
          '[ضوابط جودة البناء لمخرجات LLM](/ar/prompt-engineering/build-quality-checks) — ضوابط الجودة الآلية التي تُشغَّل كجزء من بوابة PR للموجّهات',
          '[كيفية اختبار الموجّهات على نماذج متعددة](/ar/prompt-engineering/how-to-test-prompts-across-models) — اختبارات انحدار متعددة النماذج للتحقق من اتساق الموجّه قبل النشر',
          '[هلوسة الذكاء الاصطناعي: كيفية إيقافها](/ar/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — تقنيات اكتشاف الهلوسة لخطوة الاختبارات الآلية في سير عمل التحكم في الإصدارات',
          '[إطار RTF للموجّهات](/ar/prompt-engineering/rtf-framework) — تنسيق موجّه مهيكل (الدور، المهمة، التنسيق) يُبسّط الإصدار بجعل تنسيق المخرجات صريحاً',
        ],
      },

      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Semantic Versioning Specification ([semver.org](https://semver.org))](https://semver.org/) — مواصفة MAJOR.MINOR.PATCH القانونية، قابلة للتطبيق مباشرة على إصدار الموجّهات',
          '[Git Documentation: git revert](https://git-scm.com/docs/git-revert) — المرجع الرسمي لآلية التراجع الرئيسية المستخدمة في سير عمل التحكم في إصدارات الموجّهات',
          '[وثائق Langfuse: Prompt Version Control](https://langfuse.com/docs/prompt-management/features/prompt-version-control) — وثائق المزوّد عن إصدارات الموجّهات والتسميات، قُرئت في 23 ديسمبر 2026',
          '[وثائق LangSmith: Manage prompts](https://docs.langchain.com/langsmith/manage-prompts) — وثائق المزوّد عن وسوم commit والبيئات وسجل التراجع، قُرئت في 23 ديسمبر 2026',
          '[وثائق MLflow: Prompt Registry](https://mlflow.org/docs/latest/genai/prompt-registry/) — وثائق المزوّد عن إصدارات الموجّهات غير القابلة للتعديل والأسماء البديلة، قُرئت في 23 ديسمبر 2026',
        ],
      },
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    theme: 'Team Operations & Governance',
    designSkin: 'hub',
    heroImage: '/images/prompt-version-control-overview-hero-pt.webp',
    title: 'Controle de versão de prompts: rastreamento, rollback e fluxos de trabalho em equipe',
    intro: 'Prompts sem controle de versão falham silenciosamente — sem histórico de alterações, não há caminho de rollback quando uma atualização de prompt degrada a qualidade da saída ou quebra os parsers posteriores. O versionamento semântico (MAJOR.MINOR.PATCH), fluxos de trabalho de branches do Git, testes de regressão automatizados e changelogs estruturados aplicam aos prompts a mesma disciplina que as equipes de software já usam para o código.',
    publishDate: '2026-04-30',
    dateModified: '2026-12-23',
    educationalLevel: 'Advanced',
    audience: 'Desenvolvedores que gerenciam prompts LLM em produção, engenheiros de prompts, líderes de equipes de engenharia',
    primaryTerm: 'Controle de Versão de Prompts',
    readTime: '10 min de leitura',
    seoTitle: 'Controle de versão de prompts: Git, Semver e rollback',
    metaDescription: 'Prompts sem controle de versão falham em silêncio: sem rollback nem histórico. Aplique o versionamento MAJOR.MINOR.PATCH e Git a cada alteração de prompt.',
    leadAnswerBlock: '**O controle de versão de prompts rastreia cada alteração de um prompt de IA usando versionamento semântico (MAJOR.MINOR.PATCH) e fluxos de trabalho do Git. Ele permite rollback rápido, colaboração em equipe e detecção de regressões — a mesma disciplina aplicada ao código, agora aplicada a prompts.**',
    quickFacts: [
      'Versionamento semântico para prompts: MAJOR em alterações de formato de saída que quebram compatibilidade, MINOR em melhorias de qualidade, PATCH em correções de erros tipográficos/esclarecimentos',
      'Um git revert em um prompt é um único comando; sem histórico de versões, é preciso reconstruir o texto antigo à mão',
      'Os changelogs de prompts requerem 5 campos: versão, data, autor, tipo de alteração (MAJOR/MINOR/PATCH) e delta de saída esperado',
      'Execute testes de regressão automatizados contra ≥10 casos de teste golden em cada PR de prompt antes da revisão manual',
      'Três padrões de branching para prompts: feature/ (nova capacidade), fix/ (regressão), experiment/ (teste A/B)',
    ],
    toc: [
      { label: 'Por que controle de versões', anchor: 'why-version-control' },
      { label: 'Versionamento semântico para prompts', anchor: 'semantic-versioning' },
      { label: 'Configuração do fluxo de trabalho no Git', anchor: 'git-workflow' },
      { label: 'Requisitos do changelog', anchor: 'changelog' },
      { label: 'Estratégias de rollback', anchor: 'rollback' },
      { label: 'Git ou registro de prompts', anchor: 'registry-labels' },
      { label: 'Colaboração em equipe', anchor: 'team-collaboration' },
      { label: 'Testes automatizados', anchor: 'automated-testing' },
      { label: 'Erros comuns', anchor: 'mistakes' },
      { label: 'Conformidade e auditoria', anchor: 'regional-considerations' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Leitura relacionada', anchor: 'related-reading' },
      { label: 'Fontes', anchor: 'sources' },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Controle de versão de prompts: rastreamento, rollback e fluxos de trabalho em equipe',
      description: 'Prompts sem controle de versão falham silenciosamente — sem histórico não há rollback. Aplique o versionamento MAJOR.MINOR.PATCH, fluxos de trabalho do Git e testes de regressão automatizados a cada alteração de prompt.',
      datePublished: '2026-04-30',
      dateModified: '2026-12-23',
      inLanguage: 'pt-BR',
      proficiencyLevel: 'Advanced',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      url: 'https://www.promptquorum.com/pt/prompt-engineering/prompt-version-control-workflows',
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      image: buildOgImageObject(OG_SLUG, 'pt'),
      keywords: ['controle de versão de prompts', 'versionamento de prompts', 'fluxo de trabalho Git para prompts', 'gerenciamento de alterações de prompts', 'como versionar prompts de IA'],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'git' },
        { '@type': 'SoftwareApplication', name: 'Langfuse' },
        { '@type': 'SoftwareApplication', name: 'LangSmith' },
        { '@type': 'SoftwareApplication', name: 'MLflow' },
        { '@type': 'SoftwareApplication', name: 'GitHub Actions' },
      ],
      about: [
        { '@type': 'Thing', name: 'Controle de versão de prompts', description: 'Um sistema para rastrear cada alteração de um prompt de IA, permitir o rollback para qualquer versão anterior e registrar o autor e o motivo de cada modificação' },
        { '@type': 'Thing', name: 'Versionamento semântico para prompts', description: 'Aplicação do versionamento MAJOR.MINOR.PATCH a prompts de IA: MAJOR para alterações de formato de saída que quebram compatibilidade, MINOR para melhorias de qualidade, PATCH para correções de erros tipográficos/esclarecimentos' },
        { '@type': 'Thing', name: 'Rollback de prompt', description: 'O processo de reverter um prompt de IA para uma versão previamente aprovada usando git revert, feature flags ou substituições de variáveis de ambiente' },
      ],
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Métodos de rollback de prompts',
      inLanguage: 'pt-BR',
      numberOfItems: 3,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'git revert', description: 'Rollback padrão: cria um novo commit que desfaz a alteração problemática. Geralmente rápido, baixo risco, histórico de auditoria completo. Recomendado para rollbacks que não sejam de emergência.' },
        { '@type': 'ListItem', position: 2, name: 'Alternância de feature flag', description: 'Muda o flag para a versão anterior do prompt sem necessidade de implantação. Costuma executar em segundos, com pouco ou nenhum tempo de inatividade. Requer que os feature flags estejam implantados previamente.' },
        { '@type': 'ListItem', position: 3, name: 'Substituição de variável de ambiente', description: 'Substitui o conteúdo do prompt via variável de ambiente sem uma implantação de código. Rota de hotfix mais rápida; risco médio, pois as alterações ignoram o fluxo de trabalho de revisão normal.' },
      ],
    },
    sections: {
      tldrCallout: {
        callouts: [
          {
            type: 'tldr',
            label: 'TL;DR',
            text: 'Aplique o versionamento MAJOR.MINOR.PATCH e os fluxos de trabalho do Git a cada prompt. Cada alteração abre um PR, cada PR executa testes de regressão automatizados e cada merge é marcado com uma versão. O rollback é um `git revert` — executa em segundos, com o histórico de auditoria completo preservado.',
          },
        ],
      },
      tldr: {
        title: 'Pontos principais',
        isTldr: true,
        content: [
          '**Resumo:** O controle de versão de prompts aplica o versionamento semântico (MAJOR.MINOR.PATCH) e os fluxos de trabalho do Git a prompts de IA. Cada alteração cria um PR, cada PR executa testes de regressão automatizados e cada merge é marcado com uma versão. O rollback é um `git revert`. Sem controle de versão, uma queda de qualidade é difícil de detectar e difícil de desfazer.',
        ],
        items: [
          'Aplique MAJOR.MINOR.PATCH aos prompts: MAJOR para alterações de formato de saída que quebram compatibilidade, MINOR para melhorias de qualidade, PATCH para correções de erros tipográficos/redação',
          'Armazene os prompts em um diretório `/prompts/` no Git — trate-os como código, não como configuração',
          'Cada alteração de prompt abre um PR; os testes de regressão automatizados são executados em cada PR antes da revisão manual',
          'Um changelog de prompt requer 5 campos: versão, data, autor, tipo de alteração e delta de saída esperado',
          'Rollback usando `git revert` (padrão), feature flags (sem tempo de inatividade) ou substituição de variável de ambiente (hotfix)',
          'Atribua um proprietário de prompt por área funcional para evitar conflitos de merge e responsabilidades pouco claras',
          'Um golden test set de 10–20 entradas representativas é um ponto de partida comum para qualquer prompt de produção',
        ],
      },
      whyVersionControl: {
        id: 'why-version-control',
        title: 'Por que o controle de versão de prompts previne as regressões silenciosas',
        content: [
          '**Sem controle de versão, uma alteração de prompt que degrada a qualidade da saída não deixa rastro — sem log de erro, sem diff, sem caminho de rollback.** O modelo retorna respostas plausíveis, mas incorretas, em vez de lançar exceções. Quando a queda de qualidade é detectada (por reclamações de usuários, métricas de precisão ou erros de parsing posteriores), o prompt original pode ter sido perdido.',
          'Três modos de falha que o controle de versão previne: (1) Regressão silenciosa — uma alteração de redação muda sutilmente o comportamento do modelo, degradando a qualidade da saída em milhares de solicitações antes que alguém perceba. (2) Armadilha sem rollback — sem histórico, restaurar o prompt anterior exige reconstruí-lo da memória ou de logs de implantação antigos. (3) Conflito durante a colaboração — dois engenheiros editam o mesmo prompt de forma independente e um sobrescreve a alteração do outro sem registro do que foi perdido.',
        ],
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'O controle de versão de prompts é um sistema que rastreia cada alteração de um prompt de IA, permite o rollback para qualquer versão anterior e registra o autor e o motivo de cada modificação.',
          },
        ],
        callouts: [
          { type: 'Warning', label: 'Regressão silenciosa', text: 'Os prompts falham silenciosamente — retornam respostas plausíveis, mas incorretas, em vez de erros. Seus logs de erro não detectarão quedas de qualidade. Somente testes de regressão contra um golden test set farão isso.' },
        ],
      },
      semanticVersioning: {
        id: 'semantic-versioning',
        title: 'Como o versionamento semântico funciona para prompts de IA',
        content: [
          '**O versionamento MAJOR.MINOR.PATCH indica a cada chamador se uma alteração de prompt é segura de adotar sem re-testar seu código posterior.** MAJOR significa que o formato de saída mudou (os parsers posteriores quebrarão). MINOR significa que a qualidade melhorou, mas o formato é estável. PATCH significa que apenas a redação ou a clareza mudou sem impacto no comportamento.',
        ],
        columns: ['Tipo de alteração', 'Quando incrementar', 'Exemplo', 'Retrocompatível?'],
        rows: [
          { 'Tipo de alteração': 'MAJOR', 'Quando incrementar': 'O formato de saída muda — de JSON para markdown, novos campos obrigatórios, remoção de campos', 'Exemplo': 'vX.Y.Z → v(X+1).0.0', 'Retrocompatível?': 'Não — atualize todos os chamadores' },
          { 'Tipo de alteração': 'MINOR', 'Quando incrementar': 'Melhoria de qualidade, otimização de latência, melhor seguimento de instruções', 'Exemplo': 'vX.Y.Z → vX.(Y+1).0', 'Retrocompatível?': 'Sim — seguro de adotar' },
          { 'Tipo de alteração': 'PATCH', 'Quando incrementar': 'Correção de erro tipográfico, esclarecimento, redação menor que não altera o comportamento do modelo', 'Exemplo': 'vX.Y.Z → vX.Y.(Z+1)', 'Retrocompatível?': 'Sim — sem alteração de comportamento esperada' },
        ],
        callouts: [
          { type: 'Key Point', label: 'Gatilho MAJOR', text: 'Incremente MAJOR toda vez que o código posterior que analisa a saída do seu prompt quebraria. Se a saída muda de um array JSON para uma lista markdown, isso é um incremento MAJOR, mesmo que o conteúdo seja idêntico.' },
          { type: 'Pro Tip', label: 'Tag no Git', text: 'Marque cada versão após o merge: `git tag vX.Y.Z -m "Raciocínio de extração de datas melhorado"`. Isso cria uma referência permanente para rollback.' },
        ],
      },
      gitWorkflow: {
        id: 'git-workflow',
        title: 'Como configurar um fluxo de trabalho do Git para alterações de prompts',
        content: [
          '**O fluxo de trabalho padrão é: criar branch → editar prompt → executar testes de regressão → abrir PR → fazer merge e marcar.** Cada etapa reflete uma alteração de código de software — porque um prompt é código.',
        ],
        numberedItems: [
          'Crie um feature branch: `git checkout -b feature/add-json-output`. Use prefixos `feature/` (nova capacidade), `fix/` (correção de regressão) ou `experiment/` (teste A/B).',
          'Edite o arquivo de prompt em `/prompts/[nome].txt`. Atualize o comentário de versão no início: `# version: X.Y.Z | changed: JSON output format | author: joao`.',
          'Execute o conjunto de regressão automatizado contra seu golden test set (mínimo 10 casos). Os testes devem cobrir: validação de formato, comparação de saída contra respostas golden, flag de alucinação e latência. Todos os testes devem passar antes de abrir um PR.',
          'Abra um PR com uma descrição que cubra: o que mudou, por quê, qual incremento de versão (MAJOR/MINOR/PATCH) e o delta de saída esperado. O revisor verifica: clareza, risco de alucinação, formato de saída e segurança.',
          'Após aprovação, faça merge para main e marque a versão: `git tag vX.Y.Z -m "JSON output format — MAJOR"` e depois `git push origin vX.Y.Z`.',
        ],
        codeBlock: `# .github/workflows/prompt-regression.yml
name: Prompt Regression Tests
on:
  pull_request:
    paths:
      - 'prompts/**'

jobs:
  test:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v7
      - name: Run prompt regression tests
        run: npm run test:prompts
        env:
          OPENAI_API_KEY: \${{ secrets.OPENAI_API_KEY }}`,
        codeLanguage: 'yaml',
        callouts: [
          { type: 'Pro Tip', label: 'Estrutura de diretórios', text: 'Armazene os prompts em `/prompts/` e os fixtures de teste em `/prompts/tests/`. Isso os torna revisáveis como artefatos independentes, separados do código da aplicação, enquanto permanecem no mesmo repositório.' },
        ],
      },
      changelog: {
        id: 'changelog',
        itemHeadings: true,
        title: 'O que cada entrada do changelog de um prompt deve incluir',
        content: [
          '**Uma entrada do changelog de um prompt requer 5 campos: versão, data, autor, tipo de alteração e delta de saída esperado.** O delta de saída é o campo mais importante: descreve como a resposta do modelo diferirá após a alteração, para que os chamadores posteriores saibam o que atualizar.',
        ],
        columns: ['Campo', 'Obrigatório', 'Exemplo'],
        rows: [
          { 'Campo': 'version', 'Obrigatório': 'Sim', 'Exemplo': '`vX.Y.Z`' },
          { 'Campo': 'date', 'Obrigatório': 'Sim', 'Exemplo': '`YYYY-MM-DD`' },
          { 'Campo': 'author', 'Obrigatório': 'Sim', 'Exemplo': '`joao.silva@empresa.com.br`' },
          { 'Campo': 'change type', 'Obrigatório': 'Sim', 'Exemplo': '`MINOR — raciocínio de extração de datas melhorado`' },
          { 'Campo': 'expected output delta', 'Obrigatório': 'Sim', 'Exemplo': '`Os campos de data agora usam consistentemente ISO 8601 (YYYY-MM-DD). Anterior: MM/DD/YYYY em ~30% dos casos limite.`' },
        ],
        codeBlock: `## [vX.Y.Z] — YYYY-MM-DD

**Author:** joao.silva@empresa.com.br
**Change type:** MINOR — improved date extraction reasoning
**Expected output delta:** Date fields now consistently use ISO 8601 format (YYYY-MM-DD).
  Previous behavior: returned MM/DD/YYYY in ~30% of edge cases.
  Backwards-compatible — parsers accepting ISO 8601 require no update.

**Test results:** 18/18 golden test cases passed (previously 15/18).`,
        codeLanguage: 'markdown',
        callouts: [
          { type: 'Best Practice', label: 'Escreva o changelog primeiro', text: 'Escreva a entrada do changelog antes de escrever a alteração do prompt — isso o obriga a esclarecer a intenção. Se você não consegue descrever o delta de saída esperado, ainda não entende o que está mudando.' },
        ],
      },
      rollback: {
        id: 'rollback',
        title: 'Quando e como reverter um prompt para uma versão anterior',
        content: [
          '**`git revert` é o caminho padrão de rollback — cria um novo commit que desfaz a alteração problemática sem apagar o histórico.** Conheça os gatilhos de rollback e adapte o método à urgência.',
          'Gatilhos de rollback: (1) Queda de qualidade em produção detectada via métricas de precisão ou relatórios de usuários. (2) Problema de segurança encontrado no prompt implantado. (3) Atualização de versão do modelo quebra a compatibilidade com o prompt existente. (4) Lógica de negócio alterada tornando incorreto o formato de saída anterior.',
        ],
        columns: ['Método de rollback', 'Velocidade', 'Risco', 'Quando usar'],
        rows: [
          { 'Método de rollback': '`git revert <commit>`', 'Velocidade': 'Segundos para criar, minutos para implantar', 'Risco': 'Baixo — cria um commit de reversão documentado', 'Quando usar': 'Rollback padrão sem emergência; preserva o histórico de auditoria completo' },
          { 'Método de rollback': 'Alternância de feature flag', 'Velocidade': 'Segundos — sem necessidade de implantação', 'Risco': 'Baixo — sem tempo de inatividade se os flags estiverem pré-implantados', 'Quando usar': 'Quando a seleção do prompt já está atrás de um flag e o sistema de flags está ativo' },
          { 'Método de rollback': 'Substituição de variável de ambiente', 'Velocidade': 'Segundos — sem implantação de código', 'Risco': 'Médio — ignora o fluxo de trabalho de revisão normal', 'Quando usar': 'Apenas para hotfix de emergência; faça acompanhamento imediato com um PR de `git revert` adequado' },
        ],
        callouts: [
          { type: 'Warning', label: 'Teste antes do rollback', text: 'Execute os testes de regressão antes de fazer rollback — você pode reintroduzir um bug previamente corrigido. O bug que a versão revertida havia corrigido pode ser pior do que a regressão da qual você está escapando.' },
        ],
      },
      registryLabels: {
        id: 'registry-labels',
        title: 'Quando o Git basta e quando um registro de prompts ajuda',
        content: [
          '**O Git cobre histórico, revisão e rollback para prompts guardados como arquivos; um registro de prompts acrescenta versões nomeadas, rótulos por ambiente e consulta em tempo de execução.** Na documentação lida em 23 de dezembro de 2026, o padrão é semelhante entre as três ferramentas: um rótulo, tag ou alias móvel como `production` aponta para uma única versão, e a documentação do MLflow afirma que suas versões são imutáveis. O rollback passa a ser mover o rótulo de volta, sem reimplantar a aplicação.',
          'Segundo a documentação de cada fornecedor (lida em 23 de dezembro de 2026), o Langfuse permite atribuir rótulos às versões de prompt, o LangSmith permite atribuir tags de commit e mantém um histórico de rollback para os ambientes Staging e Production, e o MLflow Prompt Registry faz aliases apontarem para versões imutáveis. A PromptQuorum não testou esses produtos; recursos, planos e limites podem diferir da documentação, então confira as páginas dos fornecedores na seção Fontes.',
          'Versione mais do que o texto. Uma versão de prompt só é reproduzível junto com o identificador do modelo, os parâmetros de amostragem, as definições de ferramentas e as variáveis de template com os quais foi executada, porque a mudança em qualquer um deles pode alterar o comportamento mesmo com o texto do prompt igual. Registre a versão do prompt em cada requisição, para rastrear um erro de produção até a versão que o atendeu.',
        ],
        items: [
          'O Git sozinho costuma bastar quando uma equipe é dona dos prompts, os prompts são entregues junto com a aplicação e um rollback por meio de um deploy normal é aceitável.',
          'Um registro ou um sistema de rótulos ajuda quando os prompts mudam mais rápido que as versões da aplicação, pessoas não técnicas editam prompts ou a produção precisa voltar a uma versão anterior sem deploy.',
          'Separe salvar de publicar: salve uma versão para revisão e testes e publique-a movendo o rótulo depois que os testes passarem.',
          'Nos testes, fixe uma versão exata em vez de um alias móvel; a documentação do MLflow (lida em 23 de dezembro de 2026) descreve um alias reservado que aponta para a versão mais recente e se move a cada nova versão.',
          'Antes de publicar, defina qual gatilho causa o rollback e para qual versão você voltaria, por exemplo uma falha no golden set ou mais erros de formato.',
        ],
        callouts: [
          { type: 'Key Point', label: 'Registre a versão', text: 'Sem a versão do prompt no log de cada requisição, um registro mostra quais versões existiram, mas não qual delas produziu uma resposta específica.' },
        ],
      },

      teamCollaboration: {
        id: 'team-collaboration',
        title: 'Como as equipes colaboram em alterações de prompts sem conflitos',
        content: [
          '**A propriedade previne os conflitos de merge: atribua um proprietário de prompt por área funcional, e todas as alterações nesse prompt requerem a revisão desse proprietário.** Sem propriedade clara, dois engenheiros editam o mesmo prompt em paralelo e o merge posterior sobrescreve silenciosamente a alteração anterior.',
          'Dois padrões de repositório funcionam para equipes: (1) Monorepo com diretório `/prompts/` — melhor quando os prompts estão intimamente acoplados a um único serviço e as alterações de prompt precisam ser implantadas junto com o app. (2) Repositório ou pacote de prompts dedicado — melhor quando os prompts são compartilhados entre múltiplos serviços ou quando engenheiros de prompts precisam de ciclos de revisão independentes, sem acesso ao repositório do app.',
        ],
        callouts: [
          { type: 'Best Practice', label: 'Modelo de propriedade', text: 'Atribua um proprietário de prompt por área funcional. Cada alteração nesse prompt passa pela revisão desse proprietário — sem exceções.' },
        ],
      },
      automatedTesting: {
        id: 'automated-testing',
        title: 'O que os testes automatizados detectam antes que uma alteração de prompt seja implantada',
        content: [
          '**Os testes de regressão detectam quebras de formato; o LLM-as-judge detecta quedas de qualidade.** Quatro tipos de teste cobrem os principais modos de falha antes que uma alteração de prompt chegue à produção.',
          'Os quatro tipos de teste: (1) Validação de formato — verifica se a saída corresponde ao schema esperado (estrutura JSON, campos obrigatórios, tipos de dados). Executa em milissegundos e detecta as alterações problemáticas mais comuns. (2) Comparação de golden set — compara a saída com respostas corretas verificadas manualmente em 10–20 entradas representativas. Métricas de LLM-as-judge ou de similaridade de strings pontuam a comparação. (3) Flag de alucinação — detecta afirmações factuais na saída não baseadas no contexto fornecido. Sinalize qualquer resposta que afirme fatos ausentes na entrada. (4) Verificação de latência — verifica se o tempo de resposta mediano permanece dentro de um intervalo aceitável (por exemplo, p95 ≤ 3s). Detecta prompts que causam computação excessiva do modelo.',
        ],
        callouts: [
          { type: 'Key Point', label: 'Conjunto de testes inicial', text: 'Um golden test set de 10–20 entradas representativas é um ponto de partida prático para qualquer prompt de produção (regra prática da PromptQuorum, não uma norma). Cubra: caminho feliz, casos limite (entrada vazia/muito longa), entradas adversariais e modos de falha conhecidos.' },
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'Erros comuns no controle de versão de prompts',
        mistakes: [
          { mistake: 'Sem esquema de versionamento desde o primeiro dia', problem: 'Alterações problemáticas silenciosas são implantadas quando a equipe cresce e múltiplos engenheiros editam prompts sem uma convenção de versionamento compartilhada', fix: 'Adote MAJOR.MINOR.PATCH desde o primeiro prompt em produção — mesmo que hoje só um engenheiro escreva prompts, a próxima pessoa contratada herda o sistema' },
          { mistake: 'Armazenar os prompts dentro do código da aplicação em vez de um diretório `/prompts/`', problem: 'Os prompts enterrados no código da aplicação não podem ser revisados, testados nem versionados de forma independente — eles mudam a cada deploy da aplicação', fix: 'Mova todos os prompts para `/prompts/` com os fixtures de teste em `/prompts/tests/`. Isso os torna revisáveis como artefatos independentes, sem mexer no código da aplicação' },
          { mistake: 'Sem requisito de changelog por PR', problem: 'Quando uma regressão aparece semanas depois, não há registro do que mudou, quando nem por quê — o que força uma arqueologia demorada no git log', fix: 'Torne obrigatória uma entrada em CHANGELOG.md como requisito do PR por meio de uma verificação de CI — o PR falha se não existir entrada de changelog para o arquivo de prompt alterado' },
          { mistake: 'Testar apenas o caminho feliz', problem: 'Os casos limite que funcionam na versão anterior falham silenciosamente após uma alteração de prompt — detectados apenas por reclamações de usuários ou por erros de parsing posteriores em produção', fix: 'Exija um mínimo de 10 casos de teste golden incluindo pelo menos 2 casos limite e 1 entrada adversarial — nenhum PR é mesclado sem a suíte de testes completa passar' },
          { mistake: 'Fazer rollback sem executar testes de regressão', problem: 'A versão revertida reintroduz um bug que a alteração agora revertida havia corrigido, criando uma segunda regressão sobre a primeira', fix: 'Execute o conjunto de regressão completo antes de fazer merge de um PR de reversão — trate commits de rollback como alterações de produção que exigem o mesmo gate de testes das alterações novas' },
        ],
      },
      regionalConsiderations: {
        id: 'regional-considerations',
        title: 'Requisitos de conformidade e auditoria para alterações de prompts',
        content: [
          'A LGPD (Lei Geral de Proteção de Dados) e as orientações da ANPD tratam de transparência e responsabilização no tratamento de dados pessoais, inclusive em decisões automatizadas que afetam indivíduos (art. 20). Um histórico de versões de prompts com autor, data, tipo de alteração e registros de aprovação pode ajudar a demonstrar rastreabilidade, mas não garante conformidade por si só.',
          'Normas como o EU AI Act preveem obrigações de documentação e registro para sistemas de IA de alto risco, e seus prazos e detalhes já foram ajustados antes; consulte o calendário oficial da UE se você atende o mercado europeu. Equipes de saúde e finanças costumam ter expectativas setoriais de retenção e proteção contra adulteração dos registros; os prazos variam conforme a norma e a jurisdição, então confirme com seu jurídico ou compliance. Esta seção é informação geral, não aconselhamento jurídico.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'O que é controle de versão de prompts?', a: 'O controle de versão de prompts é um sistema que rastreia cada alteração de um prompt de IA, permite o rollback para qualquer versão anterior e registra o autor e o motivo de cada modificação. Aplica o versionamento semântico (MAJOR.MINOR.PATCH) aos prompts: MAJOR para alterações de formato de saída que quebram compatibilidade, MINOR para melhorias de qualidade, PATCH para correções de erros tipográficos/redação. Os prompts são armazenados no Git como arquivos de texto, as alterações passam por revisão de PR e os lançamentos são marcados com tags.' },
          { q: 'Preciso de um repositório Git separado para prompts ou posso usar meu repositório de aplicação existente?', a: 'Para equipes de menos de 5 engenheiros ou menos de 20 prompts: use um diretório /prompts/ no seu repositório de aplicação existente. Para equipes maiores ou quando os prompts são compartilhados entre múltiplos serviços: um repositório de prompts dedicado oferece propriedade mais clara, versionamento independente e controle de acesso. Use o repositório da aplicação se os prompts estiverem fortemente acoplados à lógica do app; use um repositório separado se os prompts atendem a vários serviços ou equipes.' },
          { q: 'Em que o versionamento de prompts difere do versionamento de modelos?', a: 'O versionamento de prompts rastreia as alterações nas instruções de texto que você envia a um modelo. O versionamento de modelos rastreia qual modelo de IA e qual versão sua aplicação chama. Ambos requerem controle de versão separado. Quando você muda o modelo de destino, trate-o como um incremento MAJOR da versão do prompt mesmo que o texto do prompt seja idêntico — modelos diferentes respondem de forma diferente ao mesmo prompt.' },
          { q: 'Qual é o tamanho mínimo recomendado de um conjunto de testes para um prompt de produção?', a: 'Um golden test set de 10–20 casos é um ponto de partida comum; a PromptQuorum usa isso como regra prática, e nenhuma norma fixa um número. Cubra: caminho feliz, casos limite (entrada vazia, entrada muito longa), entradas adversariais (tentativas de sobrescrever instruções) e modos de falha conhecidos. Conjuntos muito pequenos deixam passar casos limite, e conjuntos muito grandes custam caro para manter; amplie o conjunto quando uma falha real mostrar uma lacuna.' },
          { q: 'Como gerencio o versionamento quando o mesmo prompt é usado em diferentes modelos?', a: 'Mantenha um histórico de versões separado por combinação prompt+modelo. Use um cabeçalho de metadados no arquivo de prompt: `# version: X.Y.Z | model: model-a`. Ao implantar em um novo modelo, crie um novo arquivo variante em vez de sobrescrever o existente. Execute o golden test set completo em cada variante de modelo antes de promover.' },
          { q: 'Cada alteração de redação deve incrementar a versão?', a: 'Sim — cada alteração incrementa a versão em algum nível. Correções de erros tipográficos: PATCH. Melhorias de qualidade sem alterações de formato: MINOR. Alterações de formato/estrutura que quebram os parsers posteriores: MAJOR. Não pule o incremento de versão — mesmo pequenas alterações de redação podem afetar o comportamento do modelo de forma inesperada, e uma alteração sem versão é difícil de reverter.' },
          { q: 'Quais ferramentas suportam o controle de versão de prompts de forma nativa?', a: 'Além do Git sozinho, a documentação (lida em 23 de dezembro de 2026) descreve versionamento nativo de prompts no Langfuse, no LangSmith e no MLflow Prompt Registry (veja a pergunta acima e a seção Fontes). A PromptQuorum não os testou. A [PromptQuorum](/pt/how-it-works) pode enviar o mesmo prompt versionado a vários modelos ao mesmo tempo, para você comparar as saídas antes da implantação. Para configurações mais simples, o Git com um diretório /prompts/ cobre diff, histórico e rollback.' },
          { q: 'Como faço rollback de um prompt se não uso Git?', a: 'Se você usa uma ferramenta de gerenciamento de prompts como Langfuse, LangSmith ou MLflow Prompt Registry, a documentação (lida em 23 de dezembro de 2026) descreve devolver um rótulo, ambiente ou alias à versão anterior; a PromptQuorum não testou essas ferramentas. Se você guarda os prompts em variáveis de ambiente, faça um backup antes de cada alteração e restaure pelo seu pipeline de deploy. Daqui em diante, adicione pelo menos um arquivo CHANGELOG.md — mesmo sem Git, ele dá uma referência de rollback.' },
          { q: 'Quais ferramentas suportam rollback e histórico de versões de prompts?', a: 'O Git sozinho oferece os dois para prompts guardados como arquivos: `git log` mostra o histórico e `git revert` desfaz uma alteração. Entre as ferramentas dedicadas, a documentação (lida em 23 de dezembro de 2026) descreve o Langfuse (versões e rótulos como `production`, e o rollback move o rótulo), o LangSmith (tags de commit e ambientes Staging e Production com histórico de rollback) e o MLflow Prompt Registry (versões imutáveis e aliases). A PromptQuorum não testou esses produtos; consulte a documentação atual e os limites de plano de cada fornecedor.' },
          { q: 'Como rastrear um erro de produção até uma versão de prompt?', a: 'Anexe o identificador da versão do prompt, o identificador do modelo e os principais parâmetros a cada requisição, como metadados nos seus logs ou traces. Quando um erro aparecer, filtre por essa versão para ver se ele começou em um release específico. Sem esse registro, o histórico de versões mostra o que existia, mas não o que atendeu uma requisição concreta. Verifique suas regras de privacidade antes de registrar entradas e saídas, pois elas podem conter dados pessoais.' },
          { q: 'Como versiono e faço rollback de prompts entre ambientes?', a: 'Trate cada alteração como uma versão própria e inalterável e use rótulos ou tags como `staging` e `production` para indicar qual versão cada ambiente executa. Promova uma versão movendo o rótulo depois que os testes passarem; o rollback devolve o rótulo à versão anterior. Só com Git, use tags e `git revert` e reimplante. Nos testes, fixe uma versão exata para que o teste não mude quando uma nova versão for registrada.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Fluxo de revisão de prompts para equipes](/pt/prompt-engineering/prompt-review-workflow-for-teams) — Lista de verificação de 7 pontos e gates CI/CD para revisar alterações de prompts antes da implantação',
          '[Verificações de qualidade de build para saídas LLM](/pt/prompt-engineering/build-quality-checks) — Verificações de qualidade automatizadas que são executadas como parte do gate de PR de prompts',
          '[Como testar prompts em múltiplos modelos](/pt/prompt-engineering/how-to-test-prompts-across-models) — Testes de regressão multi-modelo para validar a consistência do prompt antes da implantação',
          '[Alucinações de IA: como detê-las](/pt/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — Técnicas de detecção de alucinações para a etapa de testes automatizados no fluxo de trabalho de controle de versão',
          '[Framework RTF para prompts](/pt/prompt-engineering/rtf-framework) — Formato de prompt estruturado que simplifica o versionamento ao tornar o formato de saída explícito',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Semantic Versioning Specification ([semver.org](https://semver.org))](https://semver.org/) — Especificação canônica MAJOR.MINOR.PATCH, diretamente aplicável ao versionamento de prompts',
          '[Git Documentation: git revert](https://git-scm.com/docs/git-revert) — Referência oficial para o mecanismo de rollback principal',
          '[Documentação do Langfuse: Prompt Version Control](https://langfuse.com/docs/prompt-management/features/prompt-version-control) — Documentação do fornecedor sobre versões e rótulos de prompts, lida em 23 de dezembro de 2026',
          '[Documentação do LangSmith: Manage prompts](https://docs.langchain.com/langsmith/manage-prompts) — Documentação do fornecedor sobre tags de commit, ambientes e histórico de rollback, lida em 23 de dezembro de 2026',
          '[Documentação do MLflow: Prompt Registry](https://mlflow.org/docs/latest/genai/prompt-registry/) — Documentação do fornecedor sobre versões imutáveis de prompts e aliases, lida em 23 de dezembro de 2026',
        ],
      },
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    theme: 'Team Operations & Governance',
    designSkin: 'hub',
    heroImage: '/images/prompt-version-control-overview-hero-fr.webp',
    title: 'Gestion de versions des prompts : Suivi, Rollback & Workflows d\'équipe',
    intro: 'Les prompts non versionnés échouent silencieusement — sans historique des changements, il n\'existe pas de chemin de rollback quand une mise à jour dégrade la qualité des sorties ou brise les parseurs en aval. Le versioning sémantique (MAJOR.MINOR.PATCH), les workflows git, les tests de régression automatisés et les changelogs structurés appliquent aux prompts la même discipline que les équipes logicielles utilisent déjà pour le code.',
    publishDate: '2026-04-30',
    dateModified: '2026-12-23',
    educationalLevel: 'Advanced',
    audience: 'Développeurs qui gèrent des prompts LLM en production, ingénieurs prompt, responsables d\'équipes techniques',
    primaryTerm: 'Gestion de versions des prompts',
    readTime: '10 min de lecture',
    seoTitle: 'Gestion des versions de prompts IA : Git & rollback',
    metaDescription: 'Prompts non versionnés : aucun rollback possible sans historique. Appliquez MAJOR.MINOR.PATCH et des workflows git à chaque modification de prompt.',
    leadAnswerBlock: '**La gestion de versions des prompts trace chaque modification d\'un prompt IA via le versioning sémantique (MAJOR.MINOR.PATCH) et des workflows git. Elle permet un rollback rapide, la collaboration d\'équipe et la détection de régressions — la même discipline que pour le code, appliquée aux prompts.**',
    quickFacts: [
      'Versioning sémantique pour les prompts : MAJOR pour les changements de format de sortie, MINOR pour les améliorations de qualité, PATCH pour les corrections de fautes/clarifications',
      'Un `git revert` sur un prompt tient en une seule commande ; sans historique de versions, il faut reconstituer l\'ancien texte à la main',
      'Un changelog de prompt exige 5 champs : version, date, auteur, type de changement (MAJOR/MINOR/PATCH) et delta de sortie attendu',
      'Lancer des tests de régression automatisés sur ≥10 cas de tests de référence pour chaque PR avant toute révision manuelle',
      'Trois schémas de branches pour les prompts : feature/ (nouvelle fonctionnalité), fix/ (régression), experiment/ (test A/B)',
    ],
    toc: [
      { label: 'Pourquoi versionner', anchor: 'why-version-control' },
      { label: 'Versioning sémantique pour les prompts', anchor: 'semantic-versioning' },
      { label: 'Mise en place du workflow git', anchor: 'git-workflow' },
      { label: 'Exigences du changelog', anchor: 'changelog' },
      { label: 'Stratégies de rollback', anchor: 'rollback' },
      { label: 'Git ou registre de prompts', anchor: 'registry-labels' },
      { label: 'Collaboration d\'équipe', anchor: 'team-collaboration' },
      { label: 'Tests automatisés', anchor: 'automated-testing' },
      { label: 'Erreurs courantes', anchor: 'mistakes' },
      { label: 'Conformité & Audit', anchor: 'regional-considerations' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Lectures complémentaires', anchor: 'related-reading' },
      { label: 'Sources', anchor: 'sources' },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Gestion de versions des prompts : Suivi, Rollback & Workflows d\'équipe',
      description: 'Prompts non versionnés : aucun rollback possible sans historique. Appliquez MAJOR.MINOR.PATCH et des workflows git à chaque modification de prompt.',
      datePublished: '2026-04-30',
      dateModified: '2026-12-23',
      inLanguage: 'fr',
      proficiencyLevel: 'Advanced',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      url: 'https://www.promptquorum.com/fr/prompt-engineering/prompt-version-control-workflows',
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      image: buildOgImageObject(OG_SLUG, 'fr'),
      keywords: ['gestion de versions des prompts', 'versioning de prompts', 'workflow git pour prompts', 'gestion des changements de prompts', 'versionner les prompts IA'],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'git' },
        { '@type': 'SoftwareApplication', name: 'Langfuse' },
        { '@type': 'SoftwareApplication', name: 'LangSmith' },
        { '@type': 'SoftwareApplication', name: 'MLflow' },
        { '@type': 'SoftwareApplication', name: 'GitHub Actions' },
      ],
      about: [
        { '@type': 'Thing', name: 'Gestion de versions des prompts', description: 'Un système permettant de tracer chaque modification d\'un prompt IA, d\'effectuer un rollback vers toute version précédente et d\'enregistrer l\'auteur et la raison de chaque modification' },
        { '@type': 'Thing', name: 'Versioning sémantique pour les prompts', description: 'Application du versioning MAJOR.MINOR.PATCH aux prompts IA : MAJOR pour les changements de format de sortie, MINOR pour les améliorations de qualité, PATCH pour les corrections de fautes/clarifications' },
        { '@type': 'Thing', name: 'Rollback de prompt', description: 'Le processus de restauration d\'un prompt IA vers une version précédemment approuvée via git revert, feature flags ou surcharge de variable d\'environnement' },
      ],
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Méthodes de rollback de prompt',
      inLanguage: 'fr',
      numberOfItems: 3,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'git revert', description: 'Rollback standard : crée un nouveau commit qui annule le changement problématique. En général rapide, faible risque, historique d\'audit complet. Recommandé pour les rollbacks hors urgence.' },
        { '@type': 'ListItem', position: 2, name: 'Basculement de feature flag', description: 'Bascule le flag vers la version précédente du prompt sans redéploiement. S\'exécute généralement en quelques secondes, avec peu ou pas d\'interruption. Nécessite que les feature flags soient déjà déployés.' },
        { '@type': 'ListItem', position: 3, name: 'Surcharge de variable d\'environnement', description: 'Écrase le contenu du prompt via une variable d\'environnement sans redéploiement de code. Chemin de hotfix le plus rapide ; risque moyen car les changements contournent le workflow de révision habituel.' },
      ],
    },
    sections: {
      tldrCallout: {
        callouts: [
          {
            type: 'tldr',
            label: 'TL;DR',
            text: 'Appliquez le versioning MAJOR.MINOR.PATCH et les workflows git à chaque prompt. Chaque modification ouvre une PR, chaque PR exécute des tests de régression automatisés, et chaque fusion est taguée. Le rollback est un `git revert` — exécuté en quelques secondes, historique d\'audit complet préservé.',
          },
        ],
      },

      tldr: {
        title: 'Points clés',
        isTldr: true,
        content: [
          '**Résumé :** La gestion de versions des prompts applique le versioning sémantique (MAJOR.MINOR.PATCH) et les workflows git aux prompts IA. Chaque modification crée une PR, chaque PR exécute des tests de régression automatisés, et chaque fusion est taguée avec une version. Le rollback s\'effectue via `git revert`. Sans contrôle de version, une baisse de qualité est difficile à détecter et difficile à annuler.',
        ],
        items: [
          'Appliquer MAJOR.MINOR.PATCH aux prompts : MAJOR pour les changements de format de sortie, MINOR pour les améliorations de qualité, PATCH pour les corrections de fautes',
          'Stocker les prompts dans un répertoire `/prompts/` sous git — les traiter comme du code, pas comme de la configuration',
          'Chaque modification de prompt ouvre une PR ; des tests de régression automatisés s\'exécutent sur chaque PR avant la révision manuelle',
          'Un changelog de prompt exige 5 champs : version, date, auteur, type de changement et delta de sortie attendu',
          'Rollback via `git revert` (standard), feature flags (zéro temps d\'arrêt) ou surcharge de variable d\'environnement (hotfix)',
          'Désigner un propriétaire de prompt par domaine fonctionnel pour éviter les conflits de fusion et les responsabilités floues',
          'Un jeu de tests de référence de 10 à 20 entrées représentatives est un point de départ courant pour tout prompt en production',
        ],
      },

      whyVersionControl: {
        id: 'why-version-control',
        title: 'Pourquoi la gestion de versions des prompts prévient les régressions silencieuses',
        content: [
          '**Sans contrôle de version, une modification de prompt qui dégrade la qualité des sorties ne laisse aucune trace — pas de log d\'erreur, pas de diff, pas de chemin de rollback.** Le modèle retourne des réponses plausibles mais erronées au lieu de lever des exceptions. Quand la baisse de qualité est détectée (via des réclamations utilisateurs, des métriques de précision ou des erreurs de parsing en aval), le prompt original peut avoir disparu.',
          'Trois modes de défaillance que le contrôle de version prévient : (1) Régression silencieuse — un changement de formulation modifie subtilement le comportement du modèle, dégradant la qualité des sorties sur des milliers de requêtes avant que quiconque le remarque. (2) Impossibilité de rollback — sans historique, restaurer le prompt précédent nécessite de le reconstruire de mémoire ou à partir d\'anciens logs de déploiement. (3) Conflits lors de la collaboration — deux développeurs modifient le même prompt en parallèle, et la fusion tardive écrase le changement antérieur sans aucune trace.',
        ],
        snippets: [
          { type: 'in-one-sentence', text: 'La gestion de versions des prompts est un système qui trace chaque modification d\'un prompt IA, permet de revenir à toute version précédente et enregistre l\'auteur et la raison de chaque changement.' },
        ],
        callouts: [
          { type: 'Warning', label: 'Régression silencieuse', text: 'Les prompts échouent silencieusement — ils retournent des réponses plausibles mais erronées au lieu d\'erreurs. Vos logs d\'erreur ne captureront pas les baisses de qualité. Seuls des tests de régression sur un jeu de référence les détecteront.' },
        ],
      },

      semanticVersioning: {
        id: 'semantic-versioning',
        title: 'Comment le versioning sémantique fonctionne pour les prompts IA',
        content: [
          '**Le versioning MAJOR.MINOR.PATCH indique à chaque appelant si un changement de prompt peut être adopté sans retester le code en aval.** MAJOR signifie que le format de sortie a changé (les parseurs en aval se briseront). MINOR signifie que la qualité s\'est améliorée mais le format reste stable. PATCH signifie que seule la formulation ou la clarté a changé, sans impact comportemental.',
        ],
        columns: ['Type de changement', 'Quand incrémenter', 'Exemple', 'Rétrocompatible ?'],
        rows: [
          { 'Type de changement': 'MAJOR', 'Quand incrémenter': 'Le format de sortie change — JSON vers markdown, nouveaux champs obligatoires, suppression de champs', 'Exemple': 'vX.Y.Z → v(X+1).0.0', 'Rétrocompatible ?': 'Non — mettre à jour tous les appelants' },
          { 'Type de changement': 'MINOR', 'Quand incrémenter': 'Amélioration de qualité, optimisation de latence, meilleure conformité aux instructions', 'Exemple': 'vX.Y.Z → vX.(Y+1).0', 'Rétrocompatible ?': 'Oui — adoption sans risque' },
          { 'Type de changement': 'PATCH', 'Quand incrémenter': 'Correction de faute, clarification, légère reformulation sans impact comportemental', 'Exemple': 'vX.Y.Z → vX.Y.(Z+1)', 'Rétrocompatible ?': 'Oui — aucun changement de comportement attendu' },
        ],
        callouts: [
          { type: 'Key Point', label: 'Déclencheur MAJOR', text: 'Incrémentez MAJOR chaque fois que le code en aval qui analyse la sortie de votre prompt se briserait. Si la sortie passe d\'un tableau JSON à une liste markdown, c\'est un bump MAJOR même si le contenu est identique.' },
          { type: 'Pro Tip', label: 'Tagger dans git', text: 'Taguez chaque version après la fusion : `git tag vX.Y.Z -m "Amélioration de l\'extraction de dates"`. Cela crée une référence permanente pour le rollback.' },
        ],
      },

      gitWorkflow: {
        id: 'git-workflow',
        title: 'Comment mettre en place un workflow git pour les modifications de prompts',
        content: [
          '**Le workflow standard est : créer une branche → modifier le prompt → exécuter les tests de régression → ouvrir une PR → fusionner et taguer.** Chaque étape reflète un changement de code logiciel — car un prompt est du code.',
        ],
        numberedItems: [
          'Créer une branche feature : `git checkout -b feature/add-json-output`. Utiliser les préfixes `feature/` (nouvelle fonctionnalité), `fix/` (correction de régression) ou `experiment/` (test A/B).',
          'Modifier le fichier prompt dans `/prompts/[name].txt`. Mettre à jour le commentaire de version en début de fichier : `# version: X.Y.Z | changed: JSON output format | author: jane`.',
          'Lancer la suite de tests de régression sur le jeu de référence (minimum 10 cas). Les tests doivent couvrir : validation de format, comparaison de sorties avec les réponses de référence, détection d\'hallucinations et latence. Tous les tests doivent passer avant d\'ouvrir une PR.',
          'Ouvrir une PR avec une description indiquant : ce qui a changé, pourquoi, quel bump de version (MAJOR/MINOR/PATCH) et le delta de sortie attendu. Le relecteur vérifie : clarté, risque d\'hallucinations, format de sortie et sécurité.',
          'Après approbation, fusionner vers main et taguer la version : `git tag vX.Y.Z -m "JSON output format — MAJOR"` puis `git push origin vX.Y.Z`.',
        ],
        codeBlock: `# .github/workflows/prompt-regression.yml
name: Prompt Regression Tests
on:
  pull_request:
    paths:
      - 'prompts/**'

jobs:
  test:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v7
      - name: Run prompt regression tests
        run: npm run test:prompts
        env:
          OPENAI_API_KEY: \${{ secrets.OPENAI_API_KEY }}`,
        codeLanguage: 'yaml',
        callouts: [
          { type: 'Pro Tip', label: 'Structure des répertoires', text: 'Stocker les prompts dans `/prompts/` et les fixtures de tests dans `/prompts/tests/`. Cela rend les fichiers de prompts révisables de manière autonome, séparés du code applicatif, tout en restant dans le même dépôt.' },
        ],
      },

      changelog: {
        id: 'changelog',
        itemHeadings: true,
        title: 'Ce que doit contenir chaque entrée de changelog de prompt',
        content: [
          '**Une entrée de changelog de prompt exige 5 champs : version, date, auteur, type de changement et delta de sortie attendu.** Le delta de sortie est le champ le plus important : il décrit comment la réponse du modèle différera après le changement, afin que les appelants en aval sachent ce qu\'ils doivent mettre à jour.',
        ],
        columns: ['Champ', 'Obligatoire', 'Exemple'],
        rows: [
          { 'Champ': 'version', 'Obligatoire': 'Oui', 'Exemple': '`vX.Y.Z`' },
          { 'Champ': 'date', 'Obligatoire': 'Oui', 'Exemple': '`YYYY-MM-DD`' },
          { 'Champ': 'author', 'Obligatoire': 'Oui', 'Exemple': '`jane.smith@company.com`' },
          { 'Champ': 'change type', 'Obligatoire': 'Oui', 'Exemple': '`MINOR — amélioration de l\'extraction de dates`' },
          { 'Champ': 'expected output delta', 'Obligatoire': 'Oui', 'Exemple': '`Les champs de date utilisent désormais systématiquement l\'ISO 8601 (YYYY-MM-DD). Précédemment : MM/DD/YYYY dans ~30 % des cas limites.`' },
        ],
        codeBlock: `## [vX.Y.Z] — YYYY-MM-DD

**Author:** jane.smith@company.com
**Change type:** MINOR — improved date extraction reasoning
**Expected output delta:** Date fields now consistently use ISO 8601 format (YYYY-MM-DD).
  Previous behavior: returned MM/DD/YYYY in ~30% of edge cases.
  Backwards-compatible — parsers accepting ISO 8601 require no update.

**Test results:** 18/18 golden test cases passed (previously 15/18).`,
        codeLanguage: 'markdown',
        callouts: [
          { type: 'Best Practice', label: 'Écrire le changelog en premier', text: 'Rédigez l\'entrée du changelog avant d\'écrire la modification du prompt — cela vous oblige à clarifier l\'intention. Si vous ne pouvez pas décrire le delta de sortie attendu, vous n\'avez pas encore compris ce que vous modifiez.' },
        ],
      },

      rollback: {
        id: 'rollback',
        title: 'Quand et comment restaurer un prompt vers une version précédente',
        content: [
          '**`git revert` est le chemin de rollback standard — il crée un nouveau commit qui annule le changement problématique sans effacer l\'historique.** Connaissez les déclencheurs de rollback et adaptez la méthode à l\'urgence.',
          'Déclencheurs de rollback : (1) Baisse de qualité en production détectée via des métriques de précision ou des signalements utilisateurs. (2) Problème de sécurité découvert dans le prompt déployé. (3) Une mise à jour de version du modèle brise la compatibilité avec le prompt existant. (4) Un changement de logique métier rend le format de sortie précédent incorrect.',
        ],
        columns: ['Méthode de rollback', 'Rapidité', 'Risque', "Quand l'utiliser"],
        rows: [
          { 'Méthode de rollback': '`git revert <commit>`', 'Rapidité': 'Quelques secondes à créer, quelques minutes à déployer', 'Risque': 'Faible — crée un commit de revert documenté', "Quand l'utiliser": 'Rollback standard hors urgence ; préserve l\'historique d\'audit complet' },
          { 'Méthode de rollback': 'Basculement de feature flag', 'Rapidité': 'Quelques secondes — aucun redéploiement requis', 'Risque': 'Faible — zéro temps d\'arrêt si les flags sont pré-déployés', "Quand l'utiliser": 'Quand la sélection du prompt est déjà derrière un flag et que le système de flags est actif' },
          { 'Méthode de rollback': 'Surcharge de variable d\'environnement', 'Rapidité': 'Quelques secondes — aucun déploiement de code', 'Risque': 'Moyen — contourne le workflow de révision habituel', "Quand l'utiliser": 'Hotfix d\'urgence uniquement ; suivre immédiatement d\'une PR `git revert` standard' },
        ],
        callouts: [
          { type: 'Warning', label: 'Tester avant le rollback', text: 'Lancez les tests de régression avant tout rollback — vous pourriez réintroduire un bug précédemment corrigé. Le bug que la version annulée avait corrigé pourrait être pire que la régression que vous fuyez.' },
        ],
      },

      registryLabels: {
        id: 'registry-labels',
        title: 'Quand git suffit et quand un registre de prompts aide',
        content: [
          '**Git couvre l\'historique, la relecture et le rollback pour des prompts stockés sous forme de fichiers ; un registre de prompts ajoute des versions nommées, des étiquettes par environnement et une lecture à l\'exécution.** Dans les documentations lues le 23 décembre 2026, le schéma est similaire pour les trois outils : une étiquette, un tag ou un alias déplaçable comme `production` pointe vers une seule version, et la documentation de MLflow indique que ses versions sont immuables. Un rollback consiste alors à replacer l\'étiquette, sans redéployer l\'application.',
          'Selon la documentation propre à chaque éditeur (lue le 23 décembre 2026), Langfuse permet d\'attribuer des étiquettes aux versions de prompt, LangSmith permet d\'attribuer des tags de commit et conserve un historique de rollback pour ses environnements Staging et Production, et le MLflow Prompt Registry fait pointer des alias vers des versions immuables. PromptQuorum n\'a pas testé ces produits ; les fonctions, les offres et les limites peuvent différer de la documentation. Consultez les pages des éditeurs dans la section Sources.',
          'Versionnez plus que le texte. Une version de prompt n\'est reproductible qu\'avec l\'identifiant du modèle, les paramètres d\'échantillonnage, les définitions d\'outils et les variables de gabarit avec lesquels elle a tourné, car un changement de l\'un d\'eux peut modifier le comportement alors que le texte du prompt reste identique. Consignez la version du prompt à chaque requête, afin de remonter d\'une erreur de production à la version qui l\'a servie.',
        ],
        items: [
          'Git seul suffit souvent lorsqu\'une seule équipe possède les prompts, que les prompts sont livrés avec l\'application et qu\'un rollback via un déploiement normal est acceptable.',
          'Un registre ou un système d\'étiquettes aide lorsque les prompts changent plus vite que les versions de l\'application, que des personnes non techniques modifient les prompts ou que la production doit revenir à une version plus ancienne sans déploiement.',
          'Séparez l\'enregistrement et la publication : enregistrez une version pour la relecture et les tests, puis publiez-la en déplaçant l\'étiquette une fois les tests réussis.',
          'Dans les tests, épinglez une version exacte plutôt qu\'un alias mobile ; la documentation de MLflow (lue le 23 décembre 2026) décrit un alias réservé qui pointe vers la version la plus récente et se déplace à chaque nouvelle version.',
          'Avant la publication, fixez le déclencheur du rollback et la version vers laquelle vous reviendriez, par exemple un échec du jeu de référence ou une hausse des erreurs de format.',
        ],
        callouts: [
          { type: 'Key Point', label: 'Consigner la version', text: 'Sans la version du prompt dans le journal de chaque requête, un registre montre quelles versions ont existé, mais pas laquelle a produit une réponse donnée.' },
        ],
      },

      teamCollaboration: {
        id: 'team-collaboration',
        title: 'Comment les équipes collaborent sur les modifications de prompts sans conflits',
        content: [
          '**La propriété prévient les conflits de fusion : désignez un propriétaire de prompt par domaine fonctionnel, et toutes les modifications de ce prompt nécessitent sa révision.** Sans propriété claire, deux développeurs modifient le même prompt en parallèle, et la fusion tardive écrase silencieusement le changement antérieur.',
          'Deux schémas de dépôt conviennent aux équipes : (1) Monorepo avec répertoire `/prompts/` — idéal quand les prompts sont étroitement couplés à un seul service et que les changements doivent se déployer avec l\'application. (2) Dépôt ou package de prompts dédié — idéal quand les prompts sont partagés entre plusieurs services ou quand les ingénieurs prompt ont besoin de cycles de révision indépendants.',
        ],
        callouts: [
          { type: 'Best Practice', label: 'Modèle de propriété', text: 'Désignez un propriétaire de prompt par domaine fonctionnel (ex. : propriétaire du prompt d\'extraction, propriétaire du prompt de classification). Chaque modification de ce prompt passe par la révision de ce propriétaire — sans exception.' },
        ],
      },

      automatedTesting: {
        id: 'automated-testing',
        title: 'Ce que les tests automatisés détectent avant la mise en production d\'un changement de prompt',
        content: [
          '**Les tests de régression détectent les ruptures de format ; le LLM-évaluateur détecte les baisses de qualité.** Quatre types de tests couvrent les principaux modes de défaillance avant qu\'un changement de prompt atteigne la production.',
          'Les quatre types de tests : (1) Validation de format — vérifie que la sortie correspond au schéma attendu (structure JSON, champs obligatoires, types de données). S\'exécute en millisecondes et détecte les changements problématiques les plus courants. (2) Comparaison de référence — compare la sortie à des réponses correctes vérifiées manuellement sur 10 à 20 entrées représentatives. Un LLM-évaluateur ou des métriques de similarité textuelle notent la comparaison. (3) Détection d\'hallucinations — identifie les affirmations factuelles dans la sortie qui ne sont pas ancrées dans le contexte fourni. Signale toute réponse qui affirme des faits absents de l\'entrée. (4) Vérification de latence — vérifie que le temps de réponse médian reste dans une plage acceptable (ex. : p95 ≤ 3 s). Détecte les prompts qui induisent un calcul excessif.',
        ],
        callouts: [
          { type: 'Key Point', label: 'Jeu de tests de départ', text: 'Un jeu de tests de référence de 10 à 20 entrées représentatives est un point de départ pratique pour tout prompt en production (règle empirique de PromptQuorum, pas une norme). Couvrir : le chemin nominal, les cas limites (entrée vide ou très longue), les entrées adversariales et les modes de défaillance connus.' },
        ],
      },

      mistakes: {
        id: 'mistakes',
        title: 'Erreurs courantes dans la gestion de versions des prompts',
        mistakes: [
          {
            mistake: 'Aucun schéma de versioning dès le premier jour',
            problem: 'Des changements problématiques silencieux atteignent la production quand l\'équipe grandit et que plusieurs développeurs modifient des prompts sans convention de versioning partagée',
            fix: 'Adopter MAJOR.MINOR.PATCH dès le premier prompt en production — même si un seul développeur écrit des prompts aujourd\'hui, le prochain hérite du système',
          },
          {
            mistake: 'Stocker les prompts dans le code applicatif au lieu d\'un répertoire `/prompts/`',
            problem: 'Les prompts enfouis dans le code applicatif ne peuvent pas être révisés, testés ou versionnés indépendamment — ils changent à chaque déploiement',
            fix: 'Déplacer tous les prompts vers `/prompts/` avec les fixtures de tests dans `/prompts/tests/`. Cela les rend révisables comme des artefacts autonomes sans toucher au code applicatif',
          },
          {
            mistake: 'Aucune exigence de changelog par PR',
            problem: 'Quand une régression apparaît des semaines plus tard, il n\'existe aucun enregistrement de ce qui a changé, quand et pourquoi — forçant une archéologie laborieuse dans le git log',
            fix: 'Rendre une entrée CHANGELOG.md obligatoire via un contrôle CI — la PR échoue si aucune entrée n\'existe pour le fichier de prompt modifié',
          },
          {
            mistake: 'Tester uniquement le chemin nominal',
            problem: 'Les cas limites qui fonctionnent dans la version précédente échouent silencieusement après un changement de prompt — détectés seulement par des réclamations utilisateurs ou des erreurs de parsing en production',
            fix: 'Exiger un minimum de 10 cas de tests de référence incluant au moins 2 cas limites et 1 entrée adversariale — aucune PR ne fusionne sans que la suite de tests complète soit validée',
          },
          {
            mistake: 'Effectuer un rollback sans lancer les tests de régression',
            problem: 'La version annulée réintroduit un bug que le changement annulé avait corrigé, créant une deuxième régression par-dessus la première',
            fix: 'Toujours exécuter la suite de régression complète avant de fusionner une PR de revert — traiter les commits de rollback comme des changements de production nécessitant le même contrôle de tests',
          },
        ],
      },

      regionalConsiderations: {
        id: 'regional-considerations',
        title: 'Exigences de conformité et d\'audit pour les modifications de prompts',
        content: [
          'Des textes comme l\'AI Act européen prévoient des obligations de documentation et de conservation des traces pour les fournisseurs et déployeurs de systèmes d\'IA à haut risque ; leurs dates d\'application et leurs détails ont déjà été ajustés, consultez donc le calendrier officiel de l\'UE pour votre cas d\'usage. Un historique de versions de prompts avec auteur, date, type de changement et preuve d\'approbation peut appuyer ces obligations, mais ne rend pas à lui seul un système conforme.',
          'L\'article 22 du RGPD concerne les décisions fondées exclusivement sur un traitement automatisé qui affectent significativement les personnes. Le contrôle de version et les journaux d\'audit peuvent servir de preuve de supervision humaine des modifications de prompts. La CNIL a publié des recommandations sur l\'IA et les données personnelles ; la gestion de versions des prompts reste utile quel que soit le mode d\'exécution choisi. Les équipes de la finance et de la santé sont souvent soumises à des attentes sectorielles de conservation et d\'inviolabilité (par exemple MiFID II, HDS, MDR) ; les durées varient selon le texte et la juridiction, à confirmer avec votre conseil juridique ou conformité. Cette section est une information générale, pas un conseil juridique.',
        ],
      },

      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          { q: 'Qu\'est-ce que la gestion de versions des prompts ?', a: 'La gestion de versions des prompts est un système qui trace chaque modification d\'un prompt IA, permet de revenir à toute version précédente et enregistre l\'auteur et la raison de chaque changement. Elle applique le versioning sémantique (MAJOR.MINOR.PATCH) aux prompts : MAJOR pour les changements de format de sortie, MINOR pour les améliorations de qualité, PATCH pour les corrections de fautes. Les prompts sont stockés en tant que fichiers texte dans git, les changements passent par une pull request, et les versions sont taguées.' },
          { q: 'Faut-il un dépôt git séparé pour les prompts ou peut-on utiliser le dépôt applicatif existant ?', a: 'Pour les équipes de moins de 5 personnes ou avec moins de 20 prompts : un répertoire /prompts/ dans le dépôt existant suffit. Pour les équipes plus grandes ou quand les prompts sont partagés entre plusieurs services : un dépôt dédié offre une propriété plus claire, un versioning indépendant et un contrôle d\'accès. Utilisez le dépôt applicatif si les prompts sont étroitement couplés à la logique métier ; un dépôt séparé s\'ils servent plusieurs services ou équipes.' },
          { q: 'Quelle est la différence entre le versioning des prompts et le versioning des modèles ?', a: 'Le versioning des prompts trace les changements dans les instructions textuelles envoyées à un modèle. Le versioning des modèles trace quel modèle d\'IA et quelle version votre application appelle. Les deux nécessitent un contrôle de version distinct. Quand vous changez de modèle cible, traitez-le comme un bump MAJOR du prompt, même si le texte est identique — des modèles différents répondent différemment au même prompt.' },
          { q: 'Quelle est la taille minimale recommandée d\'un jeu de tests pour un prompt en production ?', a: 'Un jeu de 10 à 20 cas de test de référence est un point de départ courant ; PromptQuorum l\'utilise comme règle empirique, aucune norme ne fixe de nombre. Couvrir : le chemin nominal, les cas limites (entrée vide, entrée très longue), les entrées adversariales (tentatives de contourner les instructions) et les modes de défaillance connus. Un jeu très petit manque des cas limites, un jeu très grand coûte cher à maintenir ; élargissez-le quand un échec réel révèle une lacune.' },
          { q: 'Comment gérer le versioning quand le même prompt est utilisé sur plusieurs modèles ?', a: 'Maintenez un historique de versions distinct par combinaison prompt+modèle. Utilisez un en-tête de métadonnées dans votre fichier de prompt : `# version: X.Y.Z | model: model-a`. Lors du déploiement sur un nouveau modèle, créez un nouveau fichier de variante plutôt que d\'écraser l\'existant. Exécutez votre jeu de tests de référence complet sur chaque variante de modèle avant de la promouvoir en production.' },
          { q: 'Faut-il incrémenter la version pour chaque modification de formulation ?', a: 'Oui — chaque changement incrémente la version à un niveau quelconque. Corrections de fautes : PATCH. Améliorations de qualité sans changement de format : MINOR. Changements de format ou de structure qui brisent les parseurs en aval : MAJOR. Ne jamais sauter l\'incrément — même un petit changement de formulation peut modifier le comportement du modèle de façon inattendue, et un changement non versionné est difficile à annuler.' },
          { q: 'Quels outils supportent nativement la gestion de versions des prompts ?', a: 'Outre git seul, la documentation (lue le 23 décembre 2026) décrit un versioning de prompts natif dans Langfuse, LangSmith et le MLflow Prompt Registry (voir la question ci-dessus et la section Sources). PromptQuorum ne les a pas testés. [PromptQuorum](/fr/how-it-works) peut envoyer le même prompt versionné à plusieurs modèles à la fois pour comparer les sorties avant le déploiement. Pour les configurations simples, git avec un répertoire /prompts/ couvre le diff, l\'historique et le rollback.' },
          { q: 'Comment faire un rollback de prompt sans git ?', a: 'Si vous utilisez un outil de gestion de prompts comme Langfuse, LangSmith ou le MLflow Prompt Registry, la documentation (lue le 23 décembre 2026) décrit le retour d\'une étiquette, d\'un environnement ou d\'un alias à la version précédente ; PromptQuorum n\'a pas testé ces outils. Si vos prompts sont dans des variables d\'environnement, sauvegardez l\'état avant chaque modification et restaurez-le via votre pipeline de déploiement. Ajoutez au minimum un fichier CHANGELOG.md : même sans git, il donne une référence de rollback.' },
          { q: 'Quels outils prennent en charge le rollback et l\'historique des versions de prompts ?', a: 'Git seul gère les deux pour des prompts stockés sous forme de fichiers : `git log` montre l\'historique, `git revert` annule une modification. Parmi les outils dédiés, la documentation (lue le 23 décembre 2026) décrit Langfuse (versions et étiquettes comme `production`, le rollback déplace l\'étiquette), LangSmith (tags de commit et environnements Staging et Production avec historique de rollback) et le MLflow Prompt Registry (versions immuables et alias). PromptQuorum n\'a pas testé ces produits ; consultez la documentation actuelle et les limites d\'offre de chaque éditeur.' },
          { q: 'Comment remonter d\'une erreur de production à une version de prompt ?', a: 'Joignez à chaque requête l\'identifiant de version du prompt, l\'identifiant du modèle et les principaux paramètres, sous forme de métadonnées dans vos journaux ou traces. Quand une erreur apparaît, filtrez sur cette version pour voir si elle a commencé avec une publication précise. Sans cette trace, l\'historique des versions montre ce qui existait, mais pas ce qui a servi une requête donnée. Vérifiez vos règles de confidentialité avant de consigner entrées et sorties, car elles peuvent contenir des données personnelles.' },
          { q: 'Comment versionner les prompts et revenir en arrière d\'un environnement à l\'autre ?', a: 'Gardez chaque modification comme une version distincte et inchangée, et utilisez des étiquettes ou tags comme `staging` et `production` pour indiquer la version exécutée par chaque environnement. Promouvez une version en déplaçant l\'étiquette une fois les tests réussis ; le rollback replace l\'étiquette sur la version précédente. Avec git seul, utilisez des tags et `git revert`, puis redéployez. Dans les tests, épinglez une version exacte pour que le test ne change pas quand une nouvelle version est enregistrée.' },
        ],
      },

      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Workflow de révision des prompts pour les équipes](/fr/prompt-engineering/prompt-review-workflow-for-teams) — Checklist en 7 points et gates CI/CD pour la révision des changements de prompts avant déploiement',
          '[Contrôles qualité de build pour les sorties LLM](/fr/prompt-engineering/build-quality-checks) — Contrôles de qualité automatisés dans le cadre du gate PR de prompts',
          '[Tester les prompts sur plusieurs modèles](/fr/prompt-engineering/how-to-test-prompts-across-models) — Tests de régression cross-modèle pour valider la cohérence des prompts avant mise en production',
          '[Hallucinations IA : comment les éliminer](/fr/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — Techniques de détection d\'hallucinations pour l\'étape de tests automatisés dans le workflow de versioning',
          '[Framework RTF pour les prompts](/fr/prompt-engineering/rtf-framework) — Format structuré de prompt (Rôle, Tâche, Format) qui simplifie le versioning en rendant le format de sortie explicite',
        ],
      },

      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Spécification Semantic Versioning ([semver.org](https://semver.org))](https://semver.org/) — Spécification canonique MAJOR.MINOR.PATCH, directement applicable au versioning des prompts',
          '[Documentation Git : git revert](https://git-scm.com/docs/git-revert) — Référence officielle pour le mécanisme de rollback principal utilisé dans les workflows de versioning des prompts',
          '[Documentation Langfuse : Prompt Version Control](https://langfuse.com/docs/prompt-management/features/prompt-version-control) — Documentation de l\'éditeur sur les versions et étiquettes de prompts, lue le 23 décembre 2026',
          '[Documentation LangSmith : Manage prompts](https://docs.langchain.com/langsmith/manage-prompts) — Documentation de l\'éditeur sur les tags de commit, les environnements et l\'historique de rollback, lue le 23 décembre 2026',
          '[Documentation MLflow : Prompt Registry](https://mlflow.org/docs/latest/genai/prompt-registry/) — Documentation de l\'éditeur sur les versions immuables de prompts et les alias, lue le 23 décembre 2026',
        ],
      },
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    theme: 'Team Operations & Governance',
    designSkin: 'hub',
    heroImage: '/images/prompt-version-control-overview-hero-ja.webp',
    title: 'プロンプトのバージョン管理：追跡・ロールバック・チームワークフロー',
    intro: 'バージョン管理のないプロンプトはサイレントに失敗します。変更履歴がなければ、プロンプト更新で出力品質が低下した際のロールバック手段がありません。セマンティックバージョニング（MAJOR.MINOR.PATCH）・Gitブランチワークフロー・自動回帰テストにより、ソフトウェア開発チームがコードに適用する規律をプロンプト管理にも実現できます。',
    publishDate: '2026-04-30',
    dateModified: '2026-12-23',
    educationalLevel: 'Advanced',
    audience: 'プロダクション環境でLLMプロンプトを管理する開発者、プロンプトエンジニア、エンジニアリングチームリード',
    primaryTerm: 'プロンプトのバージョン管理',
    readTime: '10分で読める',
    seoTitle: 'プロンプトのバージョン管理：Git・ロールバック実践ガイド',
    metaDescription: 'バージョン管理なしのプロンプトはサイレントに失敗します。MAJOR.MINOR.PATCH方式・Gitブランチワークフロー・自動回帰テストをすべてのプロンプト変更に適用し、品質低下を即座に検出・ロールバックしてください。',
    leadAnswerBlock: '**プロンプトのバージョン管理は、セマンティックバージョニング（MAJOR.MINOR.PATCH）とGitワークフローを使い、AIプロンプトへのすべての変更を追跡します。迅速なロールバック・チーム協業・回帰検出を可能にし、コードに適用されてきた規律をプロンプトにも実現します。**',
    quickFacts: [
      'プロンプトのセマンティックバージョニング：出力フォーマット変更はMAJOR、品質改善はMINOR、誤字修正はPATCH',
      'プロンプトの `git revert` はコマンド1つ。バージョン履歴がなければ、元の文面を手作業で復元する必要がある',
      'プロンプトのchangelogに必要な5フィールド：バージョン・日付・作成者・変更タイプ（MAJOR/MINOR/PATCH）・期待される出力デルタ',
      '各プロンプトPRで、手動レビュー前に≥10個のゴールデンテストケースに対して自動回帰テストを実行する',
      'プロンプト用の3つのブランチパターン：feature/（新機能）・fix/（回帰修正）・experiment/（A/Bテスト）',
    ],
    toc: [
      { label: 'なぜバージョン管理が必要か', anchor: 'why-version-control' },
      { label: 'プロンプトのセマンティックバージョニング', anchor: 'semantic-versioning' },
      { label: 'Gitワークフローの設定手順', anchor: 'git-workflow' },
      { label: 'Changelogの要件', anchor: 'changelog' },
      { label: 'ロールバック戦略', anchor: 'rollback' },
      { label: 'Gitかレジストリか', anchor: 'registry-labels' },
      { label: 'チーム協業', anchor: 'team-collaboration' },
      { label: '自動テスト', anchor: 'automated-testing' },
      { label: 'よくある失敗', anchor: 'mistakes' },
      { label: 'コンプライアンス & 監査', anchor: 'regional-considerations' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '関連資料', anchor: 'related-reading' },
      { label: '参考文献', anchor: 'sources' },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'プロンプトのバージョン管理：追跡・ロールバック・チームワークフロー',
      description: 'バージョン管理なしのプロンプトはサイレントに失敗します。MAJOR.MINOR.PATCH方式・Gitブランチワークフロー・自動回帰テストをすべてのプロンプト変更に適用し、品質低下を即座に検出・ロールバックしてください。',
      datePublished: '2026-04-30',
      dateModified: '2026-12-23',
      inLanguage: 'ja',
      proficiencyLevel: 'Advanced',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      url: 'https://www.promptquorum.com/ja/prompt-engineering/prompt-version-control-workflows',
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      image: buildOgImageObject(OG_SLUG, 'ja'),
      keywords: ['プロンプトバージョン管理', 'プロンプト管理ワークフロー', 'Gitプロンプト管理', 'プロンプト変更管理', 'AIプロンプトのバージョン管理方法'],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'git' },
        { '@type': 'SoftwareApplication', name: 'Langfuse' },
        { '@type': 'SoftwareApplication', name: 'LangSmith' },
        { '@type': 'SoftwareApplication', name: 'MLflow' },
        { '@type': 'SoftwareApplication', name: 'GitHub Actions' },
      ],
      about: [
        { '@type': 'Thing', name: 'プロンプトのバージョン管理', description: 'AIプロンプトへのすべての変更を追跡し、任意の以前のバージョンへのロールバックを可能にし、各変更の作成者と理由を記録するシステム' },
        { '@type': 'Thing', name: 'プロンプトのセマンティックバージョニング', description: 'AIプロンプトへのMAJOR.MINOR.PATCHバージョニングの適用：出力フォーマット変更はMAJOR、品質改善はMINOR、誤字修正はPATCH' },
        { '@type': 'Thing', name: 'プロンプトのロールバック', description: 'git revert・フィーチャーフラグ・環境変数オーバーライドを使用して、AIプロンプトを以前に承認されたバージョンに戻すプロセス' },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'プロンプトのロールバック方法',
      inLanguage: 'ja',
      numberOfItems: 3,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'git revert', description: '標準的なロールバック：問題のある変更を取り消す新しいコミットを作成します。通常は迅速で低リスク、完全な監査証跡が残ります。緊急でないロールバックにはこの方法を推奨します。' },
        { '@type': 'ListItem', position: 2, name: 'フィーチャーフラグの切り替え', description: 'デプロイなしでフラグを以前のプロンプトバージョンに切り替えます。通常は数秒で実行でき、ダウンタイムはほとんど、またはまったく生じません。事前にフィーチャーフラグのデプロイが必要です。' },
        { '@type': 'ListItem', position: 3, name: '環境変数オーバーライド', description: 'コードデプロイなしに環境変数でプロンプトをオーバーライドします。最速のホットフィックス手段。通常のレビューフローをバイパスするため中リスクです。' },
      ],
    },
    sections: {
      tldrCallout: {
        callouts: [
          {
            type: 'tldr',
            label: 'TL;DR',
            text: 'すべてのプロンプトにMAJOR.MINOR.PATCHバージョニングとGitワークフローを適用します。変更ごとにPRを作成し、PRごとに自動回帰テストを実行し、マージごとにタグを付けます。ロールバックは `git revert` で——数秒で完了し、完全な監査履歴が保持されます。',
          },
        ],
      },

      tldr: {
        title: '重要ポイント',
        isTldr: true,
        content: [
          '**要約：** プロンプトのバージョン管理は、セマンティックバージョニング（MAJOR.MINOR.PATCH）とGitワークフローをAIプロンプトに適用します。変更ごとにPRを作成し、PRごとに自動回帰テストを実行し、マージごとにバージョンタグを付けます。ロールバックは `git revert` 一発です。バージョン管理なしでは、品質低下は検知しにくく、元に戻すのも困難です。',
        ],
        items: [
          'プロンプトにMAJOR.MINOR.PATCHを適用：出力フォーマット変更はMAJOR、品質改善はMINOR、誤字修正はPATCH',
          'プロンプトはGitの `/prompts/` ディレクトリに保管——コードと同じ扱いで、設定ではなくコードとして管理する',
          'プロンプト変更はすべてPRを作成。手動レビュー前に自動回帰テストを実行',
          'プロンプトchangelogの5フィールド：バージョン・日付・作成者・変更タイプ・期待される出力デルタ',
          'ロールバック方法：`git revert`（標準）・フィーチャーフラグ（ゼロダウンタイム）・環境変数オーバーライド（ホットフィックス）',
          '機能エリアごとに1名のプロンプトオーナーを割り当て、マージコンフリクトと責任の曖昧さを防ぐ',
          'プロダクション用プロンプトのゴールデンテストセットは、10〜20件が一般的な出発点',
        ],
      },

      whyVersionControl: {
        id: 'why-version-control',
        title: 'プロンプトにバージョン管理が必要な理由：サイレント回帰を防ぐ',
        content: [
          '**バージョン管理なしのプロンプト変更は品質低下を残さない——エラーログも差分も、ロールバックパスも存在しません。** モデルは例外をスローする代わりに、もっともらしい誤った回答を返します。品質低下に気付くまでに（ユーザーのクレーム・精度指標・下流パースエラー経由で）、元のプロンプトが消えていることがあります。',
          'バージョン管理が防ぐ3つの失敗パターン：（1）サイレント回帰——文言変更がモデルの動作を微妙に変化させ、誰かが気付く前に数千リクエストにわたって品質が低下する。（2）ロールバック不能——履歴なしでは、以前のプロンプトを記憶や古いデプロイログから復元するしかない。（3）協業時のコンフリクト——2名のエンジニアが同じプロンプトを独立して編集し、後からのマージが前の変更を上書きして記録が残らない。',
        ],
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'プロンプトのバージョン管理とは、AIプロンプトへのすべての変更を追跡し、任意の以前のバージョンへのロールバックを可能にし、各変更の作成者と理由を記録するシステムです。',
          },
        ],
        callouts: [
          { type: 'Warning', label: 'サイレント回帰', text: 'プロンプトはサイレントに失敗します——エラーではなく、もっともらしい誤った回答を返します。エラーログは品質低下を検知しません。ゴールデンテストセットに対する回帰テストだけが検出できます。' },
        ],
      },

      semanticVersioning: {
        id: 'semantic-versioning',
        title: 'AIプロンプトへのセマンティックバージョニングの適用方法',
        content: [
          '**MAJOR.MINOR.PATCHバージョニングは、プロンプト変更が下流コードの再テストなしに安全に採用できるかどうかをすべての呼び出し元に伝えます。** MAJORは出力フォーマットが変わった（下流パーサーが壊れる）ことを意味します。MINORは品質が向上したがフォーマットは安定していることを意味します。PATCHは動作への影響なしに文言や明確さのみ変更されたことを意味します。',
        ],
        columns: ['変更タイプ', 'バンプのタイミング', '例', '後方互換性'],
        rows: [
          { '変更タイプ': 'MAJOR', 'バンプのタイミング': '出力フォーマット変更——JSONからmarkdown、新規必須フィールド、フィールド削除', '例': 'vX.Y.Z → v(X+1).0.0', '後方互換性': 'なし——すべての呼び出し元を更新する必要がある' },
          { '変更タイプ': 'MINOR', 'バンプのタイミング': '品質改善・レイテンシ最適化・指示遵守の向上', '例': 'vX.Y.Z → vX.(Y+1).0', '後方互換性': 'あり——安全に採用可能' },
          { '変更タイプ': 'PATCH', 'バンプのタイミング': '誤字修正・明確化・モデルの動作を変えない軽微な文言変更', '例': 'vX.Y.Z → vX.Y.(Z+1)', '後方互換性': 'あり——動作変更なし' },
        ],
        callouts: [
          { type: 'Key Point', label: 'MAJORのトリガー', text: 'プロンプトの出力を解析する下流コードが壊れる場合は常にMAJORをバンプします。出力がJSON配列からmarkdownリストに変わった場合、内容が同一でもMAJORバンプです。' },
          { type: 'Pro Tip', label: 'gitでタグ付け', text: 'マージ後に毎回バージョンをタグ付けします：`git tag vX.Y.Z -m "抽出プロンプトの日付推論を改善"` 。ロールバック用の永続的な参照が作成されます。' },
        ],
      },

      gitWorkflow: {
        id: 'git-workflow',
        title: 'プロンプト変更のGitワークフロー設定手順',
        content: [
          '**標準ワークフローは：ブランチ作成 → プロンプト編集 → 回帰テスト → PR作成 → マージ＆タグ付け。** すべてのステップがソフトウェアコードの変更と同じです——プロンプトはコードだからです。',
        ],
        numberedItems: [
          'featureブランチを作成：`git checkout -b feature/add-json-output`。`feature/`（新機能）・`fix/`（回帰修正）・`experiment/`（A/Bテスト）のプレフィックスを使用。',
          '`/prompts/[name].txt` のプロンプトファイルを編集。先頭のバージョンコメントを更新：`# version: X.Y.Z | changed: JSON出力形式 | author: jane`。',
          'ゴールデンテストセットに対して自動回帰スイートを実行（最低10件）。フォーマット検証・ゴールデン回答との出力比較・ハルシネーションフラグ・レイテンシをカバーします。PR作成前にすべてのテストがパスする必要があります。',
          '変更内容・理由・バージョンバンプ（MAJOR/MINOR/PATCH）・期待される出力デルタを記載したPRを作成。レビュアーが確認する項目：明確さ・ハルシネーションリスク・出力フォーマット・セキュリティ。',
          '承認後、mainにマージしてリリースをタグ付け：`git tag vX.Y.Z -m "JSON出力形式 — MAJOR"` 、続けて `git push origin vX.Y.Z`。',
        ],
        codeBlock: `# .github/workflows/prompt-regression.yml
name: Prompt Regression Tests
on:
  pull_request:
    paths:
      - 'prompts/**'

jobs:
  test:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v7
      - name: Run prompt regression tests
        run: npm run test:prompts
        env:
          OPENAI_API_KEY: \${{ secrets.OPENAI_API_KEY }}`,
        codeLanguage: 'yaml',
        callouts: [
          { type: 'Pro Tip', label: 'ディレクトリ構成', text: 'プロンプトは `/prompts/` に、テストフィクスチャは `/prompts/tests/` に保管します。プロンプトファイルをアプリコードと分離しつつ同一リポジトリに置き、独立したアーティファクトとしてレビュー可能にします。' },
        ],
      },

      changelog: {
        id: 'changelog',
        itemHeadings: true,
        title: 'プロンプトChangelogエントリに必須の記録項目',
        content: [
          '**プロンプトchangelogエントリには5つのフィールドが必要です：バージョン・日付・作成者・変更タイプ・期待される出力デルタ。** 出力デルタが最も重要なフィールドです。変更後のモデルレスポンスの違いを説明することで、下流の呼び出し元が何を更新すべきか把握できます。',
        ],
        columns: ['フィールド', '必須', '例'],
        rows: [
          { 'フィールド': 'version', '必須': 'はい', '例': '`vX.Y.Z`' },
          { 'フィールド': 'date', '必須': 'はい', '例': '`YYYY-MM-DD`' },
          { 'フィールド': 'author', '必須': 'はい', '例': '`jane.smith@company.com`' },
          { 'フィールド': 'change type', '必須': 'はい', '例': '`MINOR — 日付抽出の推論を改善`' },
          { 'フィールド': 'expected output delta', '必須': 'はい', '例': '`日付フィールドがISO 8601（YYYY-MM-DD）で一貫して出力されるようになります。以前：エッジケースの約30%でMM/DD/YYYYが返される。`' },
        ],
        codeBlock: `## [vX.Y.Z] — YYYY-MM-DD

**Author:** jane.smith@company.com
**Change type:** MINOR — improved date extraction reasoning
**Expected output delta:** Date fields now consistently use ISO 8601 format (YYYY-MM-DD).
  Previous behavior: returned MM/DD/YYYY in ~30% of edge cases.
  Backwards-compatible — parsers accepting ISO 8601 require no update.

**Test results:** 18/18 golden test cases passed (previously 15/18).`,
        codeLanguage: 'markdown',
        callouts: [
          { type: 'Best Practice', label: '変更前にchangelogを書く', text: 'プロンプト変更を書く前にchangelogエントリを書きます——意図を明確にする強制力になります。期待される出力デルタを説明できないなら、変更の内容をまだ理解していません。' },
        ],
      },

      rollback: {
        id: 'rollback',
        title: 'プロンプトを以前のバージョンにロールバックするタイミングと方法',
        content: [
          '**`git revert` が標準のロールバックパスです——履歴を消さずに問題のある変更を取り消す新しいコミットを作成します。** ロールバックのトリガーを把握し、緊急度に応じた方法を選択してください。',
          'ロールバックのトリガー：（1）精度指標やユーザー報告でプロダクション品質の低下を検知。（2）デプロイ済みプロンプトにセキュリティ上の問題が発見された。（3）モデルバージョン更新で既存プロンプトとの互換性が壊れた。（4）ビジネスロジック変更により以前の出力フォーマットが不正確になった。',
        ],
        columns: ['ロールバック方法', '速度', 'リスク', '使用タイミング'],
        rows: [
          { 'ロールバック方法': '`git revert <commit>`', '速度': 'コミット作成は数秒、デプロイは数分', 'リスク': '低——ドキュメント化されたrevertコミットを作成', '使用タイミング': '標準の非緊急ロールバック。完全な監査履歴を保持' },
          { 'ロールバック方法': 'フィーチャーフラグ切り替え', '速度': '数秒——デプロイ不要', 'リスク': '低——フラグが事前デプロイ済みならゼロダウンタイム', '使用タイミング': 'プロンプト選択がすでにフラグ管理下にあり、フラグシステムが稼働中の場合' },
          { 'ロールバック方法': '環境変数オーバーライド', '速度': '数秒——コードデプロイ不要', 'リスク': '中——通常のレビューフローをバイパス', '使用タイミング': '緊急ホットフィックスのみ。直後に正式な `git revert` PRで対応する' },
        ],
        callouts: [
          { type: 'Warning', label: 'ロールバック前にテスト', text: 'ロールバックの前に回帰テストを実行してください——以前に修正したバグを再導入する可能性があります。ロールバックするバージョンが修正していたバグが、回避したい回帰より深刻かもしれません。' },
        ],
      },

      registryLabels: {
        id: 'registry-labels',
        title: 'Gitで足りる場合とプロンプトレジストリが役立つ場合',
        content: [
          '**Gitはファイルとして保管したプロンプトの履歴・レビュー・ロールバックをカバーし、プロンプトレジストリは名前付きバージョン、環境ラベル、実行時の取得を加えます。** 2026年12月23日に読み取った各ドキュメントでは、3つのツールで仕組みは似ています。`production` のような移動可能なラベル・タグ・エイリアスが1つのバージョンを指し、MLflowのドキュメントはそのバージョンが変更不可だと述べています。ロールバックは、アプリケーションを再デプロイせずにラベルを前のバージョンへ戻すことになります。',
          '各社のドキュメント（2026年12月23日に読み取った内容）によると、Langfuseではプロンプトのバージョンにラベルを付けられ、LangSmithではコミットタグを付けられるほか、StagingとProduction環境のロールバック履歴を保持し、MLflow Prompt Registryは変更不可のバージョンをエイリアスで指します。PromptQuorumはこれらの製品をテストしていません。機能・プラン・制限はドキュメントと異なる場合があるため、出典セクションの各社ページを参照してください。',
          'テキストだけでなく、周辺情報もバージョン管理します。プロンプトのバージョンは、実行時のモデル識別子、サンプリングパラメータ、ツール定義、テンプレート変数とセットで初めて再現できます。これらのどれかが変わると、プロンプトの文面が同じでも挙動が変わりうるためです。リクエストごとにプロンプトのバージョンを記録しておくと、本番で起きたエラーをそれを処理したバージョンまでたどれます。',
        ],
        items: [
          'Gitだけで足りることが多いのは、1つのチームがプロンプトを管理し、プロンプトをアプリと一緒にリリースし、通常のデプロイによるロールバックで問題ない場合です。',
          'レジストリやラベルが役立つのは、プロンプトの変更がアプリのリリースより頻繁な場合、エンジニア以外がプロンプトを編集する場合、デプロイなしで本番を古いバージョンへ戻したい場合です。',
          '保存と公開は別の手順にします。レビューとテスト用にバージョンを保存し、テストに通ってからラベルを移して公開します。',
          'テストでは、移動するエイリアスではなく特定のバージョンを固定します。MLflowのドキュメント（2026年12月23日に読み取った内容）は、新しいバージョンが登録されるたびに最新を指す予約済みエイリアスが移動すると説明しています。',
          '公開前に、ロールバックの発動条件と戻し先のバージョンを決めておきます。例えば、ゴールデンセットのテスト失敗や形式エラーの増加です。',
          '日本語の例として、[ライフハッカー・ジャパン](https://www.lifehacker.jp/article/2504-how-to-use-prompts/?page=2)の記事（2026年12月23日に読み取った内容）は、Gitを使ったプロンプトのバージョン管理を紹介し、4～5個のコマンドを覚えれば十分としています。更新は `git add` と `git commit`、1世代前の内容は `git checkout HEAD^ -- ファイル名` で取り出します。',
        ],
        callouts: [
          { type: 'Key Point', label: 'バージョンを記録', text: 'リクエストのログにプロンプトのバージョンがないと、レジストリには存在したバージョンが分かっても、特定の回答を生成したバージョンは分かりません。' },
        ],
      },

      teamCollaboration: {
        id: 'team-collaboration',
        title: 'チームでのプロンプト変更管理とコンフリクト防止',
        content: [
          '**所有権がマージコンフリクトを防ぎます：機能エリアごとに1名のプロンプトオーナーを割り当て、そのプロンプトへのすべての変更にオーナーのレビューを必須とします。** 明確な所有権がなければ、2名のエンジニアが同じプロンプトを並行して編集し、後からのマージが前の変更を上書きします。',
          'チームに適した2つのリポジトリパターン：（1）`/prompts/` ディレクトリを含むモノリポ——プロンプトが単一サービスと密結合していて、プロンプト変更をアプリと一緒にデプロイする必要がある場合に最適。（2）専用プロンプトリポジトリまたはパッケージ——プロンプトを複数サービスで共有する場合や、アプリリポジトリアクセスなしにプロンプトエンジニアが独立したレビューサイクルを必要とする場合に最適。',
        ],
        callouts: [
          { type: 'Best Practice', label: 'オーナーシップモデル', text: '機能エリアごとに1名のプロンプトオーナーを割り当てます（例：抽出プロンプトオーナー、分類プロンプトオーナー）。そのプロンプトへのすべての変更はそのオーナーのレビューを経ます——例外なし。' },
        ],
      },

      automatedTesting: {
        id: 'automated-testing',
        title: 'プロンプト変更リリース前に自動テストが検出する問題',
        content: [
          '**回帰テストはフォーマット崩れを検出し、LLM-as-judgeは品質低下を検出します。** 4種類のテストで、プロンプト変更がプロダクションに到達する前の主要な失敗モードをカバーします。',
          '4種類のテスト：（1）フォーマット検証——出力が期待されるスキーマ（JSON構造・必須フィールド・データ型）に一致することをアサート。ミリ秒で実行され、最も一般的な破壊的変更を検出。（2）ゴールデンセット比較——10〜20件の代表的な入力に対してマニュアル検証済みの正解と出力を比較。LLM-as-judgeまたは文字列類似度指標でスコアリング。（3）ハルシネーションフラグ——提供されたコンテキストに基づかない出力内の事実主張を検出。入力にない事実を断言した応答にフラグを立てる。（4）レイテンシチェック——中央値のレスポンス時間が許容範囲内（例：p95 ≤ 3秒）であることをアサート。過剰なモデル計算を引き起こすプロンプトを検出。',
        ],
        callouts: [
          { type: 'Key Point', label: '出発点のテストセット', text: 'プロダクション用プロンプトには、10〜20件のゴールデンテストセットが実用的な出発点です（PromptQuorumの目安であり、標準ではありません）。ハッピーパス・エッジケース（空または非常に長い入力）・敵対的入力・既知の失敗パターンをカバーしてください。' },
        ],
      },

      mistakes: {
        id: 'mistakes',
        title: 'プロンプトバージョン管理でよくある失敗',
        mistakes: [
          {
            mistake: '初日からバージョニング体系を設定しない',
            problem: 'チームが成長して複数のエンジニアが共有のバージョニング規約なしにプロンプトを編集すると、サイレントな破壊的変更がリリースされる',
            fix: 'プロダクションの最初のプロンプトからMAJOR.MINOR.PATCHを採用する——今日1名のエンジニアだけがプロンプトを書いていても、次の採用者はそのシステムを引き継ぐ',
          },
          {
            mistake: 'プロンプトをアプリケーションコード内に保管する',
            problem: 'アプリコードに埋め込まれたプロンプトは独立してレビュー・テスト・バージョン管理できない——アプリのデプロイのたびに変更される',
            fix: 'すべてのプロンプトを `/prompts/` に、テストフィクスチャを `/prompts/tests/` に移動する。アプリコードに触れずに独立したアーティファクトとしてレビュー可能になる',
          },
          {
            mistake: 'PRごとにchangelogを必須にしない',
            problem: '数週間後に回帰が発生しても、何が・いつ・なぜ変わったかの記録がなく、gitログの時間のかかる調査を強いられる',
            fix: 'CHANGELOG.mdエントリをCIチェックでPRの必須要件にする——変更されたプロンプトファイルのchangelogエントリがなければPRが失敗する',
          },
          {
            mistake: 'ハッピーパスのみをテストする',
            problem: '以前のバージョンで機能していたエッジケースがプロンプト変更後にサイレントに壊れ、ユーザーのクレームや下流のパースエラーでのみ検出される',
            fix: '最低10件のゴールデンテストケースを必須とし、少なくとも2件のエッジケースと1件の敵対的入力を含める——テストスイートが全パスしなければPRはマージできない',
          },
          {
            mistake: '回帰テストなしでロールバックする',
            problem: 'ロールバックしたバージョンが、今ロールバックした変更で修正されていたバグを再導入し、最初の回帰に加えて2番目の回帰が発生する',
            fix: 'revert PRをマージする前に必ず完全な回帰スイートを実行する——ロールバックコミットをフォワード変更と同じテストゲートが必要なプロダクション変更として扱う',
          },
        ],
      },

      regionalConsiderations: {
        id: 'regional-considerations',
        title: 'プロンプト変更のコンプライアンスと監査要件',
        content: [
          '**日本（AI事業者ガイドライン）：** 経済産業省・総務省の「AI事業者ガイドライン」は、AIの開発者・提供者・利用者に対し、利用に関する記録や変更履歴の管理を含むガバナンスの整備を促しています（法的拘束力のない指針）。プロンプトのバージョン管理で残す作成者・変更タイプ・承認ログは、こうした記録管理を支える材料になりますが、それだけでガイドラインへの適合が保証されるわけではありません。',
          '**東アジア・アジア太平洋地域（データ主権）：** 日本（個人情報保護法）・韓国（PIPA）・シンガポール（PDPA）・マレーシア（PDPA）などは、個人データの越境転送について規定を設けています。プロンプトが個人データを処理する場合、バージョン管理済みのプロンプトリポジトリをオンプレミスまたはローカルクラウドリージョンに保持することで、越境転送リスクを軽減できる場合があります。',
          '**グローバル展開する企業向け（EU AI法）：** EU AI法は高リスクAIシステムの提供者・利用者に文書化と記録保持の義務を定めており、適用時期や詳細は過去に調整されているため、EU向けに展開する場合は公式スケジュールを確認してください。バージョン管理済みプロンプト履歴は記録保持を支えますが、それだけで適合が保証されるものではありません。医療・金融分野の業界規制では保存期間などの要件が別途定められる場合があるため、法務・コンプライアンス担当に確認してください。本節は一般的な情報であり、法的助言ではありません。',
        ],
      },

      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'プロンプトのバージョン管理とは何ですか？',
            a: 'プロンプトのバージョン管理とは、AIプロンプトへのすべての変更を追跡し、任意の以前のバージョンへのロールバックを可能にし、各変更の作成者と理由を記録するシステムです。プロンプトにセマンティックバージョニング（MAJOR.MINOR.PATCH）を適用します：出力フォーマット変更はMAJOR、品質改善はMINOR、誤字修正はPATCH。プロンプトはGitにテキストファイルとして保存され、変更はPRレビューを経て、リリースにはタグが付けられます。',
          },
          {
            q: 'プロンプト専用のGitリポジトリは必要ですか？既存のアプリのリポジトリで管理できますか？',
            a: '5名未満のチームまたは20件未満のプロンプトの場合：既存のアプリリポジトリの/prompts/ディレクトリを使用してください。より大規模なチームや複数サービスでプロンプトを共有する場合：専用のプロンプトリポジトリの方が所有権・独立したバージョニング・アクセス制御が明確になります。プロンプトがアプリロジックと密結合している場合はアプリリポジトリを、複数サービスやチームにまたがる場合は専用リポジトリを使用してください。',
          },
          {
            q: 'プロンプトのバージョン管理とモデルのバージョン管理の違いは何ですか？',
            a: 'プロンプトのバージョン管理は、モデルに送信するテキスト指示への変更を追跡します。モデルのバージョン管理は、アプリケーションが呼び出すAIモデルとそのバージョンを追跡します。両方に別個のバージョン管理が必要です。対象モデルを変更する場合、プロンプトテキストが同一でもMAJORバンプとして扱ってください。異なるモデルは同じプロンプトに対して異なる応答を返します。',
          },
          { q: 'プロダクション用プロンプトの最小テストスイートサイズは？', a: 'ゴールデンテスト10〜20件は一般的な出発点です。PromptQuorumは目安として使っており、件数を定めた標準はありません。ハッピーパス、エッジケース（空の入力、非常に長い入力）、敵対的入力（指示の上書きの試み）、既知の失敗パターンをカバーします。ごく小さいセットはエッジケースを見落とし、大きすぎるセットは保守コストがかかります。実際の失敗で抜けが見つかったら拡張してください。' },
          {
            q: '同じプロンプトを複数のモデルで使用する場合のバージョン管理は？',
            a: 'プロンプト＋モデルの組み合わせごとに別個のバージョン履歴を管理してください。プロンプトファイルにメタデータヘッダーを使用します：`# version: X.Y.Z | model: model-a`。新しいモデルにデプロイする際は既存ファイルを上書きせず、新しいバリアントファイルを作成します。昇格前にすべてのモデルバリアントに対してゴールデンテストスイートを実行してください。',
          },
          {
            q: '文言の変更ごとにバージョンを上げる必要がありますか？',
            a: 'はい——すべての変更は何らかのレベルでバージョンを上げます。誤字修正：PATCH。フォーマット変更のない品質改善：MINOR。下流のパーサーを壊すフォーマット・構造変更：MAJOR。バージョンバンプを省略しないでください。微小な文言変更でもモデルの動作に予期しない影響を与える可能性があり、バージョン管理のない変更はロールバックしにくくなります。',
          },
          { q: 'プロンプトのバージョン管理をネイティブにサポートするツールは？', a: 'Git単体のほかに、ドキュメント（2026年12月23日に読み取った内容）には、Langfuse・LangSmith・MLflow Prompt Registryのネイティブなプロンプトバージョン管理が記載されています（上の質問と出典セクションを参照）。PromptQuorumはこれらをテストしていません。[PromptQuorum](/ja/how-it-works) は、同じバージョン管理済みプロンプトを複数のモデルに同時に送り、デプロイ前に出力を比較できます。シンプルな構成なら、`/prompts/` ディレクトリを使ったGitで差分・履歴・ロールバックをカバーできます。' },
          { q: 'gitを使用していない場合のプロンプトのロールバック方法は？', a: 'Langfuse、LangSmith、MLflow Prompt Registryなどのプロンプト管理ツールを使う場合、ドキュメント（2026年12月23日に読み取った内容）には、ラベル・環境・エイリアスを前のバージョンへ戻す方法が記載されています。PromptQuorumはこれらのツールをテストしていません。プロンプトを環境変数に保存している場合は、変更のたびにバックアップを取り、デプロイパイプラインで復元します。今後は最低でもCHANGELOG.mdを追加してください。Gitがなくても、ロールバックの参照になります。' },
          { q: 'プロンプトのロールバックとバージョン履歴に対応するツールは？', a: 'Gitだけでも、ファイルとして保管したプロンプトなら両方できます。`git log` で履歴を見て、`git revert` で変更を取り消します。専用ツールについては、ドキュメント（2026年12月23日に読み取った内容）にLangfuse（バージョンと `production` などのラベルがあり、ロールバックはラベルを移すこと）、LangSmith（コミットタグ、ロールバック履歴付きのStagingとProduction環境）、MLflow Prompt Registry（変更不可のバージョンとエイリアス）が記載されています。PromptQuorumはこれらの製品をテストしていません。各社の最新のドキュメントとプランの制限を参照してください。' },
          { q: '本番のエラーをプロンプトのバージョンまでたどるには？', a: 'リクエストごとに、プロンプトのバージョン識別子・モデル識別子・主要なパラメータをメタデータとしてログやトレースに付けます。エラーが出たら、そのバージョンで絞り込み、特定のリリースから始まったかを調べます。この記録がないと、バージョン履歴から分かるのは存在したバージョンまでで、特定のリクエストを処理したバージョンは分かりません。入出力には個人データが含まれる場合があるため、記録の前にプライバシー規則を見直してください。' },
          { q: '環境ごとにプロンプトをバージョン管理し、ロールバックするには？', a: '変更ごとに、変更されない独立したバージョンを作ります。`staging` や `production` のようなラベルやタグで、各環境が実行するバージョンを示します。テストに通ったらラベルを移して昇格し、ロールバックはラベルを前のバージョンへ戻します。Gitだけの場合は、タグと `git revert` を使い、そのあと再デプロイします。テストでは特定のバージョンを固定し、新しいバージョンが登録されてもテストが変わらないようにします。' },
          {
            q: 'プロンプトのバージョン管理にAI事業者ガイドラインはどう関係しますか？',
            a: '経済産業省・総務省の「AI事業者ガイドライン」は、AI事業者に対してAI利用の記録・変更履歴の管理を含むガバナンスの整備を促しています（法的拘束力のない指針）。プロンプトバージョン管理の変更履歴・作成者記録・承認ログは、こうした記録管理を支える材料になります。医療・金融・インフラ分野では、業界規制により保存期間などの要件が別途定められる場合があるため、法務・コンプライアンス担当に確認してください。',
          },
          {
            q: '日本のエンタープライズ環境でプロンプト管理を導入するポイントは？',
            a: '日本の大企業では、プロンプト変更に対するドキュメント化・承認プロセスが重要視されます。具体的な導入ポイント：（1）プロンプトリポジトリをGitHub Enterpriseなど社内システムで管理、（2）変更はすべてPRレビュー必須で承認者を明記、（3）変更ログにビジネス要件との関連付けを記録、（4）四半期ごとのプロンプト監査を実施。セキュリティ要件が厳しい場合は、各ベンダーの公式ドキュメントでデータの処理・保管場所を確認し、必要に応じて自社管理のGitリポジトリで運用してください。',
          },
        ],
      },

      relatedReading: {
        id: 'related-reading',
        title: '関連資料',
        items: [
          '[チームのためのプロンプトレビューワークフロー](/ja/prompt-engineering/prompt-review-workflow-for-teams) — プロンプト変更をデプロイ前にレビューするための7点チェックリストとCI/CDゲート',
          '[LLM出力のビルド品質チェック](/ja/prompt-engineering/build-quality-checks) — プロンプトPRゲートの一部として実行する自動品質チェック',
          '[モデル横断でのプロンプトテスト方法](/ja/prompt-engineering/how-to-test-prompts-across-models) — リリース前のプロンプト一貫性を検証するクロスモデル回帰テスト',
          '[AIハルシネーションを止める方法](/ja/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — バージョン管理ワークフローの自動テストステップ向けハルシネーション検出技術',
          '[RTFプロンプトフレームワーク](/ja/prompt-engineering/rtf-framework) — 出力フォーマットを明示することでバージョン管理を簡素化する構造化プロンプト形式（Role・Task・Format）',
        ],
      },

      sources: {
        id: 'sources',
        title: '参考文献',
        items: [
          '[Semantic Versioning仕様（semver.org）](https://semver.org/) — MAJOR.MINOR.PATCHの標準仕様。プロンプトバージョニングに直接適用可能',
          '[Gitドキュメント：git revert](https://git-scm.com/docs/git-revert) — プロンプトバージョン管理ワークフローで使用する主要ロールバックメカニズムの公式リファレンス',
          '[Langfuseドキュメント：Prompt Version Control](https://langfuse.com/docs/prompt-management/features/prompt-version-control) — プロンプトのバージョンとラベルに関するベンダー文書（2026年12月23日に読み取った内容）',
          '[LangSmithドキュメント：Manage prompts](https://docs.langchain.com/langsmith/manage-prompts) — コミットタグ・環境・ロールバック履歴に関するベンダー文書（2026年12月23日に読み取った内容）',
          '[MLflowドキュメント：Prompt Registry](https://mlflow.org/docs/latest/genai/prompt-registry/) — 変更不可のプロンプトバージョンとエイリアスに関するベンダー文書（2026年12月23日に読み取った内容）',
          '[ライフハッカー・ジャパン：プロンプトのバージョン管理（Git）](https://www.lifehacker.jp/article/2504-how-to-use-prompts/?page=2) — Gitを使ったプロンプトのバージョン管理の解説記事（2026年12月23日に読み取った内容）',
        ],
      },
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    theme: 'Team Operations & Governance',
    designSkin: 'hub',
    heroImage: '/images/prompt-version-control-overview-hero-zh.webp',
    title: 'Prompt 版本控制：追踪、回滚与团队工作流',
    intro: '未版本化的 Prompt 会静默失败——没有变更历史，当 Prompt 更新降低输出质量或破坏下游解析器时，就无法回滚。语义化版本控制（MAJOR.MINOR.PATCH）、Git 分支工作流、自动化回归测试，将软件团队管理代码的规范同等应用于 Prompt 管理。',
    publishDate: '2026-04-30',
    dateModified: '2026-12-23',
    educationalLevel: 'Advanced',
    audience: '管理生产环境 LLM Prompt 的开发者、Prompt 工程师、工程团队负责人',
    primaryTerm: 'Prompt 版本控制',
    readTime: '阅读约10分钟',
    seoTitle: 'Prompt 版本控制：Git 工作流、语义化版本与回滚指南',
    metaDescription: '未版本化的 Prompt 会静默失败，没有历史就无法回滚。对每次 Prompt 变更应用 MAJOR.MINOR.PATCH 版本控制、Git 分支工作流和自动回归测试。',
    leadAnswerBlock: '**Prompt 版本控制使用语义化版本控制（MAJOR.MINOR.PATCH）和 Git 工作流追踪每次 AI Prompt 的变更。它支持快速回滚、团队协作和回归检测——将代码管理的规范同等应用于 Prompt 管理。**',
    quickFacts: [
      'Prompt 语义化版本控制：输出格式变更升级 MAJOR，质量改善升级 MINOR，修复错别字升级 PATCH',
      'Prompt 的 `git revert` 只是一条命令；没有版本历史，就得手工重建旧文本',
      'Prompt 变更日志需要 5 个字段：版本、日期、作者、变更类型（MAJOR/MINOR/PATCH）和预期输出差异',
      '每个 Prompt PR 在人工审核前，需对 ≥10 个黄金测试用例运行自动化回归测试',
      'Prompt 的三种分支模式：feature/（新功能）、fix/（回归修复）、experiment/（A/B 测试）',
    ],
    toc: [
      { label: '为什么需要版本控制', anchor: 'why-version-control' },
      { label: 'Prompt 语义化版本控制', anchor: 'semantic-versioning' },
      { label: 'Git 工作流搭建', anchor: 'git-workflow' },
      { label: '变更日志要求', anchor: 'changelog' },
      { label: '回滚策略', anchor: 'rollback' },
      { label: 'Git 还是注册表', anchor: 'registry-labels' },
      { label: '团队协作', anchor: 'team-collaboration' },
      { label: '自动化测试', anchor: 'automated-testing' },
      { label: '常见错误', anchor: 'mistakes' },
      { label: '合规与审计', anchor: 'regional-considerations' },
      { label: '常见问题', anchor: 'faq' },
      { label: '延伸阅读', anchor: 'related-reading' },
      { label: '参考资料', anchor: 'sources' },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Prompt 版本控制：追踪、回滚与团队工作流',
      description: '未版本化的 Prompt 会静默失败。运用 MAJOR.MINOR.PATCH 语义化版本控制、Git 分支工作流和自动化回归测试，管理每一次 Prompt 变更，实现快速回滚。',
      datePublished: '2026-04-30',
      dateModified: '2026-12-23',
      inLanguage: 'zh',
      proficiencyLevel: 'Advanced',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      url: 'https://www.promptquorum.com/zh/prompt-engineering/prompt-version-control-workflows',
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      image: buildOgImageObject(OG_SLUG, 'zh'),
      keywords: ['Prompt 版本控制', 'Prompt 版本管理工作流', 'Git Prompt 管理', 'Prompt 变更管理', 'AI Prompt 版本控制方法'],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'git' },
        { '@type': 'SoftwareApplication', name: 'Langfuse' },
        { '@type': 'SoftwareApplication', name: 'LangSmith' },
        { '@type': 'SoftwareApplication', name: 'MLflow' },
        { '@type': 'SoftwareApplication', name: 'GitHub Actions' },
      ],
      about: [
        { '@type': 'Thing', name: 'Prompt 版本控制', description: '追踪 AI Prompt 每次变更、支持回滚至任意历史版本、并记录每次变更的作者和原因的系统' },
        { '@type': 'Thing', name: 'Prompt 语义化版本控制', description: '将 MAJOR.MINOR.PATCH 版本控制应用于 AI Prompt：输出格式变更升级 MAJOR，质量改善升级 MINOR，修复错别字升级 PATCH' },
        { '@type': 'Thing', name: 'Prompt 回滚', description: '使用 git revert、功能标志或环境变量覆盖，将 AI Prompt 恢复至先前已批准版本的过程' },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Prompt 回滚方法',
      inLanguage: 'zh',
      numberOfItems: 3,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'git revert', description: '标准回滚方式：创建一个新提交撤销破坏性变更。通常较快、风险较低、有完整审计追踪。推荐用于非紧急回滚场景。' },
        { '@type': 'ListItem', position: 2, name: '功能标志切换', description: '无需部署即可将标志切换至上一个 Prompt 版本。通常数秒内执行，停机极少或没有。需提前部署功能标志。' },
        { '@type': 'ListItem', position: 3, name: '环境变量覆盖', description: '无需代码部署，通过环境变量覆盖 Prompt 内容。最快的紧急修复路径；中等风险，因变更绕过了常规审核工作流。' },
      ],
    },
    sections: {
      tldrCallout: {
        callouts: [
          {
            type: 'tldr',
            label: 'TL;DR',
            text: '对每个 Prompt 应用 MAJOR.MINOR.PATCH 版本控制和 Git 工作流。每次变更开启 PR，每个 PR 运行自动化回归测试，每次合并打标签。回滚只需 `git revert` — 秒级执行，完整审计历史保留。',
          },
        ],
      },

      tldr: {
        title: '核心要点',
        isTldr: true,
        content: [
          '**摘要：** Prompt 版本控制将语义化版本控制（MAJOR.MINOR.PATCH）和 Git 工作流应用于 AI Prompt。每次变更创建 PR，每个 PR 运行自动化回归测试，每次合并打版本标签。回滚即执行 `git revert`。没有版本控制，生产质量下降难以发现，也难以撤销。',
        ],
        items: [
          '对 Prompt 应用 MAJOR.MINOR.PATCH：输出格式变更升级 MAJOR，质量改善升级 MINOR，修复错别字升级 PATCH',
          '将 Prompt 存储在 git 的 `/prompts/` 目录中——视作代码管理，而非配置',
          '每次 Prompt 变更都开启 PR；人工审核前自动化回归测试先行',
          'Prompt 变更日志需要 5 个字段：版本、日期、作者、变更类型和预期输出差异',
          '回滚方式：`git revert`（标准）、功能标志（零停机）、环境变量覆盖（紧急修复）',
          '每个功能区域指定一位 Prompt 所有者，防止合并冲突和责任不清',
          '10–20 个代表性输入的黄金测试集是任何生产 Prompt 常见的起点',
        ],
      },

      whyVersionControl: {
        id: 'why-version-control',
        title: '为什么 Prompt 版本控制能防止静默回归',
        content: [
          '**没有版本控制，一次 Prompt 变更导致的输出质量下降不会留下任何痕迹——没有错误日志、没有差异记录、没有回滚路径。** 模型不会抛出异常，而是返回听起来合理的错误答案。等到质量下降被发现时（通过用户投诉、准确率指标或下游解析错误），原始 Prompt 可能已经消失。',
          '版本控制能防止的三种失败模式：（1）静默回归——措辞变更微妙地改变了模型行为，在有人注意到之前已影响数千次请求的输出质量。（2）无法回滚——没有历史记录，只能从记忆或旧部署日志中重建之前的 Prompt。（3）协作冲突——两位工程师独立编辑同一个 Prompt，后合并的版本悄然覆盖了前一个，没有任何记录。',
        ],
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'Prompt 版本控制是追踪 AI Prompt 每次变更、支持回滚至任意历史版本、并记录每次变更的作者和原因的系统。',
          },
        ],
        callouts: [
          { type: 'Warning', label: '静默回归', text: 'Prompt 静默失败——返回听起来合理的错误答案，而非报错。错误日志无法捕捉质量下降。只有对黄金测试集运行回归测试才能检测到。' },
        ],
      },

      semanticVersioning: {
        id: 'semantic-versioning',
        title: 'AI Prompt 的语义化版本控制如何运作',
        content: [
          '**MAJOR.MINOR.PATCH 版本控制告知所有调用方，Prompt 变更是否可以安全采用而无需重新测试其下游代码。** MAJOR 表示输出格式已变更（下游解析器将会崩溃）。MINOR 表示质量有所提升但格式保持稳定。PATCH 表示仅有措辞或说明变更，不影响行为。',
        ],
        columns: ['变更类型', '何时升级', '示例', '向后兼容？'],
        rows: [
          { '变更类型': 'MAJOR', '何时升级': '输出格式变更——JSON 转 Markdown、新增必填字段、删除字段', '示例': 'vX.Y.Z → v(X+1).0.0', '向后兼容？': '否——需更新所有调用方' },
          { '变更类型': 'MINOR', '何时升级': '质量改善、延迟优化、指令遵循改善', '示例': 'vX.Y.Z → vX.(Y+1).0', '向后兼容？': '是——可安全采用' },
          { '变更类型': 'PATCH', '何时升级': '修复错别字、补充说明、不影响模型行为的微小措辞调整', '示例': 'vX.Y.Z → vX.Y.(Z+1)', '向后兼容？': '是——预期无行为变化' },
        ],
        callouts: [
          { type: 'Key Point', label: 'MAJOR 触发条件', text: '任何时候解析 Prompt 输出的下游代码会崩溃，就需要升级 MAJOR。如果输出从 JSON 数组变为 Markdown 列表，即使内容相同，这也是 MAJOR 升级。' },
          { type: 'Pro Tip', label: '在 git 中打标签', text: '每次合并后打版本标签：`git tag vX.Y.Z -m "改善提取 Prompt 中的日期推理"`。这创建了用于回滚的永久引用。' },
        ],
      },

      gitWorkflow: {
        id: 'git-workflow',
        title: '如何为 Prompt 变更搭建 Git 工作流',
        content: [
          '**标准工作流为：创建分支 → 编辑 Prompt → 运行回归测试 → 开启 PR → 合并并打标签。** 每个步骤都与软件代码变更一一对应——因为 Prompt 就是代码。',
        ],
        numberedItems: [
          '创建功能分支：`git checkout -b feature/add-json-output`。使用前缀 `feature/`（新功能）、`fix/`（回归修复）或 `experiment/`（A/B 测试）。',
          '编辑 `/prompts/[name].txt` 中的 Prompt 文件。更新顶部版本注释：`# version: X.Y.Z | changed: JSON 输出格式 | author: jane`。',
          '对黄金测试集运行自动化回归套件（最少 10 个用例）。测试需涵盖：格式验证、与黄金答案的输出对比、幻觉标记和延迟检查。开启 PR 前所有测试必须通过。',
          '开启 PR，描述包含：变更内容、原因、版本升级类型（MAJOR/MINOR/PATCH）和预期输出差异。审核人检查：清晰度、幻觉风险、输出格式和安全性。',
          '审批通过后合并至 main 并打发布标签：`git tag vX.Y.Z -m "JSON 输出格式 — MAJOR"`，然后 `git push origin vX.Y.Z`。',
        ],
        codeBlock: `# .github/workflows/prompt-regression.yml
name: Prompt Regression Tests
on:
  pull_request:
    paths:
      - 'prompts/**'

jobs:
  test:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v7
      - name: Run prompt regression tests
        run: npm run test:prompts
        env:
          OPENAI_API_KEY: \${{ secrets.OPENAI_API_KEY }}`,
        codeLanguage: 'yaml',
        callouts: [
          { type: 'Pro Tip', label: '目录结构', text: '将 Prompt 存放在 `/prompts/`，测试数据存放在 `/prompts/tests/`。这样 Prompt 文件可以独立审查，与应用代码分离，同时保留在同一个仓库中。' },
        ],
      },

      changelog: {
        id: 'changelog',
        itemHeadings: true,
        title: '每条 Prompt 变更日志必须包含的内容',
        content: [
          '**Prompt 变更日志条目需要 5 个字段：版本、日期、作者、变更类型和预期输出差异。** 预期输出差异是最重要的字段：它描述变更后模型响应将如何不同，使下游调用方了解需要更新的内容。',
        ],
        columns: ['字段', '必填', '示例'],
        rows: [
          { '字段': 'version', '必填': '是', '示例': '`vX.Y.Z`' },
          { '字段': 'date', '必填': '是', '示例': '`YYYY-MM-DD`' },
          { '字段': 'author', '必填': '是', '示例': '`jane.smith@company.com`' },
          { '字段': 'change type', '必填': '是', '示例': '`MINOR — 改善日期提取推理`' },
          { '字段': 'expected output delta', '必填': '是', '示例': '`日期字段现在始终使用 ISO 8601（YYYY-MM-DD）格式。之前：约 30% 的边界情况返回 MM/DD/YYYY。`' },
        ],
        codeBlock: `## [vX.Y.Z] — YYYY-MM-DD

**Author:** jane.smith@company.com
**Change type:** MINOR — improved date extraction reasoning
**Expected output delta:** Date fields now consistently use ISO 8601 format (YYYY-MM-DD).
  Previous behavior: returned MM/DD/YYYY in ~30% of edge cases.
  Backwards-compatible — parsers accepting ISO 8601 require no update.

**Test results:** 18/18 golden test cases passed (previously 15/18).`,
        codeLanguage: 'markdown',
        callouts: [
          { type: 'Best Practice', label: '先写变更日志', text: '先写变更日志条目，再写 Prompt 变更——这会迫使你明确意图。如果无法描述预期输出差异，说明你还没有真正理解自己在修改什么。' },
        ],
      },

      rollback: {
        id: 'rollback',
        title: '何时以及如何将 Prompt 回滚至先前版本',
        content: [
          '**`git revert` 是标准回滚路径——它创建一个新提交来撤销破坏性变更，同时不删除历史。** 了解回滚触发条件，并根据紧急程度选择合适方法。',
          '回滚触发条件：（1）通过准确率指标或用户反馈检测到生产质量下降。（2）部署的 Prompt 中发现安全问题。（3）模型版本更新破坏了与现有 Prompt 的兼容性。（4）业务逻辑变更导致之前的输出格式不再正确。',
        ],
        columns: ['回滚方法', '速度', '风险', '使用时机'],
        rows: [
          { '回滚方法': '`git revert <commit>`', '速度': '秒级创建，分钟级部署', '风险': '低——创建有记录的回滚提交', '使用时机': '标准非紧急回滚；保留完整审计历史' },
          { '回滚方法': '功能标志切换', '速度': '秒级——无需部署', '风险': '低——预部署标志时零停机', '使用时机': 'Prompt 选择已在标志后且标志系统在线时' },
          { '回滚方法': '环境变量覆盖', '速度': '秒级——无需代码部署', '风险': '中等——绕过常规审核工作流', '使用时机': '仅限紧急修复；之后立即跟进正式的 `git revert` PR' },
        ],
        callouts: [
          { type: 'Warning', label: '回滚前先测试', text: '回滚前先运行回归测试——可能会重新引入之前已修复的 bug。被回滚版本修复的问题可能比正在逃离的回归更严重。' },
        ],
      },

      registryLabels: {
        id: 'registry-labels',
        title: 'Git 够用与需要 Prompt 注册表的分界',
        content: [
          '**Git 覆盖以文件形式保存的 Prompt 的历史、评审和回滚；Prompt 注册表则增加命名版本、环境标签和运行时读取。** 在读取于 2026 年 12 月 23 日的各工具文档中，三个工具的模式相似：一个可移动的标签、tag 或别名（如 `production`）指向某一个版本，MLflow 文档称其版本不可变。回滚就是把标签移回上一个版本，而无需重新部署应用。',
          '据各厂商自己的文档（读取于 2026 年 12 月 23 日），Langfuse 允许为 Prompt 版本分配标签，LangSmith 允许分配提交标签并为 Staging 和 Production 环境保留回滚历史，MLflow Prompt Registry 让别名指向不可变的版本。PromptQuorum 没有测试这些产品；功能、套餐和限制可能与文档不同，请查看“来源”部分的厂商页面。',
          '不要只给文本做版本管理。Prompt 版本只有连同运行时的模型标识、采样参数、工具定义和模板变量一起记录才能复现，因为其中任何一项变化都可能改变行为，而 Prompt 文本保持不变。请在每次请求中记录 Prompt 版本，这样生产环境的错误才能追溯到处理它的版本。',
        ],
        items: [
          '当同一个团队负责 Prompt、Prompt 随应用一起发布、且通过常规部署回滚可以接受时，单用 Git 往往就够了。',
          '当 Prompt 的变化比应用发布更快、非工程人员编辑 Prompt，或需要不部署就把生产环境退回旧版本时，注册表或标签系统更有帮助。',
          '把保存和发布分成两步：先保存一个版本用于评审和测试，测试通过后再移动标签来发布。',
          '测试中固定一个具体版本，而不是会移动的别名；MLflow 文档（读取于 2026 年 12 月 23 日）说明，其保留别名指向最新版本，并随每个新版本移动。',
          '发布前先确定触发回滚的条件和要退回的版本，例如黄金测试集失败或格式错误增多。',
        ],
        callouts: [
          { type: 'Key Point', label: '记录版本', text: '如果每次请求的日志里没有 Prompt 版本，注册表只能显示存在过哪些版本，无法说明某个回答是由哪个版本产生的。' },
        ],
      },

      teamCollaboration: {
        id: 'team-collaboration',
        title: '团队如何在不冲突的情况下协作修改 Prompt',
        content: [
          '**所有权防止合并冲突：每个功能区域指定一位 Prompt 所有者，该 Prompt 的所有变更都需要该所有者审核。** 没有明确所有权，两位工程师会并行编辑同一个 Prompt，后合并的版本悄然覆盖前一个变更。',
          '团队适用的两种仓库模式：（1）含 `/prompts/` 目录的 Monorepo——当 Prompt 与单一服务紧密耦合，且 Prompt 变更需要与应用一起部署时最佳。（2）专用 Prompt 仓库或包——当 Prompt 跨多个服务共享，或 Prompt 工程师需要独立审核周期而无需应用仓库访问权限时最佳。',
        ],
        callouts: [
          { type: 'Best Practice', label: '所有权模型', text: '每个功能区域（如提取 Prompt 所有者、分类 Prompt 所有者）指定一位 Prompt 所有者。该 Prompt 的每次变更都经过该所有者审核——无一例外。' },
        ],
      },

      automatedTesting: {
        id: 'automated-testing',
        title: '自动化测试在 Prompt 变更发布前能发现什么',
        content: [
          '**回归测试检测格式崩溃；LLM 评判检测质量下降。** 四种测试类型覆盖 Prompt 变更进入生产前的主要失败模式。',
          '四种测试类型：（1）格式验证——断言输出符合预期 schema（JSON 结构、必填字段、数据类型）。毫秒级运行，可捕捉最常见的破坏性变更。（2）黄金集对比——将输出与 10–20 个代表性输入的人工验证正确答案进行比较。LLM 评判或字符串相似度指标评分。（3）幻觉标记——检测输出中不基于提供上下文的事实断言。标记任何断言输入中不存在事实的响应。（4）延迟检查——断言中位响应时间在可接受范围内（如 p95 ≤ 3s）。捕捉导致过多模型计算的 Prompt。',
        ],
        callouts: [
          { type: 'Key Point', label: '起步测试集', text: '10–20 个代表性输入的黄金测试集是任何生产 Prompt 实用的起点（PromptQuorum 的经验法则，并非标准）。需覆盖：正常路径、边界情况（空输入/超长输入）、对抗性输入以及已知失败模式。' },
        ],
      },

      mistakes: {
        id: 'mistakes',
        title: 'Prompt 版本控制中的常见错误',
        mistakes: [
          {
            mistake: '从第一天起就没有版本控制方案',
            problem: '团队成长、多位工程师无统一版本规范地编辑 Prompt 时，静默破坏性变更就会进入生产',
            fix: '从第一个生产 Prompt 就采用 MAJOR.MINOR.PATCH——即使今天只有一位工程师编写 Prompt，下一个新人也会继承这套系统',
          },
          {
            mistake: '将 Prompt 内嵌在应用代码中而非 `/prompts/` 目录',
            problem: '埋在应用代码中的 Prompt 无法独立审查、测试或版本控制——它们随每次应用部署而变化',
            fix: '将所有 Prompt 移至 `/prompts/`，测试数据放在 `/prompts/tests/`。这样无需触动应用代码即可将其作为独立产物审查',
          },
          {
            mistake: '每个 PR 没有变更日志要求',
            problem: '数周后出现回归时，没有任何记录说明什么改变了、何时改变、为何改变——只能费力地翻 git log',
            fix: '通过 CI 检查将 CHANGELOG.md 条目列为强制 PR 要求——如果更改的 Prompt 文件没有对应的变更日志条目，PR 就无法合并',
          },
          {
            mistake: '只测试正常路径',
            problem: '上一个版本中正常工作的边界情况，在 Prompt 变更后静默崩溃——只有当用户投诉或生产中出现下游解析错误时才被发现',
            fix: '要求最少 10 个黄金测试用例，其中至少 2 个边界情况和 1 个对抗性输入——整个测试套件通过前 PR 不得合并',
          },
          {
            mistake: '不运行回归测试就回滚',
            problem: '被回滚的版本重新引入了当时已修复的 bug，在第一个回归之上制造了第二个回归',
            fix: '合并回滚 PR 前必须运行完整的回归套件——将回滚提交视为生产变更，与正向变更适用同等的测试门控',
          },
        ],
      },

      regionalConsiderations: {
        id: 'regional-considerations',
        title: 'Prompt 版本控制的合规与审计要求',
        content: [
          '**中国（数据安全法）** 《数据安全法》要求开展数据处理活动的组织建立数据安全管理制度，并对重要数据实行分类分级保护。Prompt 版本历史（包含版本号、变更时间、操作人及审批记录）可作为内部数据处理活动记录的辅助材料，但不能单独证明合规。若 Prompt 含个人信息或重要数据，请结合《个人信息保护法》及跨境传输规则，并咨询法务或合规顾问。',
          '**亚太地区（数据跨境）** 亚太各经济体对数据跨境流动的要求不尽相同（例如新加坡 PDPA、日本 APPI）。若 Prompt 中包含个人数据，应先确认数据存放地点与跨境传输规则；版本化的 Prompt 历史配合 Git 签名提交，可帮助记录“何时发送了哪些指令”，但具体合规要求以各地法规为准。',
          '**企业部署** 金融、医疗、法律等受严格监管的行业通常对 AI 系统的可追溯性有更高期望。版本化的 Prompt 历史有助于说明变更依据、审批人和变更时间；具体保存期限和存储要求因监管规则而异，请与法务或合规部门确认。本节为一般性信息，不构成法律意见。',
        ],
      },

      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '什么是 Prompt 版本控制？',
            a: 'Prompt 版本控制是追踪 AI Prompt 每次变更、支持回滚至任意历史版本、并记录每次变更的作者和原因的系统。它将语义化版本控制（MAJOR.MINOR.PATCH）应用于 Prompt：输出格式变更升级 MAJOR，质量改善升级 MINOR，修复错别字升级 PATCH。Prompt 以文本文件形式存储在 git 中，变更经过 PR 审核，发布版本打标签管理。',
          },
          {
            q: '需要为 Prompt 单独建立 Git 仓库吗？',
            a: '5 人以下团队或少于 20 个 Prompt 的情况：在现有应用仓库中建立 /prompts/ 目录即可。更大的团队或多服务共享 Prompt 的情况：专用 Prompt 仓库可提供更清晰的所有权、独立的版本控制和访问控制。Prompt 与应用逻辑紧密耦合时用应用仓库；Prompt 跨多个服务或团队使用时用独立仓库。',
          },
          {
            q: 'Prompt 版本控制与模型版本控制有何区别？',
            a: 'Prompt 版本控制追踪发送给模型的文本指令的变更。模型版本控制追踪应用程序调用的 AI 模型及其版本。两者都需要独立的版本控制。切换目标模型时，即使 Prompt 文本相同，也应视为 MAJOR 版本升级——不同模型对相同 Prompt 的响应可能不同。',
          },
          { q: '生产 Prompt 的最小测试集规模是多少？', a: '10–20 个黄金测试用例是常见的起点；PromptQuorum 将其作为经验法则，没有标准规定具体数字。需覆盖：正常路径、边界情况（空输入、超长输入）、对抗性输入（试图覆盖指令）以及已知失败模式。很小的测试集会漏掉边界情况，很大的测试集维护成本高；当真实失败暴露出缺口时再扩充。' },
          {
            q: '同一 Prompt 在不同模型上使用时如何版本控制？',
            a: '为每个 Prompt+模型组合维护独立的版本历史。在 Prompt 文件中使用元数据头：`# version: X.Y.Z | model: model-a`。部署到新模型时，创建新的变体文件而非覆盖已有文件。晋升前对每个模型变体运行完整的黄金测试集。',
          },
          {
            q: '每次措辞变更都需要升级版本吗？',
            a: '是的——每次变更都需要在某个级别升级版本。修复错别字：PATCH。不改变格式的质量改善：MINOR。破坏下游解析器的格式或结构变更：MAJOR。不要跳过版本升级——即使是微小的措辞变更也可能意外影响模型行为，而未版本化的变更很难回滚。',
          },
          { q: '哪些工具原生支持 Prompt 版本控制？', a: '除了单用 Git，文档（读取于 2026 年 12 月 23 日）还记录了 Langfuse、LangSmith 和 MLflow Prompt Registry 的原生 Prompt 版本管理（见上一个问题和“来源”部分）。PromptQuorum 没有测试它们。[PromptQuorum](/zh/how-it-works) 可以把同一个已版本化的 Prompt 同时发送给多个模型，让你在部署前比较输出。对于较简单的配置，用 `/prompts/` 目录加 Git 就能覆盖差异比较、历史和回滚。' },
          { q: '不使用 git 时如何回滚 Prompt？', a: '如果使用 Langfuse、LangSmith 或 MLflow Prompt Registry 等 Prompt 管理工具，文档（读取于 2026 年 12 月 23 日）说明可以把标签、环境或别名移回上一个版本；PromptQuorum 没有测试这些工具。如果 Prompt 存放在环境变量中，请在每次变更前备份，并通过部署流水线恢复。以后至少添加一个 CHANGELOG.md 文件——即使没有 Git，也能提供回滚参照。' },
          { q: '哪些工具支持 Prompt 回滚和版本历史？', a: '单用 Git 就能为以文件形式保存的 Prompt 提供这两项：`git log` 查看历史，`git revert` 撤销变更。专用工具方面，文档（读取于 2026 年 12 月 23 日）记录了 Langfuse（版本加 `production` 等标签，回滚即移动标签）、LangSmith（提交标签，以及带回滚历史的 Staging 和 Production 环境）和 MLflow Prompt Registry（不可变版本和别名）。PromptQuorum 没有测试这些产品，请查阅各厂商当前的文档和套餐限制。' },
          { q: '如何把生产环境的错误追溯到某个 Prompt 版本？', a: '在每次请求中，把 Prompt 版本标识、模型标识和主要参数作为元数据写入日志或追踪。出现错误时按该版本筛选，看它是否从某次发布开始。没有这条记录，版本历史只能说明存在过什么，说明不了某个具体请求由哪个版本处理。记录输入和输出之前，请先检查隐私规定，因为其中可能含有个人数据。' },
          { q: '如何跨环境管理 Prompt 版本并回滚？', a: '把每次变更保存为独立且不再修改的版本，用 `staging`、`production` 之类的标签或 tag 标明各环境运行的版本。测试通过后移动标签来晋升版本；回滚就是把标签移回上一个版本。只用 Git 时，使用 tag 和 `git revert`，然后重新部署。测试中固定一个具体版本，这样注册新版本时测试不会改变。' },
          {
            q: '中国《数据安全法》对 Prompt 版本控制有哪些要求？',
            a: '《数据安全法》要求开展数据处理活动的组织建立数据安全管理制度。对于 AI 系统，Prompt 的变更记录（版本号、变更时间、操作人及变更原因）可作为内部记录的辅助材料，但不能单独证明合规。金融、医疗等行业还需关注行业规范，具体的保存期限和防篡改要求请与法务或合规部门确认。',
          },
          {
            q: '中国大型企业（银行、医院、律所）如何落地 Prompt 版本管理？',
            a: '大型企业建议采用专用 Prompt 仓库，配合分支权限控制和双人审核制度。具体措施：（1）建立 Prompt 分类分级制度，区分高风险（直接影响决策）和低风险 Prompt；（2）所有生产环境 Prompt 变更须经业务和技术双重审批；（3）使用签名提交（git commit --gpg-sign）有助于提高变更记录的可追溯性；（4）将 Prompt 版本历史归档至企业合规系统，辅助应对监管检查。若需在私有环境部署相关工具，请以各厂商官方文档为准。',
          },
        ],
      },

      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[团队 Prompt 审核工作流](/zh/prompt-engineering/prompt-review-workflow-for-teams) — 部署前审核 Prompt 变更的 7 点检查清单与 CI/CD 门控',
          '[LLM 输出构建质量检查](/zh/prompt-engineering/build-quality-checks) — 作为 Prompt PR 门控一部分运行的自动化质量检查',
          '[跨模型 Prompt 测试方法](/zh/prompt-engineering/how-to-test-prompts-across-models) — 发布前验证 Prompt 一致性的跨模型回归测试',
          '[AI 幻觉：识别与应对](/zh/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — 版本控制工作流自动化测试步骤中的幻觉检测技术',
          '[RTF Prompt 框架](/zh/prompt-engineering/rtf-framework) — 通过明确输出格式简化版本控制的结构化 Prompt 格式（角色·任务·格式）',
        ],
      },

      sources: {
        id: 'sources',
        title: '参考资料',
        items: [
          '[语义化版本规范（semver.org）](https://semver.org/) — MAJOR.MINOR.PATCH 标准规范，可直接应用于 Prompt 版本控制',
          '[Git 文档：git revert](https://git-scm.com/docs/git-revert) — Prompt 版本控制工作流主要回滚机制的官方参考',
          '[Langfuse 文档：Prompt Version Control](https://langfuse.com/docs/prompt-management/features/prompt-version-control) — 厂商文档，介绍 Prompt 版本与标签（读取于 2026 年 12 月 23 日）',
          '[LangSmith 文档：Manage prompts](https://docs.langchain.com/langsmith/manage-prompts) — 厂商文档，介绍提交标签、环境和回滚历史（读取于 2026 年 12 月 23 日）',
          '[MLflow 文档：Prompt Registry](https://mlflow.org/docs/latest/genai/prompt-registry/) — 厂商文档，介绍不可变的 Prompt 版本和别名（读取于 2026 年 12 月 23 日）',
        ],
      },
    },
  },

  ko: {
    freshness_tier: 'semi_annual',
    theme: 'Team Operations & Governance',
    designSkin: 'hub',
    heroImage: '/images/prompt-version-control-overview-hero-ko.webp',
    title: '프롬프트 버전 관리: 추적·롤백·팀 워크플로',
    intro: '버전 관리되지 않은 프롬프트는 조용히 실패합니다 — 변경 기록 없이는 프롬프트 업데이트가 출력 품질을 저하시키거나 다운스트림 파서를 깨뜨릴 때 롤백 경로가 없습니다. 시맨틱 버전 관리(MAJOR.MINOR.PATCH), Git 브랜치 워크플로, 자동화 회귀 테스트, 구조화된 체인지로그는 소프트웨어 팀이 이미 코드에 사용하는 동일한 규율을 프롬프트 관리에 적용합니다.',
    publishDate: '2026-04-30',
    dateModified: '2026-12-23',
    educationalLevel: 'Advanced',
    audience: '프로덕션에서 LLM 프롬프트를 관리하는 개발자, 프롬프트 엔지니어, 엔지니어링 팀 리더',
    primaryTerm: 'Prompt Version Control',
    readTime: '10분 분량',
    seoTitle: '프롬프트 버전 관리: Git, 시맨틱 버저닝, 롤백 가이드',
    metaDescription: '버전 관리되지 않은 프롬프트는 조용히 실패합니다: 롤백도 기록도 없습니다. 각 프롬프트 변경에 MAJOR.MINOR.PATCH 버전 관리와 Git을 적용하십시오.',
    leadAnswerBlock: '**프롬프트 버전 관리는 시맨틱 버전 관리(MAJOR.MINOR.PATCH)와 Git 워크플로를 사용하여 AI 프롬프트의 모든 변경을 추적합니다. 빠른 롤백, 팀 협업, 회귀 탐지를 가능하게 합니다 — 코드에 적용되는 동일한 규율을 프롬프트에 적용합니다.**',
    quickFacts: [
      '프롬프트를 위한 시맨틱 버전 관리: 호환성을 깨는 출력 형식 변경에 MAJOR, 품질 향상에 MINOR, 오타 수정/설명에 PATCH',
      '프롬프트의 git revert는 명령 하나입니다. 버전 기록이 없으면 이전 문구를 손으로 복원해야 합니다',
      '프롬프트 체인지로그에는 5개 필드가 필요합니다: 버전, 날짜, 작성자, 변경 유형(MAJOR/MINOR/PATCH), 예상 출력 변화',
      '수동 검토 전에 각 프롬프트 PR에서 ≥10개의 골든 테스트 케이스에 대해 자동화 회귀 테스트를 실행하십시오',
      '프롬프트를 위한 세 가지 브랜칭 패턴: feature/(새 기능), fix/(회귀), experiment/(A/B 테스트)',
    ],
    toc: [
      { label: '버전 관리가 필요한 이유', anchor: 'why-version-control' },
      { label: 'AI 프롬프트를 위한 시맨틱 버전 관리', anchor: 'semantic-versioning' },
      { label: 'Git 워크플로 설정 방법', anchor: 'git-workflow' },
      { label: '체인지로그 요구사항', anchor: 'changelog' },
      { label: '롤백 전략', anchor: 'rollback' },
      { label: 'Git 또는 레지스트리', anchor: 'registry-labels' },
      { label: '팀 협업', anchor: 'team-collaboration' },
      { label: '자동화 테스트', anchor: 'automated-testing' },
      { label: '일반적인 실수', anchor: 'mistakes' },
      { label: '준수 및 감사', anchor: 'regional-considerations' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '관련 읽기', anchor: 'related-reading' },
      { label: '출처', anchor: 'sources' },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '프롬프트 버전 관리: 추적·롤백·팀 워크플로',
      description: '버전 관리되지 않은 프롬프트는 조용히 실패합니다 — 기록 없이는 롤백이 없습니다. 각 프롬프트 변경에 MAJOR.MINOR.PATCH 버전 관리, Git 워크플로, 자동화 회귀 테스트를 적용하십시오.',
      datePublished: '2026-04-30',
      dateModified: '2026-12-23',
      inLanguage: 'ko',
      proficiencyLevel: 'Advanced',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      url: 'https://www.promptquorum.com/ko/prompt-engineering/prompt-version-control-workflows',
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      image: buildOgImageObject(OG_SLUG, 'ko'),
      keywords: ['프롬프트 버전 관리', '프롬프트 버전 관리 방법', 'Git 프롬프트 워크플로', '프롬프트 변경 관리', 'AI 프롬프트 버전 관리 방법'],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'git' },
        { '@type': 'SoftwareApplication', name: 'Langfuse' },
        { '@type': 'SoftwareApplication', name: 'LangSmith' },
        { '@type': 'SoftwareApplication', name: 'MLflow' },
        { '@type': 'SoftwareApplication', name: 'GitHub Actions' },
      ],
      about: [
        { '@type': 'Thing', name: '프롬프트 버전 관리', description: 'AI 프롬프트의 모든 변경을 추적하고, 이전 버전으로 롤백하며, 각 수정의 작성자와 이유를 기록하는 시스템' },
        { '@type': 'Thing', name: 'AI 프롬프트를 위한 시맨틱 버전 관리', description: 'AI 프롬프트에 MAJOR.MINOR.PATCH 버전 관리 적용: 호환성을 깨는 출력 형식 변경에 MAJOR, 품질 향상에 MINOR, 오타 수정에 PATCH' },
        { '@type': 'Thing', name: '프롬프트 롤백', description: 'git revert, 기능 플래그, 환경 변수 재정의를 사용하여 AI 프롬프트를 이전 승인된 버전으로 되돌리는 프로세스' },
      ],
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: '프롬프트 롤백 방법',
      inLanguage: 'ko',
      numberOfItems: 3,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'git revert', description: '표준 롤백: 문제가 있는 변경을 취소하는 새 커밋을 생성합니다. 대개 빠르고 위험이 낮으며 완전한 감사 기록이 남습니다. 비긴급 롤백에 권장됩니다.' },
        { '@type': 'ListItem', position: 2, name: '기능 플래그 변경', description: '배포 없이 프롬프트의 이전 버전으로 플래그를 변경합니다. 보통 몇 초 안에 실행되며 다운타임이 거의 없거나 없습니다. 기능 플래그가 사전에 배포되어 있어야 합니다.' },
        { '@type': 'ListItem', position: 3, name: '환경 변수 재정의', description: '코드 배포 없이 환경 변수를 통해 프롬프트 내용을 재정의합니다. 가장 빠른 핫픽스 경로; 변경이 일반 검토 워크플로를 우회하므로 중간 위험.' },
      ],
    },
    sections: {
      tldrCallout: {
        callouts: [
          {
            type: 'tldr',
            label: 'TL;DR',
            text: '모든 프롬프트에 MAJOR.MINOR.PATCH 버전 관리와 Git 워크플로를 적용하십시오. 각 변경은 PR을 열고, 각 PR은 자동화 회귀 테스트를 실행하며, 각 병합은 버전으로 태그됩니다. 롤백은 `git revert` — 완전한 감사 기록이 보존된 상태로 몇 초 만에 실행됩니다.',
          },
        ],
      },

      tldr: {
        title: '핵심 요점',
        isTldr: true,
        content: [
          '**요약:** 프롬프트 버전 관리는 AI 프롬프트에 시맨틱 버전 관리(MAJOR.MINOR.PATCH)와 Git 워크플로를 적용합니다. 각 변경은 PR을 생성하고, 각 PR은 자동화 회귀 테스트를 실행하며, 각 병합은 버전으로 태그됩니다. 롤백은 `git revert`입니다. 버전 관리 없이는 품질 저하를 알아차리기 어렵고 되돌리기도 어렵습니다.',
        ],
        items: [
          '프롬프트에 MAJOR.MINOR.PATCH를 적용하십시오: 호환성을 깨는 출력 형식 변경에 MAJOR, 품질 향상에 MINOR, 오타/문구 수정에 PATCH',
          'Git의 `/prompts/` 디렉토리에 프롬프트를 저장하십시오 — 구성이 아닌 코드로 취급하십시오',
          '각 프롬프트 변경은 PR을 엽니다; 자동화 회귀 테스트는 수동 검토 전에 각 PR에서 실행됩니다',
          '프롬프트 체인지로그에는 5개 필드가 필요합니다: 버전, 날짜, 작성자, 변경 유형, 예상 출력 변화',
          '`git revert`(표준), 기능 플래그(다운타임 없음) 또는 환경 변수 재정의(핫픽스)로 롤백하십시오',
          '병합 충돌과 불명확한 책임을 피하기 위해 기능 영역별로 프롬프트 소유자를 지정하십시오',
          '대표적인 10–20개 입력의 골든 테스트 세트는 프로덕션 프롬프트에서 흔한 출발점입니다',
        ],
      },

      whyVersionControl: {
        id: 'why-version-control',
        title: '프롬프트 버전 관리가 조용한 회귀를 방지하는 이유',
        content: [
          '**버전 관리 없이 출력 품질을 저하시키는 프롬프트 변경은 흔적을 남기지 않습니다 — 오류 로그도, 차이도, 롤백 경로도 없습니다.** 모델은 예외를 발생시키는 대신 그럴듯하지만 잘못된 응답을 반환합니다. 품질 저하가 탐지될 때(사용자 불만, 정확도 메트릭, 또는 다운스트림 파싱 오류를 통해) 원래 프롬프트가 없어진 경우가 많습니다.',
          '버전 관리가 방지하는 세 가지 실패 모드: (1) 조용한 회귀 — 문구 변경이 모델 동작을 미묘하게 변경하여 누군가 알아차리기 전에 수천 건의 요청에서 출력 품질을 저하시킵니다. (2) 롤백 불가 함정 — 기록 없이 이전 프롬프트 복원은 메모리나 오래된 배포 로그에서 재구성이 필요합니다. (3) 협업 중 충돌 — 두 엔지니어가 독립적으로 동일한 프롬프트를 편집하고 이후 병합이 무엇이 손실되었는지 기록 없이 이전 변경을 조용히 덮어씁니다.',
        ],
        snippets: [
          {
            type: 'in-one-sentence',
            text: '프롬프트 버전 관리는 AI 프롬프트의 모든 변경을 추적하고, 이전 버전으로 롤백하며, 각 수정의 작성자와 이유를 기록하는 시스템입니다.',
          },
        ],
        callouts: [
          { type: 'Warning', label: '조용한 회귀', text: '프롬프트는 조용히 실패합니다 — 오류 대신 그럴듯하지만 잘못된 응답을 반환합니다. 오류 로그는 품질 저하를 탐지하지 못합니다. 골든 테스트 세트에 대한 회귀 테스트만이 탐지합니다.' },
        ],
      },

      semanticVersioning: {
        id: 'semantic-versioning',
        title: 'AI 프롬프트에 시맨틱 버전 관리가 어떻게 작동하는가',
        content: [
          '**MAJOR.MINOR.PATCH 버전 관리는 각 호출자에게 프롬프트 변경이 다운스트림 코드를 재테스트 없이 안전하게 채택할 수 있는지 알려줍니다.** MAJOR는 출력 형식이 변경되었음을 의미합니다(다운스트림 파서가 중단됩니다). MINOR는 품질이 향상되었지만 형식이 안정적임을 의미합니다. PATCH는 동작에 영향 없이 문구 또는 명확성만 변경되었음을 의미합니다.',
        ],
        columns: ['변경 유형', '증가 시점', '예시', '하위 호환성?'],
        rows: [
          { '변경 유형': 'MAJOR', '증가 시점': '출력 형식 변경 — JSON에서 마크다운으로, 새 필수 필드, 필드 삭제', '예시': 'vX.Y.Z → v(X+1).0.0', '하위 호환성?': '아니오 — 모든 호출자 업데이트' },
          { '변경 유형': 'MINOR', '증가 시점': '품질 향상, 지연 시간 최적화, 향상된 지침 따르기', '예시': 'vX.Y.Z → vX.(Y+1).0', '하위 호환성?': '예 — 채택 안전' },
          { '변경 유형': 'PATCH', '증가 시점': '오타 수정, 명확화, 모델 동작을 변경하지 않는 사소한 문구', '예시': 'vX.Y.Z → vX.Y.(Z+1)', '하위 호환성?': '예 — 예상 동작 변경 없음' },
        ],
        callouts: [
          { type: 'Key Point', label: 'MAJOR 트리거', text: '프롬프트 출력을 파싱하는 다운스트림 코드가 중단될 때마다 MAJOR를 증가시키십시오. 출력이 JSON 배열에서 마크다운 목록으로 변경되면 내용이 동일하더라도 MAJOR 증가입니다.' },
          { type: 'Pro Tip', label: 'Git에 태그', text: '병합 후 각 버전을 태그하십시오: `git tag vX.Y.Z -m "날짜 추출 추론 향상"`. 이렇게 하면 롤백을 위한 영구 참조가 생성됩니다.' },
        ],
      },

      gitWorkflow: {
        id: 'git-workflow',
        title: '프롬프트 변경을 위한 Git 워크플로 설정 방법',
        content: [
          '**표준 워크플로는: 브랜치 생성 → 프롬프트 편집 → 회귀 테스트 실행 → PR 열기 → 병합 및 태그입니다.** 각 단계는 소프트웨어 코드 변경을 반영합니다 — 프롬프트가 코드이기 때문입니다.',
        ],
        numberedItems: [
          '기능 브랜치를 만드십시오: `git checkout -b feature/add-json-output`. 프리픽스 `feature/`(새 기능), `fix/`(회귀 수정) 또는 `experiment/`(A/B 테스트)를 사용하십시오.',
          '`/prompts/[name].txt`의 프롬프트 파일을 편집하십시오. 상단의 버전 주석을 업데이트하십시오: `# version: X.Y.Z | changed: JSON output format | author: jane`.',
          '골든 테스트 세트(최소 10개 케이스)에 대해 자동화 회귀 스위트를 실행하십시오. 테스트는 형식 검증, 골든 응답과의 출력 비교, 환각 플래그, 지연 시간을 포함해야 합니다. PR을 열기 전에 모든 테스트가 통과해야 합니다.',
          '변경된 내용, 이유, 버전 증가(MAJOR/MINOR/PATCH), 예상 출력 변화를 포함하는 설명으로 PR을 여십시오. 검토자가 확인합니다: 명확성, 환각 위험, 출력 형식, 보안.',
          '승인 후 main에 병합하고 버전을 태그하십시오: `git tag vX.Y.Z -m "JSON output format — MAJOR"` 그런 다음 `git push origin vX.Y.Z`.',
        ],
        codeBlock: `# .github/workflows/prompt-regression.yml
name: Prompt Regression Tests
on:
  pull_request:
    paths:
      - 'prompts/**'

jobs:
  test:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v7
      - name: Run prompt regression tests
        run: npm run test:prompts
        env:
          OPENAI_API_KEY: \${{ secrets.OPENAI_API_KEY }}`,
        codeLanguage: 'yaml',
        callouts: [
          { type: 'Pro Tip', label: '디렉토리 구조', text: '프롬프트는 `/prompts/`에, 테스트 픽스처는 `/prompts/tests/`에 저장하십시오. 이렇게 하면 프롬프트 파일이 애플리케이션 코드와 분리된 채 동일한 저장소에 있으면서 독립적으로 검토 가능합니다.' },
        ],
      },

      changelog: {
        id: 'changelog',
        itemHeadings: true,
        title: '프롬프트 체인지로그의 각 항목에 포함해야 할 내용',
        content: [
          '**프롬프트 체인지로그 항목에는 5개 필드가 필요합니다: 버전, 날짜, 작성자, 변경 유형, 예상 출력 변화.** 예상 출력 변화는 가장 중요한 필드입니다: 변경 후 모델 응답이 어떻게 달라질지 설명하여 다운스트림 호출자가 무엇을 업데이트해야 하는지 알 수 있게 합니다.',
        ],
        columns: ['필드', '필수', '예시'],
        rows: [
          { '필드': 'version', '필수': '예', '예시': '`vX.Y.Z`' },
          { '필드': 'date', '필수': '예', '예시': '`YYYY-MM-DD`' },
          { '필드': 'author', '필수': '예', '예시': '`jane.smith@company.com`' },
          { '필드': 'change type', '필수': '예', '예시': '`MINOR — 날짜 추출 추론 향상`' },
          { '필드': 'expected output delta', '필수': '예', '예시': '`날짜 필드가 이제 일관되게 ISO 8601(YYYY-MM-DD)을 사용합니다. 이전: ~30%의 엣지 케이스에서 MM/DD/YYYY.`' },
        ],
        codeBlock: `## [vX.Y.Z] — YYYY-MM-DD

**Author:** jane.smith@company.com
**Change type:** MINOR — improved date extraction reasoning
**Expected output delta:** Date fields now consistently use ISO 8601 format (YYYY-MM-DD).
  Previous behavior: returned MM/DD/YYYY in ~30% of edge cases.
  Backwards-compatible — parsers accepting ISO 8601 require no update.

**Test results:** 18/18 golden test cases passed (previously 15/18).`,
        codeLanguage: 'markdown',
        callouts: [
          { type: 'Best Practice', label: '체인지로그를 먼저 작성하십시오', text: '프롬프트 변경을 작성하기 전에 체인지로그 항목을 작성하십시오 — 의도를 명확히 해야 합니다. 예상 출력 변화를 설명할 수 없다면 아직 무엇을 변경하고 있는지 이해하지 못한 것입니다.' },
        ],
      },

      rollback: {
        id: 'rollback',
        title: '프롬프트를 이전 버전으로 롤백하는 시점과 방법',
        content: [
          '**`git revert`는 표준 롤백 경로입니다 — 기록을 삭제하지 않고 문제 있는 변경을 취소하는 새 커밋을 생성합니다.** 롤백 트리거를 알고 긴급성에 방법을 맞추십시오.',
          '롤백 트리거: (1) 정확도 메트릭 또는 사용자 보고를 통해 탐지된 프로덕션 품질 저하. (2) 배포된 프롬프트에서 발견된 보안 문제. (3) 모델 버전 업데이트가 기존 프롬프트와의 호환성을 깨뜨립니다. (4) 비즈니스 로직 변경으로 이전 출력 형식이 잘못됩니다.',
        ],
        columns: ['롤백 방법', '속도', '위험', '사용 시점'],
        rows: [
          { '롤백 방법': '`git revert <commit>`', '속도': '생성에 몇 초, 배포에 몇 분', '위험': '낮음 — 문서화된 되돌리기 커밋 생성', '사용 시점': '비긴급 표준 롤백; 완전한 감사 기록 보존' },
          { '롤백 방법': '기능 플래그 변경', '속도': '몇 초 — 배포 불필요', '위험': '낮음 — 플래그가 사전 배포되어 있으면 다운타임 없음', '사용 시점': '프롬프트 선택이 이미 플래그 뒤에 있고 플래그 시스템이 활성화될 때' },
          { '롤백 방법': '환경 변수 재정의', '속도': '몇 초 — 코드 배포 없음', '위험': '중간 — 일반 검토 워크플로 우회', '사용 시점': '긴급 핫픽스 전용; 즉시 올바른 `git revert` PR로 후속 조치' },
        ],
        callouts: [
          { type: 'Warning', label: '롤백 전 테스트', text: '롤백하기 전에 회귀 테스트를 실행하십시오 — 이전에 수정된 버그를 재도입할 수 있습니다. 되돌린 버전이 수정한 버그가 피하려는 회귀보다 더 심각할 수 있습니다.' },
        ],
      },

      registryLabels: {
        id: 'registry-labels',
        title: 'Git으로 충분한 경우와 프롬프트 레지스트리가 도움이 되는 경우',
        content: [
          '**Git은 파일로 저장한 프롬프트의 이력, 검토, 롤백을 처리하고, 프롬프트 레지스트리는 이름 붙은 버전, 환경 라벨, 실행 시점 조회를 더합니다.** 2026년 12월 23일에 읽은 문서들에서는 세 도구의 방식이 비슷합니다. `production` 같은 이동 가능한 라벨, 태그 또는 별칭이 하나의 버전을 가리키고, MLflow 문서는 자사 버전이 변경할 수 없다고 밝힙니다. 그러면 롤백은 애플리케이션을 다시 배포하지 않고 라벨을 이전 버전으로 되돌리는 일이 됩니다.',
          '각 업체의 문서(2026년 12월 23일에 읽은 내용)에 따르면 Langfuse에서는 프롬프트 버전에 라벨을 붙일 수 있고, LangSmith에서는 커밋 태그를 붙일 수 있으며 Staging과 Production 환경의 롤백 기록을 유지하고, MLflow Prompt Registry는 변경할 수 없는 버전을 별칭으로 가리킵니다. PromptQuorum은 이 제품들을 테스트하지 않았습니다. 기능, 요금제, 한도는 문서와 다를 수 있으므로 출처 섹션의 각 업체 페이지를 참고하십시오.',
          '텍스트만 버전 관리하지 마십시오. 프롬프트 버전은 실행에 쓰인 모델 식별자, 샘플링 파라미터, 도구 정의, 템플릿 변수가 함께 있어야 재현됩니다. 이 중 하나만 바뀌어도 프롬프트 문구가 같은 채로 동작이 달라질 수 있기 때문입니다. 요청마다 프롬프트 버전을 기록하면 프로덕션 오류를 그 요청을 처리한 버전까지 추적할 수 있습니다.',
        ],
        items: [
          '한 팀이 프롬프트를 소유하고, 프롬프트가 애플리케이션과 함께 배포되며, 일반 배포를 통한 롤백이 허용된다면 Git만으로 충분한 경우가 많습니다.',
          '프롬프트가 애플리케이션 릴리스보다 자주 바뀌거나, 비개발자가 프롬프트를 수정하거나, 배포 없이 프로덕션을 이전 버전으로 되돌려야 한다면 레지스트리나 라벨 체계가 도움이 됩니다.',
          '저장과 릴리스를 분리하십시오. 검토와 테스트를 위해 버전을 저장하고, 테스트를 통과한 뒤 라벨을 옮겨 릴리스합니다.',
          '테스트에서는 이동하는 별칭 대신 정확한 버전을 고정하십시오. MLflow 문서(2026년 12월 23일에 읽은 내용)는 새 버전이 등록될 때마다 최신 버전을 가리키며 이동하는 예약 별칭을 설명합니다.',
          '릴리스 전에 롤백을 일으키는 조건과 되돌아갈 버전을 정해 두십시오. 예를 들어 골든 세트 테스트 실패나 형식 오류 증가입니다.',
          '한국어 예시로, [braindetox.kr](https://braindetox.kr/posts/ai_prompt_versioning_regression_2026.html)의 글(2026년 12월 23일에 읽은 내용)은 퓨샷 예시가 모두 존댓말이면 어조가 고정된다고 지적합니다. 이 글은 의미 버전(semver) 대신 증가하는 정수 번호를 쓰자고 제안하므로, 아래는 PromptQuorum의 해석입니다. 예시의 어조를 바꾸면 출력 어조가 달라질 수 있어 단순 문구 수정(PATCH)이 아니라 동작 변경(MINOR)으로 다루는 편이 안전합니다. PromptQuorum은 이를 테스트하지 않았습니다.',
        ],
        callouts: [
          { type: 'Key Point', label: '버전 기록', text: '요청 로그에 프롬프트 버전이 없으면 레지스트리는 존재했던 버전만 보여 줄 뿐, 특정 응답을 만든 버전은 알려 주지 않습니다.' },
        ],
      },

      teamCollaboration: {
        id: 'team-collaboration',
        title: '팀이 충돌 없이 프롬프트 변경에 협업하는 방법',
        content: [
          '**소유권이 병합 충돌을 방지합니다: 기능 영역별로 프롬프트 소유자를 지정하고, 해당 프롬프트의 모든 변경은 해당 소유자의 검토가 필요합니다.** 명확한 소유권 없이 두 엔지니어가 병렬로 동일한 프롬프트를 편집하면 이후 병합이 무엇이 손실되었는지 기록 없이 이전 변경을 조용히 덮어씁니다.',
          '팀을 위한 두 가지 저장소 패턴이 있습니다: (1) `/prompts/` 디렉토리가 있는 모노레포 — 프롬프트가 단일 서비스에 밀접하게 결합되어 있고 프롬프트 변경이 애플리케이션과 함께 배포되어야 할 때 최적. (2) 전용 프롬프트 저장소 또는 패키지 — 프롬프트가 여러 서비스에서 공유되거나 프롬프트 엔지니어가 애플리케이션 저장소 접근 없이 독립적인 검토 사이클이 필요할 때 최적.',
        ],
        callouts: [
          { type: 'Best Practice', label: '소유권 모델', text: '기능 영역별로 프롬프트 소유자를 지정하십시오(예: 추출 프롬프트 소유자, 분류 프롬프트 소유자). 해당 프롬프트의 모든 변경은 해당 소유자의 검토를 거칩니다 — 예외 없이.' },
        ],
      },

      automatedTesting: {
        id: 'automated-testing',
        title: '자동화 테스트가 프롬프트 변경 배포 전에 탐지하는 내용',
        content: [
          '**회귀 테스트는 형식 파손을 탐지하고; LLM-as-judge는 품질 저하를 탐지합니다.** 네 가지 테스트 유형이 프롬프트 변경이 프로덕션에 도달하기 전에 주요 실패 모드를 커버합니다.',
          '네 가지 테스트 유형: (1) 형식 검증 — 출력이 예상 스키마와 일치하는지 확인합니다(JSON 구조, 필수 필드, 데이터 유형). 밀리초 단위로 실행되며 가장 흔한 문제 있는 변경을 탐지합니다. (2) 골든 세트 비교 — 10–20개의 대표 입력에서 수동으로 검증된 올바른 응답과 출력을 비교합니다. LLM-as-judge 또는 문자열 유사성 메트릭이 비교를 채점합니다. (3) 환각 플래그 — 제공된 컨텍스트를 기반으로 하지 않은 출력의 사실적 주장을 탐지합니다. 입력에 없는 사실을 주장하는 응답을 플래그합니다. (4) 지연 시간 확인 — 중간 응답 시간이 허용 가능한 범위 내에 유지되는지 확인합니다(예: p95 ≤ 3s). 과도한 모델 계산을 일으키는 프롬프트를 탐지합니다.',
        ],
        callouts: [
          { type: 'Key Point', label: '출발점 테스트 세트', text: '대표적인 10–20개 입력의 골든 테스트 세트는 프로덕션 프롬프트의 실용적인 출발점입니다(PromptQuorum의 경험칙이며 표준이 아닙니다). 커버하십시오: 정상 경로, 엣지 케이스(빈 입력/매우 긴 입력), 적대적 입력, 알려진 실패 모드.' },
        ],
      },

      mistakes: {
        id: 'mistakes',
        title: '프롬프트 버전 관리의 일반적인 실수',
        mistakes: [
          {
            mistake: '첫날부터 버전 관리 체계 없음',
            problem: '팀이 성장하고 여러 엔지니어가 공유 버전 관리 규칙 없이 프롬프트를 편집할 때 조용한 문제 있는 변경이 배포됩니다',
            fix: '프로덕션의 첫 번째 프롬프트부터 MAJOR.MINOR.PATCH를 채택하십시오 — 오늘 한 명의 엔지니어만 프롬프트를 작성하더라도 다음 채용자가 시스템을 상속받습니다',
          },
          {
            mistake: '애플리케이션 코드 내에 프롬프트를 저장하는 것 대신 `/prompts/` 디렉토리 사용',
            problem: '애플리케이션 코드에 묻힌 프롬프트는 독립적으로 검토·테스트·버전 관리할 수 없습니다 — 각 애플리케이션 배포와 함께 변경됩니다',
            fix: '모든 프롬프트를 `/prompts/`로 이동하고 테스트 픽스처를 `/prompts/tests/`에 저장하십시오. 이렇게 하면 애플리케이션 코드를 건드리지 않고도 독립적인 아티팩트로 검토 가능합니다',
          },
          {
            mistake: 'PR당 체인지로그 요구사항 없음',
            problem: '몇 주 후 회귀가 나타날 때 무엇이, 언제, 왜 변경되었는지에 대한 기록이 없어 git 로그를 통한 힘든 고고학이 필요합니다',
            fix: 'CI 검사를 통해 CHANGELOG.md 항목을 PR 요구사항으로 의무화하십시오 — 수정된 프롬프트 파일에 대한 체인지로그 항목이 없으면 PR이 실패합니다',
          },
          {
            mistake: '정상 경로만 테스트',
            problem: '이전 버전에서 작동했던 엣지 케이스가 프롬프트 변경 후 조용히 실패합니다 — 프로덕션의 사용자 불만 또는 다운스트림 파싱 오류에 의해서만 탐지됩니다',
            fix: '최소 2개의 엣지 케이스와 1개의 적대적 입력을 포함한 최소 10개의 골든 테스트 케이스를 요구하십시오 — 전체 테스트 스위트가 통과하지 않으면 PR이 병합되지 않습니다',
          },
          {
            mistake: '회귀 테스트 없이 롤백',
            problem: '되돌린 버전이 이제 되돌린 변경이 수정한 버그를 재도입하여 첫 번째 위에 두 번째 회귀를 생성합니다',
            fix: '되돌리기 PR을 병합하기 전에 항상 전체 회귀 스위트를 실행하십시오 — 롤백 커밋을 순방향 변경과 동일한 테스트 게이트가 필요한 프로덕션 변경으로 취급하십시오',
          },
        ],
      },

      regionalConsiderations: {
        id: 'regional-considerations',
        title: '프롬프트 변경에 대한 준수 및 감사 요구사항',
        content: [
          'EU AI Act와 같은 규정은 고위험 AI 시스템의 제공자와 배포자에게 문서화 및 기록 보관 의무를 부과하며, 적용 시점과 세부 내용은 이전에 조정된 바 있으므로 사용 사례에 맞는 EU 공식 일정을 확인하십시오. 작성자, 날짜, 변경 유형, 승인 기록이 있는 프롬프트 버전 기록은 이러한 의무를 뒷받침할 수 있지만, 그것만으로 시스템이 규정을 준수하게 되는 것은 아닙니다.',
          'GDPR 제22조는 전적으로 자동화된 처리에 기반하여 개인에게 중대한 영향을 미치는 결정에 관한 조항입니다. 버전 관리와 감사 로그는 프롬프트 변경에 대한 사람의 감독을 보여주는 근거가 될 수 있습니다. 헬스케어 및 금융 팀은 부문별 규정(예: MiFID II, HIPAA, MDR)에 따라 기록 보관과 변조 방지 기대치가 있는 경우가 많으며, 보관 기간은 규정과 관할권에 따라 다르므로 법무 또는 컴플라이언스 담당자에게 확인하십시오. 이 섹션은 일반 정보이며 법률 자문이 아닙니다.',
        ],
      },

      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '프롬프트 버전 관리란 무엇입니까?',
            a: '프롬프트 버전 관리는 AI 프롬프트의 모든 변경을 추적하고, 이전 버전으로 롤백하며, 각 수정의 작성자와 이유를 기록하는 시스템입니다. 프롬프트에 시맨틱 버전 관리(MAJOR.MINOR.PATCH)를 적용합니다: 호환성을 깨는 출력 형식 변경에 MAJOR, 품질 향상에 MINOR, 오타/문구 수정에 PATCH. 프롬프트는 Git에 텍스트 파일로 저장되고, 변경은 PR 검토를 거치며, 버전은 태그됩니다.',
          },
          {
            q: '프롬프트를 위한 별도의 Git 저장소가 필요합니까, 아니면 기존 애플리케이션 저장소를 사용할 수 있습니까?',
            a: '5명 미만의 엔지니어 또는 20개 미만의 프롬프트 팀의 경우: 기존 애플리케이션 저장소의 /prompts/ 디렉토리를 사용하십시오. 더 큰 팀이나 여러 서비스에서 프롬프트가 공유되는 경우: 전용 프롬프트 저장소는 더 명확한 소유권, 독립적인 버전 관리, 접근 제어를 제공합니다. 프롬프트가 애플리케이션 로직에 밀접하게 결합되어 있으면 애플리케이션 저장소를 사용하십시오; 프롬프트가 여러 서비스나 팀에 서비스를 제공한다면 별도의 저장소를 사용하십시오.',
          },
          {
            q: '프롬프트 버전 관리는 모델 버전 관리와 어떻게 다릅니까?',
            a: '프롬프트 버전 관리는 모델에 보내는 텍스트 지침의 변경을 추적합니다. 모델 버전 관리는 애플리케이션이 호출하는 AI 모델과 그 버전을 추적합니다. 둘 다 별도의 버전 관리가 필요합니다. 대상 모델을 변경할 때 프롬프트 텍스트가 동일하더라도 MAJOR 버전 증가로 취급하십시오 — 다른 모델은 동일한 프롬프트에 다르게 반응합니다.',
          },
          { q: '프로덕션 프롬프트를 위한 최소 권장 테스트 세트 크기는 무엇입니까?', a: '골든 테스트 케이스 10–20개는 흔한 출발점입니다. PromptQuorum은 이를 경험칙으로 쓰며, 숫자를 정한 표준은 없습니다. 정상 경로, 엣지 케이스(빈 입력, 매우 긴 입력), 적대적 입력(지시를 덮어쓰려는 시도), 알려진 실패 모드를 포함하십시오. 아주 작은 세트는 엣지 케이스를 놓치고, 아주 큰 세트는 유지 비용이 큽니다. 실제 실패로 빈틈이 드러나면 세트를 늘리십시오.' },
          {
            q: '동일한 프롬프트가 다른 모델에서 사용될 때 버전 관리를 어떻게 관리합니까?',
            a: '프롬프트+모델 조합별로 별도의 버전 기록을 유지하십시오. 프롬프트 파일에 메타데이터 헤더를 사용하십시오: `# version: X.Y.Z | model: model-a`. 새 모델에 배포할 때 기존 파일을 덮어쓰는 대신 새 변형 파일을 만드십시오. 프로모션하기 전에 각 모델 변형에 대해 전체 골든 테스트 세트를 실행하십시오.',
          },
          {
            q: '모든 문구 변경이 버전을 증가시켜야 합니까?',
            a: '예 — 모든 변경은 어떤 수준에서든 버전을 증가시킵니다. 오타 수정: PATCH. 형식 변경 없는 품질 향상: MINOR. 다운스트림 파서를 깨는 형식/구조 변경: MAJOR. 버전 증가를 생략하지 마십시오 — 작은 문구 변경도 예상치 못하게 모델 동작에 영향을 줄 수 있으며, 버전 관리되지 않은 변경은 롤백하기 어렵습니다.',
          },
          { q: '기본적으로 프롬프트 버전 관리를 지원하는 도구는 무엇입니까?', a: 'Git 단독 외에도 문서(2026년 12월 23일에 읽은 내용)에는 Langfuse, LangSmith, MLflow Prompt Registry의 기본 제공 프롬프트 버전 관리가 기재되어 있습니다(위 질문과 출처 섹션 참조). PromptQuorum은 이들을 테스트하지 않았습니다. [PromptQuorum](/ko/how-it-works)은 같은 버전 관리된 프롬프트를 여러 모델에 동시에 보내 배포 전에 출력을 비교할 수 있습니다. 단순한 구성이라면 `/prompts/` 디렉터리를 쓰는 Git이 차이 비교, 이력, 롤백을 처리합니다.' },
          { q: 'Git을 사용하지 않는 경우 프롬프트를 어떻게 롤백합니까?', a: 'Langfuse, LangSmith, MLflow Prompt Registry 같은 프롬프트 관리 도구를 쓴다면, 문서(2026년 12월 23일에 읽은 내용)에는 라벨, 환경 또는 별칭을 이전 버전으로 되돌리는 방법이 기재되어 있습니다. PromptQuorum은 이 도구들을 테스트하지 않았습니다. 프롬프트를 환경 변수에 저장한다면 변경할 때마다 백업을 만들고 배포 파이프라인으로 복원하십시오. 앞으로는 최소한 CHANGELOG.md 파일을 추가하십시오. Git이 없어도 롤백의 기준이 됩니다.' },
          { q: '프롬프트 롤백과 버전 이력을 지원하는 도구는 무엇입니까?', a: 'Git만으로도 파일로 저장한 프롬프트에 두 가지를 모두 적용할 수 있습니다. `git log`로 이력을 보고 `git revert`로 변경을 취소합니다. 전용 도구는 문서(2026년 12월 23일에 읽은 내용)에 Langfuse(버전과 `production` 같은 라벨이 있고 롤백은 라벨을 옮기는 것), LangSmith(커밋 태그, 롤백 기록이 있는 Staging과 Production 환경), MLflow Prompt Registry(변경할 수 없는 버전과 별칭)가 기재되어 있습니다. PromptQuorum은 이 제품들을 테스트하지 않았으므로 각 업체의 현재 문서와 요금제 한도를 참고하십시오.' },
          { q: '프로덕션 오류를 프롬프트 버전까지 추적하려면 어떻게 합니까?', a: '요청마다 프롬프트 버전 식별자, 모델 식별자, 주요 파라미터를 메타데이터로 로그나 트레이스에 남기십시오. 오류가 나타나면 그 버전으로 필터링하여 특정 릴리스부터 시작되었는지 살펴봅니다. 이 기록이 없으면 버전 이력은 존재했던 것만 보여 줄 뿐, 특정 요청을 처리한 버전은 알려 주지 않습니다. 입력과 출력에는 개인 데이터가 포함될 수 있으므로 기록하기 전에 개인정보 규정을 검토하십시오.' },
          { q: '환경별로 프롬프트 버전을 관리하고 롤백하려면 어떻게 합니까?', a: '각 변경을 바뀌지 않는 별도 버전으로 두고, `staging`, `production` 같은 라벨이나 태그로 각 환경이 실행하는 버전을 표시하십시오. 테스트를 통과하면 라벨을 옮겨 승격하고, 롤백은 라벨을 이전 버전으로 되돌립니다. Git만 쓴다면 태그와 `git revert`를 사용한 뒤 다시 배포합니다. 테스트에서는 정확한 버전을 고정하여 새 버전이 등록되어도 테스트가 바뀌지 않게 하십시오.' },
        ],
      },

      relatedReading: {
        id: 'related-reading',
        title: '관련 읽기',
        items: [
          '[팀을 위한 프롬프트 검토 워크플로](/ko/prompt-engineering/prompt-review-workflow-for-teams) — 배포 전 프롬프트 변경을 검토하기 위한 7개 항목 체크리스트와 CI/CD 게이트',
          '[LLM 출력을 위한 빌드 품질 검사](/ko/prompt-engineering/build-quality-checks) — PR 게이트의 일부로 실행되는 자동화 품질 검사',
          '[여러 모델에서 프롬프트를 테스트하는 방법](/ko/prompt-engineering/how-to-test-prompts-across-models) — 배포 전 프롬프트 일관성을 검증하기 위한 다중 모델 회귀 테스트',
          '[AI 환각: 중단 방법](/ko/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — 버전 관리 워크플로의 자동화 테스트 단계를 위한 환각 탐지 기술',
          '[프롬프트를 위한 RTF 프레임워크](/ko/prompt-engineering/rtf-framework) — 출력 형식을 명시적으로 만들어 버전 관리를 단순화하는 구조화된 프롬프트 형식(역할, 작업, 형식)',
        ],
      },

      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Semantic Versioning Specification ([semver.org](https://semver.org))](https://semver.org/) — 프롬프트 버전 관리에 직접 적용 가능한 표준 MAJOR.MINOR.PATCH 규격',
          '[Git Documentation: git revert](https://git-scm.com/docs/git-revert) — 프롬프트 버전 관리 워크플로에서 사용되는 주요 롤백 메커니즘에 대한 공식 참조',
          '[Langfuse 문서: Prompt Version Control](https://langfuse.com/docs/prompt-management/features/prompt-version-control) — 프롬프트 버전과 라벨에 관한 업체 문서(2026년 12월 23일에 읽은 내용)',
          '[LangSmith 문서: Manage prompts](https://docs.langchain.com/langsmith/manage-prompts) — 커밋 태그, 환경, 롤백 기록에 관한 업체 문서(2026년 12월 23일에 읽은 내용)',
          '[MLflow 문서: Prompt Registry](https://mlflow.org/docs/latest/genai/prompt-registry/) — 변경할 수 없는 프롬프트 버전과 별칭에 관한 업체 문서(2026년 12월 23일에 읽은 내용)',
          '[braindetox.kr](https://braindetox.kr/posts/ai_prompt_versioning_regression_2026.html) — 퓨샷 예시의 어조와 버전 번호 방식에 관한 글(2026년 12월 23일에 읽은 내용)',
        ],
      },
    },
  },
};
