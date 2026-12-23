// Maps URL slugs to article keys used in content.ts
export const PE_SLUG_TO_KEY: Record<string, string> = {
  // Fundamentals
  'what-is-prompt-engineering': 'what-is-prompt-engineering',
  'fundamentals-of-prompt-optimization': 'fundamentals-of-prompt-optimization',
  'how-prompt-engineering-evolved': 'prompt-engineering-history',
  '5-building-blocks-every-prompt-needs': 'prompt-building-blocks',
  'ai-hallucinations-why-ai-makes-things-up': 'ai-hallucinations-how-to-stop',
  'faster-ai-answers-how-to-prompt-for-speed': 'prompt-for-speed',
  'temperature-and-top-p-control-ai-creativity': 'temperature-and-top-p',
  'context-windows-explained-why-ai-forgets': 'context-windows-explained',
  'beyond-text-how-to-prompt-with-images': 'prompt-with-images',
  'tokens-costs-limits-economics-of-ai-prompting': 'tokens-costs-limits',
  'system-prompt-vs-user-prompt-whats-the-difference': 'system-prompt-vs-user-prompt',
  'how-to-write-a-system-prompt': 'how-to-write-a-system-prompt',
  'gpt-claude-or-gemini-how-to-pick-the-right-model': 'gpt-claude-gemini-which-model',
  'how-llms-actually-work': 'how-llms-actually-work',
  'prompt-injection-and-security': 'prompt-injection-and-security',
  'ai-limitations-what-llms-cant-do': 'ai-limitations-what-llms-cant-do',
  'open-source-vs-proprietary-llms': 'open-source-vs-proprietary-llms',
  'geopolitics-and-ai': 'geopolitics-and-ai',
  'prompt-engineering-glossary': 'prompt-engineering-glossary',

  // Frameworks
  'which-prompt-framework-should-you-use': 'which-framework-to-use',
  'the-single-step-prompt-method': 'single-prompt-method',
  'ape-framework': 'ape-framework',
  'craft-framework': 'craft-framework',
  'co-star-framework': 'co-star-framework',
  'specs-framework': 'specs-framework',
  'risen-framework': 'risen-framework',
  'trace-framework': 'trace-framework',
  'googles-prompting-guide': 'google-prompting-guide',
  'rtf-framework': 'rtf-framework',
  'build-your-own-prompt-framework': 'build-your-own-framework',

  // Techniques
  'zero-shot-vs-few-shot': 'zero-shot-vs-few-shot',
  'constrained-prompting': 'constrained-prompting',
  'chain-of-thought-prompting': 'chain-of-thought-prompting',
  'persona-prompting': 'persona-prompting',
  'prompt-chaining': 'prompt-chaining',
  'negative-prompting': 'negative-prompting',
  'self-consistency-prompting': 'self-consistency-prompting',
  'tree-of-thought-and-react': 'tree-of-thought-react',
  'rag-explained': 'rag-explained',
  'structured-output-and-json-mode': 'structured-output-json-mode',

  // Use Topics — Use Cases by Vertical
  'write-better-code-with-ai': 'write-better-code-with-ai',
  'ai-powered-research': 'ai-powered-research',
  'seo-meets-ai': 'seo-meets-ai',
  'teaching-with-ai': 'teaching-with-ai',
  'extract-and-summarise': 'extract-and-summarise',
  'ai-code-review': 'ai-code-review',
  'prompting-across-languages': 'prompting-across-languages',
  // Use Topics — Output Engineering
  'control-the-output': 'control-the-output',
  'build-quality-checks': 'build-quality-checks',
  'your-brand-voice-ai': 'your-brand-voice-ai',
  'build-a-prompt-library': 'build-a-prompt-library',

  // Tools & Platforms — Block 1
  'best-prompt-engineering-tools-2026': 'best-pe-tools-2026',
  'best-prompt-optimization-tools-for-teams': 'best-prompt-optimization-tools-teams',
  'best-prompt-testing-evaluation-tools': 'best-prompt-testing-tools',
  'best-prompt-management-platforms': 'best-prompt-management-platforms',
  'best-prompt-engineering-ides': 'best-prompt-engineering-ides',

  // Tools & Platforms — Block 2: Comparisons
  'braintrust-vs-prompthub-vs-vellum-vs-promptfoo': 'braintrust-vs-prompthub-vs-vellum',
  'promptlayer-vs-mirascope-vs-promptperfect': 'promptlayer-vs-mirascope-vs-promptperfect',
  'langsmith-vs-helicone-vs-langfuse': 'langsmith-vs-helicone-vs-langfuse',
  'prompt-engineering-vs-fine-tuning': 'prompt-engineering-vs-fine-tuning',
  'prompt-engineering-vs-rag-decision': 'prompt-engineering-vs-rag',
  'manual-vs-automated-prompt-optimization': 'manual-vs-automated-prompt-optimization',

  // Evaluation & Reliability
  'how-to-evaluate-prompt-quality': 'how-to-evaluate-prompt-quality',
  'prompt-evaluation-metrics': 'prompt-evaluation-metrics',
  'how-to-test-prompts-across-models': 'how-to-test-prompts-across-models',
  'how-to-reduce-prompt-brittleness': 'how-to-reduce-prompt-brittleness',
  'prompt-review-workflow-for-teams': 'prompt-review-workflow-for-teams',

  // Team Operations & Governance
  'prompt-version-control-workflows': 'prompt-version-control',
  'prompt-documentation-templates': 'prompt-documentation-templates',
  'prompt-governance-in-production': 'prompt-governance-production',
  'prompt-security-tools-injection-testing': 'prompt-security-tools',
  'prompt-audit-and-regression-risk': 'prompt-audit-regression',

  // Workflows & Automation — Block 5
  'best-tools-structured-output-json': 'best-tools-structured-output',
  'prompts-for-reliable-structured-data': 'prompts-for-reliable-structured-data',
  'multi-model-prompt-testing-workflows': 'multi-model-prompt-testing',
  'prompt-library-management-for-teams': 'prompt-library-team-management',
  'prompts-to-repeatable-workflows': 'prompts-to-repeatable-workflows',

  // Workflows & Automation — Block 6: Use Cases & Team Setups
  'prompt-engineering-for-content-teams': 'pe-for-content-teams',
  'prompt-engineering-for-developers-workflow': 'pe-for-developers-workflow',
  'prompt-engineering-for-support-operations': 'pe-for-support-operations',
  'prompt-framework-selection-for-teams': 'prompt-framework-for-teams',
  'prompt-engineering-setup-small-teams': 'pe-setup-small-teams',

  // Knowledge & GEO Sprint 2026-06-12
  'knowledge-cutoffs-and-geo': 'knowledge-cutoffs-and-geo',
}

// Reverse lookup: article key -> its registered public URL slug. Article files
// must derive OG/schema image URLs through this rather than hard-coding the
// slug string — a hard-coded slug silently 404s the moment PE_SLUG_TO_KEY's
// mapping for that key changes (see Issue #65).
export function keyToSlug(key: string): string {
  const entry = Object.entries(PE_SLUG_TO_KEY).find(([, k]) => k === key)
  return entry ? entry[0] : key
}
