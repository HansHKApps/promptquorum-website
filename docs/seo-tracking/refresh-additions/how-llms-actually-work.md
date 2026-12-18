# how-llms-actually-work: removed or replaced lines (refresh 2026-12-18)

Base commit 070a684de. Line numbers refer to the old file. Reasons were assigned per line after reading each old/new pair; schema-block lines share one reason per block.

| Locale | Old line | Old text (start) | Why |
|---|---|---|---|
| en | 16 | last_full_refresh: '2026-10-19', | Freshness metadata moved to 2026-12-18. |
| en | 17 | current_models_mentioned: ['GPT-6.2 Astra', 'Claude Opus 5.5', 'Gemini 4 Argon', 'Llama 3.1 8B', 'Qw | current_models_mentioned updated to the models now named on the page. |
| en | 24 | seoTitle: 'How LLMs Actually Work: Tokens, Attention, and Inference (2026)', | Title rewritten: within the locale length budget, search wording first, year removed. |
| en | 25 | metaDescription: 'LLMs predict tokens via probability distributions — not meaning. Learn tokenizatio | Meta description rewritten: the old one promised benchmarks or regional detail the page does not deliver. |
| en | 26 | dateModified: '2026-10-19', | Freshness metadata moved to 2026-12-18. |
| en | 38 | dateModified: '2026-10-19', | Freshness metadata moved to 2026-12-18. |
| en | 42 | author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/ | Inline author object replaced by the shared authorPerson(). |
| en | 45 | keywords: ['large language models', 'LLM architecture', 'transformer', 'tokenization', 'attention me | Keyword/schema entity updated to the current model name. |
| en | 59 | { '@type': 'SoftwareApplication', name: 'GPT-6.2 Astra' }, | Keyword/schema entity updated to the current model name. |
| en | 61 | { '@type': 'SoftwareApplication', name: 'Gemini 4 Argon' }, | Keyword/schema entity updated to the current model name. |
| en | 70 | }, | Constitutional AI was described as an RLHF add-on and tied to Claude Opus 5.5 specifically; now matches the 2022 paper (self-critique and AI feedback). |
| en | 71 | faqSchema: { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 72 | '@context': 'https://schema.org', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 73 | '@type': 'FAQPage', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 74 | mainEntity: [ | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 75 | { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 76 | '@type': 'Question', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 77 | 'name': 'Do LLMs understand text the way humans do?', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 78 | 'acceptedAnswer': { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 79 | '@type': 'Answer', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 80 | 'text': 'No. LLMs do not understand text in the human sense. They predict the statistically most pro | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 81 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 82 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 83 | { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 84 | '@type': 'Question', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 85 | 'name': 'What is a token in an LLM?', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 86 | 'acceptedAnswer': { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 87 | '@type': 'Answer', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 88 | 'text': 'A token is the smallest unit an LLM processes — roughly 0.75 words in English and 0.5 words | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 89 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 90 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 91 | { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 92 | '@type': 'Question', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 93 | 'name': 'What does temperature do in an LLM?', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 94 | 'acceptedAnswer': { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 95 | '@type': 'Answer', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 96 | 'text': 'Temperature controls how randomly the model samples from its probability distribution. Temp | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 97 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 98 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 99 | { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 100 | '@type': 'Question', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 101 | 'name': 'Why does the position of information in a prompt matter?', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 102 | 'acceptedAnswer': { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 103 | '@type': 'Answer', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 104 | 'text': 'Transformer attention tends to weight tokens near the beginning and end of the context wind | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 105 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 106 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 107 | { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 108 | '@type': 'Question', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 109 | 'name': 'What is RLHF and how does it affect model outputs?', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 110 | 'acceptedAnswer': { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 111 | '@type': 'Answer', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 112 | 'text': 'Reinforcement Learning from Human Feedback (RLHF) is a post-training step where human rater | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 113 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 114 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 115 | { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 116 | '@type': 'Question', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 117 | 'name': 'What is the difference between a context window and memory?', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 118 | 'acceptedAnswer': { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 119 | '@type': 'Answer', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 120 | 'text': 'The context window is all text the model can see during one inference call — system prompt, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 121 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 122 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 123 | { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 124 | '@type': 'Question', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 125 | 'name': 'What is the "lost in the middle" effect and how do I avoid it?', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 126 | 'acceptedAnswer': { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 127 | '@type': 'Answer', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 128 | 'text': 'The "lost in the middle" effect, documented by Liu et al. (2023) at Stanford, shows that tr | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 129 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 130 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 131 | { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 132 | '@type': 'Question', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 133 | 'name': 'How does RLHF differ from Constitutional AI?', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 134 | 'acceptedAnswer': { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 135 | '@type': 'Answer', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 136 | 'text': 'RLHF (Reinforcement Learning from Human Feedback) uses human raters to score outputs, train | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 137 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 138 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 139 | { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 140 | '@type': 'Question', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 141 | 'name': 'What is the difference between GPT-6.2 Astra, Claude, and Gemini architecturally?', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 142 | 'acceptedAnswer': { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 143 | '@type': 'Answer', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 144 | 'text': 'All three are transformer-based LLMs trained on massive text corpora but differ in scale an | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 145 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 146 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 147 | { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 148 | '@type': 'Question', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 149 | 'name': 'How many tokens is 1000 words?', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 150 | 'acceptedAnswer': { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 151 | '@type': 'Answer', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 152 | 'text': 'In English, 1,000 words ≈ 1,300–1,350 tokens with typical BPE tokenizers such as those of O | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 153 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 154 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 155 | { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 156 | '@type': 'Question', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 157 | 'name': 'What is the difference between temperature and top-p?', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 158 | 'acceptedAnswer': { | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 159 | '@type': 'Answer', | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 160 | 'text': 'Temperature sharpens or flattens the entire probability distribution — temperature 0 is det | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 161 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 162 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 163 | ], | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 164 | }, | Line of the hand-written faqSchema. All its 11 questions remain as visible FAQs and FAQPage JSON-LD is generated from them; its text also carried the old claims. |
| en | 165 | howToSchema: { | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 166 | '@context': 'https://schema.org', | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 167 | '@type': 'HowTo', | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 168 | name: 'How to Write Better Prompts Based on How LLMs Work', | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 169 | description: 'Five practical steps for improving prompt quality by understanding how large language  | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 170 | step: [ | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 171 | { | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 172 | '@type': 'HowToStep', | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 173 | position: 1, | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 174 | name: 'Put critical instructions first', | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 175 | text: 'Place your most important constraints and role definitions in the system prompt, which is pro | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 176 | }, | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 177 | { | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 178 | '@type': 'HowToStep', | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 179 | position: 2, | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 180 | name: 'Use temperature strategically', | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 181 | text: 'Use temperature 0 for code generation and factual tasks (deterministic output). Use 0.5–0.7 f | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 182 | }, | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 183 | { | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 184 | '@type': 'HowToStep', | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 185 | position: 3, | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 186 | name: 'Optimize prompts for token cost and latency', | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 187 | text: 'Reduce token count in your prompts since API pricing scales linearly with tokens. A 10,000-to | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 188 | }, | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 189 | { | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 190 | '@type': 'HowToStep', | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 191 | position: 4, | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 192 | name: 'Validate outputs in high-stakes contexts', | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 193 | text: 'Remember that hallucination is a structural property of token prediction: models output stati | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 194 | }, | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 195 | { | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 196 | '@type': 'HowToStep', | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 197 | position: 5, | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 198 | name: 'Use retrieval-augmented generation for long documents', | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 199 | text: 'Do not assume large context windows mean equal attention across all tokens. For documents lon | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 200 | }, | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 201 | ], | Line of the hand-written howToSchema. Its five tips remain visible in "implications" and the How-to steps; HowTo JSON-LD is generated from the visible steps. |
| en | 219 | description: 'Each API call is stateless; history must be explicitly included in the context window. | "Each API call is stateless" was too absolute (stateful APIs store history); now scoped to the model itself. |
| en | 242 | gammaDescription: 'The slide deck below covers: how tokenization converts text to token IDs, how tra | Slide description said transformer attention creates the lost-in-the-middle effect; the cited paper measures performance, not the cause. |
| en | 252 | 'When you type a prompt, the model converts your text into a sequence of numeric token IDs, passes t | Vocabulary range 50,000-100,000 was below current tokenizers (o200k_base has about 200,000); now 100,000-200,000. |
| en | 271 | '**1 token ≈ 0.75 English words.** A 1,000-word document uses ~1,300 tokens. Chinese and Japanese ar | Removed the fixed Chinese/Japanese ratio (0.5 words per token, twice as many, 50% denser): no source supports it; OpenAI only says other languages differ. |
| en | 272 | '**[Temperature](/prompt-engineering/prompt-engineering-glossary#temperature) controls creativity vs | Temperature summary tightened (close to deterministic, not guaranteed) and notes that many cloud models no longer accept the setting. |
| en | 273 | '**[Context windows](/prompt-engineering/prompt-engineering-glossary#context-window) are not memory. | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| en | 274 | '**Position matters.** Transformer [attention](/prompt-engineering/prompt-engineering-glossary#atten | Claim that attention weights the start and end more heavily overstated the source; now states the measured tendency, or the item was reworded. |
| en | 282 | '**Before an LLM can process any text, it must convert it into a sequence of integer token IDs — a p | Said GPT-6.2/6.3 Astra, Claude and Gemini use BPE: not published for these models; now limited to OpenAI's published tiktoken tokenizers. |
| en | 283 | 'Tokenization is language-dependent. English text averages approximately 1 token per 0.75 words. Chi | Removed the fixed Chinese/Japanese ratio (0.5 words per token, twice as many, 50% denser): no source supports it; OpenAI only says other languages differ. |
| en | 290 | { 'Input text': '"ChatGPT"', Tokens: '"Chat", "G", "PT"', 'Token count': '3' }, | Token split and count re-run with tiktoken o200k_base: "ChatGPT" is 2 tokens. |
| en | 291 | { 'Input text': '"你好世界" (Hello world, Chinese)', Tokens: '"你好", "世界"', 'Token count': '2–4 depending | Range 2-4 replaced by the counted value, 2 tokens with o200k_base. |
| en | 300 | 'A key practical implication: the "lost in the middle" effect. Research from Liu et al. (2023) at St | Removed "Stanford", "systematically underweights" and the unsourced ~2,000-token / first 10-15% thresholds; reworded to the measured performance drop. |
| en | 308 | 'During pretraining, the model processes a massive corpus — Meta published a figure of roughly 15 tr | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| en | 312 | '**Pretraining:** Unsupervised next-token prediction on web-scale data. Encodes language patterns, w | Open-weight parameter range 7B-405B was outdated. |
| en | 314 | '**RLHF / DPO:** Human preferences steer the model toward helpful, harmless, and honest outputs. DPO | DPO use by Mistral was not verified; limited to Llama 3. |
| en | 315 | '**Constitutional AI (Anthropic):** Claude is additionally trained using a set of principles ("const | Constitutional AI was described as an RLHF add-on and tied to Claude Opus 5.5 specifically; now matches the 2022 paper (self-critique and AI feedback). |
| en | 338 | '**The [context window](/prompt-engineering/prompt-engineering-glossary#context-window) is the maxim | "Nothing persists between sessions" was absolute; now scoped to the model itself. |
| en | 344 | { Model: 'GPT-6.2 Astra (OpenAI)', 'Context window': '1,050,000 tokens', 'Approximate word equivalen | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| en | 346 | { Model: 'Gemini 4 Argon (Google DeepMind)', 'Context window': '1,000,000 tokens', 'Approximate word | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| en | 357 | '**Put critical instructions first.** The system prompt is processed before any user message. Instru | "Under-weighted" instructions overstated the effect; reworded to "more easily missed". |
| en | 358 | '**Temperature is a dial, not a binary switch.** Use temperature 0 for code generation and factual t | "Use temperature 0" now says "where the model accepts it", since many cloud models reject the setting. |
| en | 359 | '**Token count affects cost and latency linearly.** API pricing is per token (input and output). A 1 | Cost example assumed one request per user per day without saying so. |
| en | 361 | '**Context window ≠ attention quality.** A 1,000,000-token context window does not mean the model at | Unsourced ~50,000-token threshold for RAG removed; advice kept without a number. |
| en | 372 | { Misconception: '"The model remembers our last conversation"', 'What actually happens': 'Each API c | "Each API call is stateless" was too absolute (stateful APIs store history); now scoped to the model itself. |
| en | 383 | 'Using PromptQuorum\'s multi-model dispatch, you can run any prompt simultaneously against all avail | Product paragraph implied temperature can be set on every model; now limited to models that accept it. |
| en | 390 | '**LLM architecture and performance vary significantly by training data composition, tokenization st | "Performance varies significantly across regions" had no source; reworded to differences in training data, tokenizers and market rules. |
| en | 391 | '**[Qwen3.6](/prompt-engineering/prompt-engineering-glossary#tokenization) achieves superior tokeniz | Unsourced Qwen claims (tokens per character, 40% saving, 20% CJK training data) replaced with model-card facts. |
| en | 392 | '**Mistral AI positions Mistral Small 4 and Mistral Large 4 as built for European deployment**, sayi | GDPR/EU AI Act data-filtering and documented-provenance claims conflict with Mistral saying it does not disclose training datasets. |
| en | 393 | '**DeepSeek-V4\'s architecture reflects its training composition**: pretraining is weighted heavily  | Unsourced claims about DeepSeek training mix, bias and weaker performance in other languages removed; model-card facts instead. |
| en | 402 | '[Fundamentals: Tokens, Costs & Limits: The Economics of AI Prompting](/prompt-engineering/tokens-co | Related-reading line updated for the current model name or link. |
| en | 410 | '**Start with tokens: understand that LLMs don\'t see letters or words, they see tokens (subword uni | How-to step: dropped the unverified Anthropic online tokenizer and corrected the ChatGPT split to two tokens. |
| en | 413 | '**Experiment with temperature and top-p to see how they change output.** Generate text at T=0.0 (de | Experiment step now says to use a local AI model, because many cloud models reject or ignore temperature/top-p. |
| en | 414 | '**Understand context windows: the model \'sees\' only a fixed window of recent tokens.** GPT-6.2 As | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| en | 422 | { q: 'Do LLMs understand text the way humans do?', a: 'No. LLMs do not understand text in the human  | FAQ vocabulary range updated (100,000-200,000). |
| en | 423 | { q: 'What is a token in an LLM?', a: 'A token is the smallest unit an LLM processes — roughly 0.75  | FAQ: removed the unverified BPE attribution to named models and the fixed Chinese/Japanese ratio. |
| en | 424 | { q: 'What does temperature do in an LLM?', a: 'Temperature controls how randomly the model samples  | FAQ: added that many cloud frontier models no longer accept temperature/top-p. |
| en | 425 | { q: 'Why does the position of information in a prompt matter?', a: 'Transformer attention tends to  | Claim that attention weights the start and end more heavily overstated the source; now states the measured tendency, or the item was reworded. |
| en | 427 | { q: 'What is the difference between a context window and memory?', a: 'The context window is all te | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| en | 428 | { q: 'What is the "lost in the middle" effect and how do I avoid it?', a: 'The "lost in the middle"  | Removed "Stanford", "systematically underweights" and the unsourced ~2,000-token / first 10-15% thresholds; reworded to the measured performance drop. |
| en | 429 | { q: 'How does RLHF differ from Constitutional AI?', a: 'RLHF (Reinforcement Learning from Human Fee | Constitutional AI was described as an RLHF add-on and tied to Claude Opus 5.5 specifically; now matches the 2022 paper (self-critique and AI feedback). |
| en | 430 | { q: 'What is the difference between GPT-6.2 Astra, Claude, and Gemini architecturally?', a: 'All th | Comparison answer now states what Anthropic itself says (a written constitution shapes training) instead of naming Constitutional AI for the current model. |
| en | 431 | { q: 'How many tokens is 1000 words?', a: 'In English, 1,000 words ≈ 1,300–1,350 tokens with typical | FAQ: unsourced "1,000 Chinese/Japanese words = 2,000 tokens" removed; count with the model's tokenizer. |
| en | 432 | { q: 'What is the difference between temperature and top-p?', a: 'Temperature sharpens or flattens t | FAQ: added that many cloud frontier models no longer accept temperature/top-p. |
| en | 440 | '[Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/a | Source description overstated the Liu et al. paper (attention bias, Stanford-only); now says what it measured. |
| en | 442 | '[OpenAI. Tokenizer Documentation](https://platform.openai.com/docs/guides/tokens) — interactive gui | Source link led to a 404; replaced with the verified tiktoken repository. |
| de | 458 | intro: 'Große Sprachmodelle sagen das nächste Token per Wahrscheinlichkeitsverteilung voraus — kein  | German address form made consistent (Sie) in intro/description. |
| de | 460 | seoTitle: 'LLMs: Tokens, Attention & Inferenz (2026) – Wirklich erklärt', | Title rewritten: within the locale length budget, search wording first, year removed. |
| de | 461 | metaDescription: 'LLMs sagen Tokens per Wahrscheinlichkeitsverteilung voraus – nicht aus Verständnis | Meta description rewritten: the old one promised benchmarks or regional detail the page does not deliver. |
| de | 462 | dateModified: '2026-10-19', | Freshness metadata moved to 2026-12-18. |
| de | 473 | { '@type': 'ListItem', position: 2, name: 'Das Modell erinnert sich an unser letztes Gespräch', desc | "Each API call is stateless" was too absolute (stateful APIs store history); now scoped to the model itself. |
| de | 485 | description: 'Große Sprachmodelle sagen das nächste Token per Wahrscheinlichkeitsverteilung voraus — | German address form made consistent (Sie) in intro/description. |
| de | 487 | dateModified: '2026-10-19', | Freshness metadata moved to 2026-12-18. |
| de | 488 | keywords: ['große Sprachmodelle', 'LLM-Architektur', 'Transformer', 'Tokenisierung', 'Aufmerksamkeit | Keyword/schema entity updated to the current model name. |
| de | 490 | { '@type': 'SoftwareApplication', name: 'GPT-6.2 Astra' }, | Keyword/schema entity updated to the current model name. |
| de | 492 | { '@type': 'SoftwareApplication', name: 'Gemini 4 Argon' }, | Keyword/schema entity updated to the current model name. |
| de | 499 | gammaDescription: 'Das Foliendeck behandelt: wie Tokenisierung Text in Token-IDs umwandelt, wie Tran | Slide description said transformer attention creates the lost-in-the-middle effect; the cited paper measures performance, not the cause. |
| de | 509 | 'Wenn du einen Prompt eingibst, wandelt das Modell deinen Text in eine Folge numerischer Token-IDs u | Vocabulary range 50,000-100,000 was below current tokenizers (o200k_base has about 200,000); now 100,000-200,000. |
| de | 510 | 'Diese Architektur erklärt mehrere Verhaltensweisen, die Nutzer verwirren: warum LLMs plausible, abe | Internal link lacked the locale prefix and led readers to the English page. |
| de | 527 | '**1 Token ≈ 0,75 englische Wörter.** Ein 1.000-Wort-Dokument verwendet ~1.300 Tokens. Chinesisch un | Removed the fixed Chinese/Japanese ratio (0.5 words per token, twice as many, 50% denser): no source supports it; OpenAI only says other languages differ. |
| de | 528 | '**[Temperatur](/prompt-engineering/prompt-engineering-glossary#temperature) steuert Kreativität vs. | Temperature summary tightened (close to deterministic, not guaranteed) and notes that many cloud models no longer accept the setting. |
| de | 529 | '**[Kontextfenster](/prompt-engineering/prompt-engineering-glossary#context-window) sind kein Gedäch | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| de | 530 | '**Position ist entscheidend.** Der Transformer-[Attention](/prompt-engineering/prompt-engineering-g | Takeaway reworded in the same update (RLHF / position bullet); the position point remains in the neighbouring bullet without the mechanism claim. |
| de | 531 | '**[RLHF](/prompt-engineering/prompt-engineering-glossary#rlhf) formt Verhalten, nicht Fähigkeiten.* | Internal link lacked the locale prefix and led readers to the English page. |
| de | 535 | title: '[Tokenisierung](/prompt-engineering/prompt-engineering-glossary#tokenization): Wie Text zu Z | Internal link lacked the locale prefix and led readers to the English page. |
| de | 537 | '**Bevor ein LLM Text verarbeiten kann, muss er diesen in eine Folge ganzzahliger Token-IDs umwandel | Said GPT-6.2/6.3 Astra, Claude and Gemini use BPE: not published for these models; now limited to OpenAI's published tiktoken tokenizers. |
| de | 538 | 'Tokenisierung ist sprachabhängig. Englischer Text umfasst durchschnittlich 1 Token pro 0,75 Wörtern | Removed the fixed Chinese/Japanese ratio (0.5 words per token, twice as many, 50% denser): no source supports it; OpenAI only says other languages differ. |
| de | 545 | { 'Eingabetext': '"ChatGPT"', Tokens: '"Chat", "G", "PT"', 'Anzahl Tokens': '3' }, | Token split and count re-run with tiktoken o200k_base: "ChatGPT" is 2 tokens. |
| de | 546 | { 'Eingabetext': '"你好世界" (Hallo Welt, Chinesisch)', Tokens: '"你好", "世界"', 'Anzahl Tokens': '2–4 je n | Range 2-4 replaced by the counted value, 2 tokens with o200k_base. |
| de | 554 | 'Eine wichtige praktische Konsequenz: der "Lost in the Middle"-Effekt. Forschungen von Liu et al. (2 | Removed "Stanford", "systematically underweights" and the unsourced ~2,000-token / first 10-15% thresholds; reworded to the measured performance drop. |
| de | 561 | 'Während des Vortrainings verarbeitet das Modell ein massives Korpus — Meta hat für die Llama-3-Fami | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| de | 565 | '**Vortraining:** Unüberwachte Vorhersage des nächsten Tokens auf webskalierten Daten. Kodiert Sprac | Open-weight parameter range 7B-405B was outdated. |
| de | 567 | '**RLHF / DPO:** Menschliche Präferenzen steuern das Modell in Richtung hilfreicher, harmloser und e | DPO use by Mistral was not verified; limited to Llama 3. |
| de | 568 | '**Constitutional AI (Anthropic):** Claude wird zusätzlich mit einem Satz von Prinzipien ("Verfassun | Constitutional AI was described as an RLHF add-on and tied to Claude Opus 5.5 specifically; now matches the 2022 paper (self-critique and AI feedback). |
| de | 574 | '**Während der Inferenz erzeugt das Modell die Ausgabe Token für Token — berechnet eine Wahrscheinli | German address form made consistent (Sie) and link given the locale prefix. |
| de | 587 | title: '[Kontextfenster](/prompt-engineering/prompt-engineering-glossary#context-window): Was das Mo | Internal link lacked the locale prefix and led readers to the English page. |
| de | 589 | '**Das [Kontextfenster](/prompt-engineering/prompt-engineering-glossary#context-window) ist die maxi | Internal link lacked the locale prefix and led readers to the English page. |
| de | 595 | { Modell: 'GPT-6.2 Astra (OpenAI)', Kontextfenster: '1.050.000 Tokens', 'Ungefähres Wortäquivalent': | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| de | 597 | { Modell: 'Gemini 4 Argon (Google DeepMind)', Kontextfenster: '1.000.000 Tokens', 'Ungefähres Wortäq | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| de | 607 | '**Wichtige Anweisungen zuerst platzieren.** Der System-Prompt wird vor jeder Nutzernachricht verarb | "Under-weighted" instructions overstated the effect; reworded to "more easily missed". |
| de | 608 | '**Temperatur ist kein An-/Ausschalter.** Temperatur 0 für Code-Generierung und sachliche Aufgaben.  | "Use temperature 0" now says "where the model accepts it", since many cloud models reject the setting. |
| de | 609 | '**Token-Anzahl beeinflusst Kosten und Latenz linear.** API-Preisgestaltung erfolgt pro Token (Einga | Cost example assumed one request per user per day without saying so. |
| de | 611 | '**Kontextfenster ≠ Aufmerksamkeitsqualität.** Ein 1.000.000-Token-Kontextfenster bedeutet nicht, da | Unsourced ~50,000-token threshold for RAG removed; advice kept without a number. |
| de | 621 | { Missverständnis: '"Das Modell erinnert sich an unser letztes Gespräch"', 'Was tatsächlich passiert | "Each API call is stateless" was too absolute (stateful APIs store history); now scoped to the model itself. |
| de | 631 | 'Mit PromptQuorums Multi-Modell-Dispatch kannst du jeden Prompt gleichzeitig gegen alle verfügbaren  | Product paragraph implied temperature can be set on every model; now limited to models that accept it. |
| de | 637 | '**LLM-Architektur und -Leistung variieren je nach Trainingsdatenzusammensetzung, Tokenisierungsstra | "Performance varies significantly across regions" had no source; reworded to differences in training data, tokenizers and market rules. |
| de | 638 | '**[Qwen3.6](/prompt-engineering/prompt-engineering-glossary#tokenization) erreicht überlegene Token | Unsourced Qwen claims (tokens per character, 40% saving, 20% CJK training data) replaced with model-card facts. |
| de | 639 | '**Mistral AI positioniert Mistral Small 4 und Mistral Large 4 als für den europäischen Einsatz konz | GDPR/EU AI Act data-filtering and documented-provenance claims conflict with Mistral saying it does not disclose training datasets. |
| de | 640 | '**DeepSeek-V4s Architektur spiegelt seine Trainingszusammensetzung wider**: Die Vortrainingsdaten s | Unsourced claims about DeepSeek training mix, bias and weaker performance in other languages removed; model-card facts instead. |
| de | 646 | '[Grundlagen: Was ist Prompt Engineering?](/prompt-engineering/what-is-prompt-engineering) — wie man | Internal link lacked the locale prefix and led readers to the English page. |
| de | 647 | '[Grundlagen: Kontextfenster erklärt — Warum KI vergisst](/prompt-engineering/context-windows-explai | Internal link lacked the locale prefix and led readers to the English page. |
| de | 648 | '[Grundlagen: Tokens, Kosten & Limits: Die Ökonomie des KI-Promptings](/prompt-engineering/tokens-co | Related-reading line updated for the current model name or link. |
| de | 649 | '[Grundlagen: KI-Halluzinationen erklärt — Warum LLMs Dinge erfinden](/prompt-engineering/ai-halluci | Internal link lacked the locale prefix and led readers to the English page. |
| de | 655 | '**Beginnen Sie mit Tokens: Verstehen Sie, dass LLMs keine Buchstaben oder Wörter sehen, sondern Tok | How-to step: dropped the unverified Anthropic online tokenizer and corrected the ChatGPT split to two tokens. |
| de | 658 | '**Experimentieren Sie mit Temperature und Top-p, um zu sehen, wie sie den Output verändern.** Erzeu | Experiment step now says to use a local AI model, because many cloud models reject or ignore temperature/top-p. |
| de | 659 | '**Verstehen Sie Kontextfenster: Das Modell „sieht" nur ein festes Fenster der jüngsten Tokens.** Da | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| de | 668 | a: 'Nein. LLMs verstehen Text nicht im menschlichen Sinne. Sie sagen das statistisch wahrscheinlichs | FAQ vocabulary range updated (100,000-200,000). |
| de | 672 | a: 'Ein Token ist die kleinste Einheit, die ein LLM verarbeitet — etwa 0,75 Wörter auf Englisch und  | FAQ: removed the unverified BPE attribution to named models and the fixed Chinese/Japanese ratio. |
| de | 676 | a: 'Die Temperatur steuert, wie zufällig das Modell aus seiner Wahrscheinlichkeitsverteilung sampelt | FAQ: added that many cloud frontier models no longer accept temperature/top-p. |
| de | 680 | a: 'Der Transformer-Attention-Mechanismus gewichtet Tokens am Anfang und Ende des Kontextfensters st | Removed "Stanford", "systematically underweights" and the unsourced ~2,000-token / first 10-15% thresholds; reworded to the measured performance drop. |
| de | 688 | a: 'Das Kontextfenster umfasst den gesamten Text, den das Modell während eines Inferenzaufrufs sehen | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| de | 692 | a: 'Der "Lost in the Middle"-Effekt, dokumentiert von Liu et al. (2023) an der Stanford University,  | Removed "Stanford", "systematically underweights" and the unsourced ~2,000-token / first 10-15% thresholds; reworded to the measured performance drop. |
| de | 696 | a: 'RLHF ist eine Post-Training-Technik, bei der menschliche Bewerter Modellausgaben beurteilen, ein | Constitutional AI was described as an RLHF add-on and tied to Claude Opus 5.5 specifically; now matches the 2022 paper (self-critique and AI feedback). |
| de | 699 | q: 'Was ist der Unterschied zwischen GPT-6.2 Astra, Claude und Gemini in der Architektur?', | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| de | 700 | a: 'Alle drei sind transformerbasierte LLMs, unterscheiden sich aber in Skalierung und Post-Training | Comparison answer now states what Anthropic itself says (a written constitution shapes training) instead of naming Constitutional AI for the current model. |
| de | 704 | a: 'Auf Englisch entsprechen 1.000 Wörter ungefähr 1.300–1.350 Tokens. Etwa 1 Token = 0,75 Wörter. F | FAQ: unsourced "1,000 Chinese/Japanese words = 2,000 tokens" removed; count with the model's tokenizer. |
| de | 708 | a: 'Die Temperatur schärft oder verflacht die gesamte Wahrscheinlichkeitsverteilung — Temperatur 0 = | FAQ: added that many cloud frontier models no longer accept temperature/top-p. |
| de | 716 | '[Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/a | Source description overstated the Liu et al. paper (attention bias, Stanford-only); now says what it measured. |
| de | 718 | '[OpenAI. Tokenizer-Dokumentation](https://platform.openai.com/docs/guides/tokens) — interaktiver Le | Source link led to a 404; replaced with the verified tiktoken repository. |
| es | 736 | seoTitle: 'Cómo funcionan los LLMs: tokens, attention e inferencia', | Title rewritten: within the locale length budget, search wording first, year removed. |
| es | 737 | metaDescription: 'Los LLMs predicen tokens por probabilidad, no por significado. Aprende tokenizació | Meta description rewritten: the old one promised benchmarks or regional detail the page does not deliver. |
| es | 738 | dateModified: '2026-10-19', | Freshness metadata moved to 2026-12-18. |
| es | 749 | { '@type': 'ListItem', position: 2, name: 'El modelo recuerda nuestra última conversación', descript | "Each API call is stateless" was too absolute (stateful APIs store history); now scoped to the model itself. |
| es | 763 | dateModified: '2026-10-19', | Freshness metadata moved to 2026-12-18. |
| es | 764 | keywords: ['grandes modelos de lenguaje', 'arquitectura LLM', 'transformer', 'tokenización', 'mecani | Keyword/schema entity updated to the current model name. |
| es | 766 | { '@type': 'SoftwareApplication', name: 'GPT-6.2 Astra' }, | Keyword/schema entity updated to the current model name. |
| es | 768 | { '@type': 'SoftwareApplication', name: 'Gemini 4 Argon' }, | Keyword/schema entity updated to the current model name. |
| es | 773 | author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/ | Inline author object replaced by the shared authorPerson(). |
| es | 777 | gammaDescription: 'El deck cubre: cómo la tokenización convierte texto en IDs de token, cómo el tran | Slide description said transformer attention creates the lost-in-the-middle effect; the cited paper measures performance, not the cause. |
| es | 787 | 'Cuando escribes un prompt, el modelo convierte tu texto en una secuencia de IDs de token numéricos, | Vocabulary range 50,000-100,000 was below current tokenizers (o200k_base has about 200,000); now 100,000-200,000. |
| es | 788 | 'Esta arquitectura explica varios comportamientos que confunden a los usuarios: por qué los LLMs "[a | Internal link lacked the locale prefix and led readers to the English page. |
| es | 805 | '**1 token ≈ 0.75 palabras en inglés.** Un documento de 1.000 palabras usa ~1.300 tokens. El chino y | Removed the fixed Chinese/Japanese ratio (0.5 words per token, twice as many, 50% denser): no source supports it; OpenAI only says other languages differ. |
| es | 806 | '**[La temperatura](/prompt-engineering/prompt-engineering-glossary#temperature) controla creativida | Temperature summary tightened (close to deterministic, not guaranteed) and notes that many cloud models no longer accept the setting. |
| es | 807 | '**Los [context windows](/prompt-engineering/prompt-engineering-glossary#context-window) no son memo | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| es | 808 | '**La posición importa.** El [attention](/prompt-engineering/prompt-engineering-glossary#attention)  | Takeaway reworded in the same update (RLHF / position bullet); the position point remains in the neighbouring bullet without the mechanism claim. |
| es | 809 | '**[RLHF](/prompt-engineering/prompt-engineering-glossary#rlhf) da forma al comportamiento, no a la  | Internal link lacked the locale prefix and led readers to the English page. |
| es | 813 | title: '[Tokenización](/prompt-engineering/prompt-engineering-glossary#tokenization): Cómo el texto  | Internal link lacked the locale prefix and led readers to the English page. |
| es | 815 | '**Antes de que un LLM pueda procesar cualquier texto, debe convertirlo en una secuencia de IDs de t | Said GPT-6.2/6.3 Astra, Claude and Gemini use BPE: not published for these models; now limited to OpenAI's published tiktoken tokenizers. |
| es | 816 | 'La tokenización depende del idioma. El texto en inglés promedia aproximadamente 1 token por 0.75 pa | Removed the fixed Chinese/Japanese ratio (0.5 words per token, twice as many, 50% denser): no source supports it; OpenAI only says other languages differ. |
| es | 823 | { 'Texto de entrada': '"ChatGPT"', Tokens: '"Chat", "G", "PT"', 'Número de tokens': '3' }, | Token split and count re-run with tiktoken o200k_base: "ChatGPT" is 2 tokens. |
| es | 824 | { 'Texto de entrada': '"你好世界" (Hola mundo, chino)', Tokens: '"你好", "世界"', 'Número de tokens': '2–4 s | Range 2-4 replaced by the counted value, 2 tokens with o200k_base. |
| es | 832 | 'Una implicación práctica clave: el efecto "lost in the middle". La investigación de Liu et al. (202 | Removed "Stanford", "systematically underweights" and the unsourced ~2,000-token / first 10-15% thresholds; reworded to the measured performance drop. |
| es | 839 | 'Durante el pretraining, el modelo procesa un corpus masivo — Meta publicó una cifra de aproximadame | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| es | 843 | '**Pretraining:** Predicción no supervisada del siguiente token en datos a escala web. Codifica patr | Open-weight parameter range 7B-405B was outdated. |
| es | 845 | '**RLHF / DPO:** Las preferencias humanas dirigen el modelo hacia outputs útiles, inofensivos y hone | DPO use by Mistral was not verified; limited to Llama 3. |
| es | 846 | '**Constitutional AI (Anthropic):** Claude se entrena adicionalmente usando un conjunto de principio | Constitutional AI was described as an RLHF add-on and tied to Claude Opus 5.5 specifically; now matches the 2022 paper (self-critique and AI feedback). |
| es | 852 | '**Durante la inferencia, el modelo genera el output token a token — calculando una distribución de  | Internal link lacked the locale prefix and led readers to the English page. |
| es | 865 | title: '[Context Windows](/prompt-engineering/prompt-engineering-glossary#context-window): Lo que el | Internal link lacked the locale prefix and led readers to the English page. |
| es | 867 | '**El [context window](/prompt-engineering/prompt-engineering-glossary#context-window) es el número  | Internal link lacked the locale prefix and led readers to the English page. |
| es | 873 | { Modelo: 'GPT-6.2 Astra (OpenAI)', 'Context window': '1.050.000 tokens', 'Equivalente aproximado en | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| es | 875 | { Modelo: 'Gemini 4 Argon (Google DeepMind)', 'Context window': '1.000.000 tokens', 'Equivalente apr | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| es | 885 | '**Pon las instrucciones críticas al principio.** El system prompt se procesa antes que cualquier us | "Under-weighted" instructions overstated the effect; reworded to "more easily missed". |
| es | 886 | '**La temperatura es un dial, no un interruptor binario.** Usa temperatura 0 para generación de códi | "Use temperature 0" now says "where the model accepts it", since many cloud models reject the setting. |
| es | 887 | '**El número de tokens afecta al coste y la latencia de forma lineal.** Los precios de la API son po | Cost example assumed one request per user per day without saying so. |
| es | 889 | '**Context window ≠ calidad de attention.** Un context window de 1.000.000 tokens no significa que e | Unsourced ~50,000-token threshold for RAG removed; advice kept without a number. |
| es | 900 | { 'Concepto erróneo': '"El modelo recuerda nuestra última conversación"', 'Qué ocurre realmente': 'C | "Each API call is stateless" was too absolute (stateful APIs store history); now scoped to the model itself. |
| es | 910 | 'Usando el dispatch multi-modelo de PromptQuorum, puedes ejecutar cualquier prompt simultáneamente c | Product paragraph implied temperature can be set on every model; now limited to models that accept it. |
| es | 916 | '**La arquitectura y el rendimiento de los LLMs varían significativamente según la composición de lo | "Performance varies significantly across regions" had no source; reworded to differences in training data, tokenizers and market rules. |
| es | 917 | '**[Qwen3.6](/prompt-engineering/prompt-engineering-glossary#tokenization) logra una eficiencia de t | Unsourced Qwen claims (tokens per character, 40% saving, 20% CJK training data) replaced with model-card facts. |
| es | 918 | '**Mistral AI presenta Mistral Small 4 y Mistral Large 4 como diseñados para el despliegue europeo** | GDPR/EU AI Act data-filtering and documented-provenance claims conflict with Mistral saying it does not disclose training datasets. |
| es | 919 | '**La arquitectura de DeepSeek-V4 refleja su composición de entrenamiento**: los datos de pretrainin | Unsourced claims about DeepSeek training mix, bias and weaker performance in other languages removed; model-card facts instead. |
| es | 925 | '[Fundamentals: What Is Prompt Engineering?](/es/prompt-engineering/what-is-prompt-engineering) — có | Related-reading title was left in English on the Spanish page. |
| es | 926 | '[Fundamentals: Context Windows Explained — Why AI Forgets](/es/prompt-engineering/context-windows-e | Related-reading title was left in English on the Spanish page. |
| es | 927 | '[Fundamentals: Tokens, Costs & Limits: The Economics of AI Prompting](/es/prompt-engineering/tokens | Related-reading line updated for the current model name or link. |
| es | 928 | '[Fundamentals: AI Hallucinations Explained — Why LLMs Make Things Up](/es/prompt-engineering/ai-hal | Related-reading title was left in English on the Spanish page. |
| es | 929 | '[AI Limitations: What LLMs Can\'t Do](/es/prompt-engineering/ai-limitations-what-llms-cant-do) — la | Related-reading title was left in English on the Spanish page. |
| es | 935 | '**Empieza con los tokens: entiende que los LLMs no ven letras ni palabras, ven tokens (unidades de  | How-to step: dropped the unverified Anthropic online tokenizer and corrected the ChatGPT split to two tokens. |
| es | 937 | '**Entiende por qué los LLMs alucinan: predicen "tokens probables siguientes" basándose en patrones  | "Nothing persists between sessions" was absolute; now scoped to the model itself. |
| es | 938 | '**Experimenta con temperatura y top-p para ver cómo cambian el output.** Genera texto a T=0.0 (dete | Experiment step now says to use a local AI model, because many cloud models reject or ignore temperature/top-p. |
| es | 939 | '**Entiende los context windows: el modelo "ve" solo una ventana fija de tokens recientes.** La vent | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| es | 948 | a: 'No. Los LLMs no entienden el texto en el sentido humano. Predicen el token siguiente estadística | FAQ vocabulary range updated (100,000-200,000). |
| es | 952 | a: 'Un token es la unidad más pequeña que procesa un LLM — aproximadamente 0.75 palabras en inglés y | FAQ: removed the unverified BPE attribution to named models and the fixed Chinese/Japanese ratio. |
| es | 956 | a: 'La temperatura controla con qué aleatoriedad el modelo toma muestras de su distribución de proba | FAQ: added that many cloud frontier models no longer accept temperature/top-p. |
| es | 960 | a: 'El transformer attention tiende a ponderar más los tokens cerca del inicio y el final del contex | Claim that attention weights the start and end more heavily overstated the source; now states the measured tendency, or the item was reworded. |
| es | 968 | a: 'El context window es todo el texto que el modelo puede ver durante una sola llamada de inferenci | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| es | 972 | a: 'El efecto "lost in the middle", documentado por Liu et al. (2023) en Stanford, muestra que el tr | Removed "Stanford", "systematically underweights" and the unsourced ~2,000-token / first 10-15% thresholds; reworded to the measured performance drop. |
| es | 976 | a: 'RLHF usa evaluadores humanos para puntuar outputs, entrena un modelo de recompensa y ajusta el L | Constitutional AI was described as an RLHF add-on and tied to Claude Opus 5.5 specifically; now matches the 2022 paper (self-critique and AI feedback). |
| es | 979 | q: '¿Cuál es la diferencia entre GPT-6.2 Astra, Claude y Gemini arquitecturalmente?', | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| es | 980 | a: 'Los tres son LLMs basados en transformer pero difieren en escala y post-entrenamiento. GPT-6.2 A | Comparison answer now states what Anthropic itself says (a written constitution shapes training) instead of naming Constitutional AI for the current model. |
| es | 984 | a: 'En inglés, 1.000 palabras ≈ 1.300–1.350 tokens. Aproximadamente 1 token = 0.75 palabras. Para el | FAQ: unsourced "1,000 Chinese/Japanese words = 2,000 tokens" removed; count with the model's tokenizer. |
| es | 988 | a: 'La temperatura aguza o aplana toda la distribución de probabilidad — temperatura 0 = determinist | FAQ: added that many cloud frontier models no longer accept temperature/top-p. |
| es | 996 | '[Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/a | Source description overstated the Liu et al. paper (attention bias, Stanford-only); now says what it measured. |
| es | 998 | '[OpenAI. Tokenizer Documentation](https://platform.openai.com/docs/guides/tokens) — guía interactiv | Source link led to a 404; replaced with the verified tiktoken repository. |
| ar | 1014 | seoTitle: 'كيف تعمل نماذج ⁨LLMs⁩: الرموز والانتباه والاستدلال', | Title rewritten: within the locale length budget, search wording first, year removed. |
| ar | 1015 | metaDescription: 'نماذج ⁨LLMs⁩ تتنبأ بالرموز عبر توزيعات الاحتمال لا بالفهم. تعلّم التحليل إلى رموز، | Meta description rewritten: the old one promised benchmarks or regional detail the page does not deliver. |
| ar | 1016 | dateModified: '2026-10-19', | Freshness metadata moved to 2026-12-18. |
| ar | 1027 | { '@type': 'ListItem', position: 2, name: 'النموذج يتذكر محادثتنا الأخيرة', description: 'كل استدعاء | "Each API call is stateless" was too absolute (stateful APIs store history); now scoped to the model itself. |
| ar | 1041 | dateModified: '2026-10-19', | Freshness metadata moved to 2026-12-18. |
| ar | 1042 | keywords: ['نماذج اللغة الكبيرة', 'بنية LLM', 'محوّل', 'تحليل إلى رموز', 'آلية الانتباه', 'RLHF', 'د | Keyword/schema entity updated to the current model name. |
| ar | 1044 | { '@type': 'SoftwareApplication', name: 'GPT-6.2 Astra' }, | Keyword/schema entity updated to the current model name. |
| ar | 1046 | { '@type': 'SoftwareApplication', name: 'Gemini 4 Argon' }, | Keyword/schema entity updated to the current model name. |
| ar | 1051 | author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/ | Inline author object replaced by the shared authorPerson(). |
| ar | 1055 | gammaDescription: 'يغطي العرض التقديمي: كيف يحوّل التحليل إلى رموز النصَّ إلى معرّفات، وكيف يُنشئ ان | Slide description said transformer attention creates the lost-in-the-middle effect; the cited paper measures performance, not the cause. |
| ar | 1065 | 'عندما تكتب تلقيحاً، يحوّل النموذج نصّك إلى تسلسل من معرّفات الرموز الرقمية، ويمرّرها عبر عشرات طبقا | Vocabulary range 50,000-100,000 was below current tokenizers (o200k_base has about 200,000); now 100,000-200,000. |
| ar | 1083 | '**1 رمز ≈ 0.75 كلمة بالإنجليزية.** مستند من 1,000 كلمة يستخدم ~1,300 رمز. الصينية واليابانية أكثف ب | Removed the fixed Chinese/Japanese ratio (0.5 words per token, twice as many, 50% denser): no source supports it; OpenAI only says other languages differ. |
| ar | 1084 | '**[درجة الحرارة](/prompt-engineering/prompt-engineering-glossary#temperature) تتحكم في الإبداع مقاب | Temperature summary tightened (close to deterministic, not guaranteed) and notes that many cloud models no longer accept the setting. |
| ar | 1085 | '**[نوافذ السياق](/prompt-engineering/prompt-engineering-glossary#context-window) ليست ذاكرة.** GPT- | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ar | 1086 | '**الموضع مهم.** يُرجّح [الانتباه](/prompt-engineering/prompt-engineering-glossary#attention) في الم | Takeaway reworded in the same update (RLHF / position bullet); the position point remains in the neighbouring bullet without the mechanism claim. |
| ar | 1087 | '**[RLHF](/prompt-engineering/prompt-engineering-glossary#rlhf) يُشكّل السلوك لا القدرة.** الرفض وال | Internal link lacked the locale prefix and led readers to the English page. |
| ar | 1091 | title: '[التحليل إلى رموز](/prompt-engineering/prompt-engineering-glossary#tokenization): كيف يتحوّل | Internal link lacked the locale prefix and led readers to the English page. |
| ar | 1093 | '**قبل أن يتمكن نموذج LLM من معالجة أي نص، يجب تحويله إلى تسلسل من معرّفات الرموز الصحيحة — وهذه الع | Said GPT-6.2/6.3 Astra, Claude and Gemini use BPE: not published for these models; now limited to OpenAI's published tiktoken tokenizers. |
| ar | 1094 | 'يعتمد التحليل إلى رموز على اللغة. يبلغ متوسط النص الإنجليزي حوالي رمز واحد لكل 0.75 كلمة. أما الصين | Removed the fixed Chinese/Japanese ratio (0.5 words per token, twice as many, 50% denser): no source supports it; OpenAI only says other languages differ. |
| ar | 1101 | { 'نص المدخل': '"ChatGPT"', 'الرموز': '"Chat"، "G"، "PT"', 'عدد الرموز': '3' }, | Token split and count re-run with tiktoken o200k_base: "ChatGPT" is 2 tokens. |
| ar | 1102 | { 'نص المدخل': '"你好世界" (مرحبا بالعالم، صينية)', 'الرموز': '"你好"، "世界"', 'عدد الرموز': '2–4 حسب النمو | Range 2-4 replaced by the counted value, 2 tokens with o200k_base. |
| ar | 1110 | 'إحدى التداعيات العملية الرئيسية: تأثير "الضياع في المنتصف". تُظهر أبحاث Liu et al. (2023) في ستانفو | Removed "Stanford", "systematically underweights" and the unsourced ~2,000-token / first 10-15% thresholds; reworded to the measured performance drop. |
| ar | 1117 | 'خلال التدريب المسبق، يعالج النموذج مجموعة بيانات ضخمة — نشرت Meta رقماً يقارب 15 تريليون رمز لعائلة | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ar | 1121 | '**التدريب المسبق:** التنبؤ غير الخاضع للإشراف بالرمز التالي على بيانات نطاق الويب. يُرمّز أنماط الل | Open-weight parameter range 7B-405B was outdated. |
| ar | 1123 | '**RLHF / DPO:** تُوجّه التفضيلات البشرية النموذج نحو مخرجات مفيدة وغير ضارة وصادقة. DPO (التحسين ال | DPO use by Mistral was not verified; limited to Llama 3. |
| ar | 1124 | '**الذكاء الاصطناعي الدستوري (Anthropic):** يُدرَّب Claude إضافياً باستخدام مجموعة من المبادئ ("الدس | Constitutional AI was described as an RLHF add-on and tied to Claude Opus 5.5 specifically; now matches the 2022 paper (self-critique and AI feedback). |
| ar | 1130 | '**خلال الاستدلال، يُولّد النموذج المخرج رمزاً تلو الآخر — محسوباً توزيعاً احتمالياً على كامل المفرد | Internal link lacked the locale prefix and led readers to the English page. |
| ar | 1143 | title: '[نوافذ السياق](/prompt-engineering/prompt-engineering-glossary#context-window): ما يراه النم | Internal link lacked the locale prefix and led readers to the English page. |
| ar | 1145 | '**[نافذة السياق](/prompt-engineering/prompt-engineering-glossary#context-window) هي الحد الأقصى لعد | Internal link lacked the locale prefix and led readers to the English page. |
| ar | 1151 | { 'النموذج': 'GPT-6.2 Astra (OpenAI)', 'نافذة السياق': '1,050,000 رمز', 'ما يعادله تقريباً بالكلمات' | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ar | 1153 | { 'النموذج': 'Gemini 4 Argon (Google DeepMind)', 'نافذة السياق': '1,000,000 رمز', 'ما يعادله تقريباً | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ar | 1163 | '**ضع التعليمات الحاسمة في البداية.** يُعالَج التلقيح النظامي قبل أي رسالة مستخدم. التعليمات المدفون | "Under-weighted" instructions overstated the effect; reworded to "more easily missed". |
| ar | 1164 | '**درجة الحرارة مقياس تدريجي لا مفتاح ثنائي.** استخدم درجة الحرارة 0 لتوليد الكود والمهام الواقعية.  | "Use temperature 0" now says "where the model accepts it", since many cloud models reject the setting. |
| ar | 1165 | '**عدد الرموز يؤثر على التكلفة والكمون خطياً.** أسعار الواجهة البرمجية لكل رمز (مدخل ومخرج). تلقيح ن | Cost example assumed one request per user per day without saying so. |
| ar | 1167 | '**نافذة السياق ≠ جودة الانتباه.** نافذة سياق من 1,000,000 رمز لا تعني انتباه النموذج المتساوي لجميع | Unsourced ~50,000-token threshold for RAG removed; advice kept without a number. |
| ar | 1177 | { 'المفهوم الخاطئ': '"النموذج يتذكر محادثتنا الأخيرة"', 'ما يحدث فعلاً': 'كل استدعاء API لا حالة له؛ | "Each API call is stateless" was too absolute (stateful APIs store history); now scoped to the model itself. |
| ar | 1187 | 'باستخدام إرسال PromptQuorum متعدد النماذج، يمكنك تشغيل أي تلقيح في آنٍ واحد ضد جميع النماذج المتاحة | Product paragraph implied temperature can be set on every model; now limited to models that accept it. |
| ar | 1193 | '**تتباين بنية نماذج LLM وأداؤها تبايناً ملحوظاً بحسب تكوين بيانات التدريب واستراتيجية التحليل إلى ر | "Performance varies significantly across regions" had no source; reworded to differences in training data, tokenizers and market rules. |
| ar | 1194 | '**[Qwen3.6](/prompt-engineering/prompt-engineering-glossary#tokenization) يحقق كفاءة تحليل رموز متف | Unsourced Qwen claims (tokens per character, 40% saving, 20% CJK training data) replaced with model-card facts. |
| ar | 1195 | 'تُقدّم Mistral AI طراز Mistral Small 4 وMistral Large 4 كطرازين مصمَّمين للنشر الأوروبي**، وتذكر أن | GDPR/EU AI Act data-filtering and documented-provenance claims conflict with Mistral saying it does not disclose training datasets. |
| ar | 1196 | '**تعكس بنية DeepSeek-V4 تكوين تدريبه**: تميل بيانات التدريب المسبق بقوة نحو الصينية والإنجليزية، مع | Unsourced claims about DeepSeek training mix, bias and weaker performance in other languages removed; model-card facts instead. |
| ar | 1203 | '[الأساسيات: نوافذ السياق — لماذا تنسى الذكاء الاصطناعي](/ar/prompt-engineering/context-windows-expl | Arabic verb agreement fixed. |
| ar | 1204 | '[الأساسيات: الرموز والتكاليف والحدود: اقتصاديات تلقيح الذكاء الاصطناعي](/ar/prompt-engineering/toke | Related-reading line updated for the current model name or link. |
| ar | 1212 | '**ابدأ بالرموز: افهم أن نماذج LLM لا ترى حروفاً أو كلمات، بل ترى رموزاً (وحدات فرعية للكلمات)، عادة | How-to step: dropped the unverified Anthropic online tokenizer and corrected the ChatGPT split to two tokens. |
| ar | 1214 | '**افهم لماذا تُهلوس نماذج LLM: إنها تتنبأ بـ"الرموز التالية المحتملة" بناءً على أنماط بيانات التدري | "Nothing persists between sessions" was absolute; now scoped to the model itself. |
| ar | 1215 | '**جرّب درجة الحرارة وtop-p لترى كيف تُغيّر المخرج.** ولّد نصاً عند T=0.0 (حتمي) وT=0.7 (متنوع لكن م | Experiment step now says to use a local AI model, because many cloud models reject or ignore temperature/top-p. |
| ar | 1216 | '**افهم نوافذ السياق: النموذج "يرى" فقط نافذة ثابتة من الرموز الأخيرة.** نافذة 1.05M رمز لـGPT-6.2 A | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ar | 1225 | a: 'لا. لا تفهم نماذج LLM النص بالمعنى البشري. إنها تتنبأ بالرمز التالي الأكثر احتمالاً إحصائياً بنا | FAQ vocabulary range updated (100,000-200,000). |
| ar | 1229 | a: 'الرمز هو أصغر وحدة تعالجها نماذج LLM — حوالي 0.75 كلمة بالإنجليزية و0.5 كلمة بالصينية أو اليابان | FAQ: removed the unverified BPE attribution to named models and the fixed Chinese/Japanese ratio. |
| ar | 1233 | a: 'درجة الحرارة تتحكم في مدى عشوائية أخذ النموذج عيّنات من توزيع احتمالاته. درجة الحرارة 0 دائماً ت | FAQ: added that many cloud frontier models no longer accept temperature/top-p. |
| ar | 1237 | a: 'يميل انتباه المحوّل إلى إعطاء وزن أكبر للرموز قرب بداية ونهاية نافذة السياق مقارنةً بالرموز في ا | Claim that attention weights the start and end more heavily overstated the source; now states the measured tendency, or the item was reworded. |
| ar | 1245 | a: 'نافذة السياق هي كل النص الذي يستطيع النموذج رؤيته أثناء استدعاء استدلال واحد — التلقيح النظامي و | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ar | 1249 | a: 'تأثير "الضياع في المنتصف"، الموثّق من Liu et al. (2023) في ستانفورد، يُظهر أن انتباه المحوّل يُق | Removed "Stanford", "systematically underweights" and the unsourced ~2,000-token / first 10-15% thresholds; reworded to the measured performance drop. |
| ar | 1253 | a: 'يستخدم RLHF مُقيّمين بشريين لتقييم المخرجات، ويُدرّب نموذج مكافأة، ويضبط نموذج LLM لتعظيم المكاف | Constitutional AI was described as an RLHF add-on and tied to Claude Opus 5.5 specifically; now matches the 2022 paper (self-critique and AI feedback). |
| ar | 1256 | q: 'ما الفرق المعماري بين GPT-6.2 Astra وClaude وGemini؟', | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ar | 1257 | a: 'الثلاثة نماذج LLM قائمة على المحوّل لكنها تختلف في الحجم وما بعد التدريب. GPT-6.2 Astra (OpenAI) | Comparison answer now states what Anthropic itself says (a written constitution shapes training) instead of naming Constitutional AI for the current model. |
| ar | 1261 | a: 'بالإنجليزية، 1,000 كلمة ≈ 1,300–1,350 رمز. تقريباً 1 رمز = 0.75 كلمة. للصينية أو اليابانية، استخ | FAQ: unsourced "1,000 Chinese/Japanese words = 2,000 tokens" removed; count with the model's tokenizer. |
| ar | 1265 | a: 'درجة الحرارة تُحدّد أو تُسطّح توزيع الاحتمالات بأكمله — درجة الحرارة 0 = حتمي، 1.0 = قياسي، 2.0  | FAQ: added that many cloud frontier models no longer accept temperature/top-p. |
| ar | 1273 | '[Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/a | Source description overstated the Liu et al. paper (attention bias, Stanford-only); now says what it measured. |
| ar | 1275 | '[OpenAI. Tokenizer Documentation](https://platform.openai.com/docs/guides/tokens) — دليل تفاعلي لعد | Source link led to a 404; replaced with the verified tiktoken repository. |
| fr | 1291 | seoTitle: 'Comment fonctionnent les LLM : tokens, attention et inférence 2026', | Title rewritten: within the locale length budget, search wording first, year removed. |
| fr | 1292 | metaDescription: 'Les LLM prédisent les tokens par distribution probabiliste, pas par compréhension. | Meta description rewritten: the old one promised benchmarks or regional detail the page does not deliver. |
| fr | 1294 | dateModified: '2026-10-19', | Freshness metadata moved to 2026-12-18. |
| fr | 1304 | { '@type': 'ListItem', position: 2, name: 'Le modèle se souvient de notre dernière conversation', de | "Each API call is stateless" was too absolute (stateful APIs store history); now scoped to the model itself. |
| fr | 1318 | dateModified: '2026-10-19', | Freshness metadata moved to 2026-12-18. |
| fr | 1319 | keywords: ['grands modèles de langage', 'architecture LLM', 'transformer', 'tokenisation', 'mécanism | Keyword/schema entity updated to the current model name. |
| fr | 1321 | { '@type': 'SoftwareApplication', name: 'GPT-6.2 Astra' }, | Keyword/schema entity updated to the current model name. |
| fr | 1323 | { '@type': 'SoftwareApplication', name: 'Gemini 4 Argon' }, | Keyword/schema entity updated to the current model name. |
| fr | 1330 | gammaDescription: 'Le diaporama ci-dessous couvre : la tokenisation convertit le texte en ID de jeto | Slide description said transformer attention creates the lost-in-the-middle effect; the cited paper measures performance, not the cause. |
| fr | 1340 | 'Lorsque vous saisissez un prompt, le modèle convertit votre texte en une séquence d\'identifiants d | Vocabulary range 50,000-100,000 was below current tokenizers (o200k_base has about 200,000); now 100,000-200,000. |
| fr | 1341 | 'Cette architecture explique plusieurs comportements qui désorientent les utilisateurs : pourquoi le | Internal link lacked the locale prefix and led readers to the English page. |
| fr | 1358 | '**1 token ≈ 0,75 mot en anglais.** Un document de 1 000 mots utilise ~1 300 tokens. Le chinois et l | Removed the fixed Chinese/Japanese ratio (0.5 words per token, twice as many, 50% denser): no source supports it; OpenAI only says other languages differ. |
| fr | 1359 | '**La [température](/prompt-engineering/prompt-engineering-glossary#temperature) contrôle créativité | Temperature summary tightened (close to deterministic, not guaranteed) and notes that many cloud models no longer accept the setting. |
| fr | 1360 | '**Les [fenêtres de contexte](/prompt-engineering/prompt-engineering-glossary#context-window) ne son | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| fr | 1361 | '**La position est déterminante.** Le mécanisme d\'[attention](/prompt-engineering/prompt-engineerin | Claim that attention weights the start and end more heavily overstated the source; now states the measured tendency, or the item was reworded. |
| fr | 1362 | '**Le [RLHF](/prompt-engineering/prompt-engineering-glossary#rlhf) façonne le comportement, pas les  | Internal link lacked the locale prefix and led readers to the English page. |
| fr | 1366 | title: '[Tokenisation](/prompt-engineering/prompt-engineering-glossary#tokenization) : comment le te | Internal link lacked the locale prefix and led readers to the English page. |
| fr | 1368 | '**Avant qu\'un LLM puisse traiter du texte, il doit le convertir en une séquence d\'identifiants de | Said GPT-6.2/6.3 Astra, Claude and Gemini use BPE: not published for these models; now limited to OpenAI's published tiktoken tokenizers. |
| fr | 1369 | 'La tokenisation dépend de la langue. Le texte anglais représente en moyenne 1 token pour 0,75 mots. | Removed the fixed Chinese/Japanese ratio (0.5 words per token, twice as many, 50% denser): no source supports it; OpenAI only says other languages differ. |
| fr | 1376 | { 'Texte d\'entrée': '"ChatGPT"', Tokens: '"Chat", "G", "PT"', 'Nombre de tokens': '3' }, | Token split and count re-run with tiktoken o200k_base: "ChatGPT" is 2 tokens. |
| fr | 1377 | { 'Texte d\'entrée': '"你好世界" (Bonjour monde, chinois)', Tokens: '"你好", "世界"', 'Nombre de tokens': '2 | Range 2-4 replaced by the counted value, 2 tokens with o200k_base. |
| fr | 1385 | 'Une implication pratique majeure : l\'effet « lost in the middle ». Les recherches de Liu et al. (2 | Removed "Stanford", "systematically underweights" and the unsourced ~2,000-token / first 10-15% thresholds; reworded to the measured performance drop. |
| fr | 1392 | 'Pendant le pré-entraînement, le modèle traite un corpus massif — Meta a publié un ordre de grandeur | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| fr | 1396 | '**Pré-entraînement :** Prédiction non supervisée du prochain token sur des données à l\'échelle du  | Open-weight parameter range 7B-405B was outdated. |
| fr | 1398 | '**RLHF / DPO :** Les préférences humaines orientent le modèle vers des sorties utiles, inoffensives | DPO use by Mistral was not verified; limited to Llama 3. |
| fr | 1399 | '**Constitutional AI (Anthropic) :** Claude est en plus entraîné avec un ensemble de principes (« co | Constitutional AI was described as an RLHF add-on and tied to Claude Opus 5.5 specifically; now matches the 2022 paper (self-critique and AI feedback). |
| fr | 1405 | '**Pendant l\'inférence, le modèle génère la sortie token par token — calcule une distribution de pr | Internal link lacked the locale prefix and led readers to the English page. |
| fr | 1418 | title: '[Fenêtres de contexte](/prompt-engineering/prompt-engineering-glossary#context-window) : ce  | Internal link lacked the locale prefix and led readers to the English page. |
| fr | 1420 | '**La [fenêtre de contexte](/prompt-engineering/prompt-engineering-glossary#context-window) est le n | Internal link lacked the locale prefix and led readers to the English page. |
| fr | 1426 | { Modèle: 'GPT-6.2 Astra (OpenAI)', 'Fenêtre de contexte': '1 050 000 tokens', 'Équivalent en mots a | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| fr | 1428 | { Modèle: 'Gemini 4 Argon (Google DeepMind)', 'Fenêtre de contexte': '1 000 000 tokens', 'Équivalent | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| fr | 1438 | '**Placez les instructions critiques en premier.** Le system prompt est traité avant tout message ut | "Under-weighted" instructions overstated the effect; reworded to "more easily missed". |
| fr | 1439 | '**La température est un réglage graduel, pas un interrupteur.** Température 0 pour la génération de | "Use temperature 0" now says "where the model accepts it", since many cloud models reject the setting. |
| fr | 1440 | '**Le nombre de tokens affecte le coût et la latence de façon linéaire.** La tarification API est pa | "Nothing persists between sessions" was absolute; now scoped to the model itself. |
| fr | 1442 | '**Fenêtre de contexte ≠ qualité d\'attention.** Une fenêtre de contexte de 1 000 000 tokens ne sign | Unsourced ~50,000-token threshold for RAG removed; advice kept without a number. |
| fr | 1453 | { 'Idée reçue': '"Le modèle se souvient de notre dernière conversation"', 'Ce qui se passe réellemen | "Each API call is stateless" was too absolute (stateful APIs store history); now scoped to the model itself. |
| fr | 1463 | 'Avec le dispatch multi-modèle de PromptQuorum, vous pouvez exécuter n\'importe quel prompt simultan | Product paragraph implied temperature can be set on every model; now limited to models that accept it. |
| fr | 1469 | '**L\'architecture et les performances des LLMs varient considérablement selon la composition des do | "Performance varies significantly across regions" had no source; reworded to differences in training data, tokenizers and market rules. |
| fr | 1470 | '**[Qwen3.6](/prompt-engineering/prompt-engineering-glossary#tokenization) atteint une efficacité de | Unsourced Qwen claims (tokens per character, 40% saving, 20% CJK training data) replaced with model-card facts. |
| fr | 1471 | '**Mistral AI présente Mistral Small 4 et Mistral Large 4 comme conçus pour le déploiement européen* | GDPR/EU AI Act data-filtering and documented-provenance claims conflict with Mistral saying it does not disclose training datasets. |
| fr | 1472 | '**L\'architecture de DeepSeek-V4 reflète sa composition d\'entraînement** : les données de pré-entr | Unsourced claims about DeepSeek training mix, bias and weaker performance in other languages removed; model-card facts instead. |
| fr | 1478 | '[Fondamentaux : Qu\'est-ce que l\'ingénierie de prompt ?](/prompt-engineering/what-is-prompt-engine | Internal link lacked the locale prefix and led readers to the English page. |
| fr | 1479 | '[Fondamentaux : Fenêtres de contexte expliquées — Pourquoi l\'IA oublie](/prompt-engineering/contex | Internal link lacked the locale prefix and led readers to the English page. |
| fr | 1480 | '[Fondamentaux : Tokens, coûts et limites : l\'économie du prompting IA](/prompt-engineering/tokens- | Related-reading line updated for the current model name or link. |
| fr | 1481 | '[Fondamentaux : Hallucinations IA expliquées — Pourquoi les LLMs inventent](/prompt-engineering/ai- | Internal link lacked the locale prefix and led readers to the English page. |
| fr | 1487 | '**Commencez par les tokens : comprenez que les LLMs ne voient pas de lettres ni de mots, mais des t | How-to step: dropped the unverified Anthropic online tokenizer and corrected the ChatGPT split to two tokens. |
| fr | 1490 | '**Expérimentez avec la température et le top-p pour voir comment ils modifient la sortie.** Générez | Experiment step now says to use a local AI model, because many cloud models reject or ignore temperature/top-p. |
| fr | 1491 | '**Comprenez les fenêtres de contexte : le modèle ne « voit » qu\'une fenêtre fixe des tokens les pl | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| fr | 1500 | a: 'Non. Les LLMs ne comprennent pas le texte au sens humain. Ils prédisent le prochain token statis | FAQ vocabulary range updated (100,000-200,000). |
| fr | 1504 | a: 'Un token est la plus petite unité traitée par un LLM — environ 0,75 mot en anglais et 0,5 mot en | FAQ: removed the unverified BPE attribution to named models and the fixed Chinese/Japanese ratio. |
| fr | 1508 | a: 'La température contrôle avec quelle aléatoire le modèle échantillonne dans sa distribution de pr | FAQ: added that many cloud frontier models no longer accept temperature/top-p. |
| fr | 1512 | a: 'Le mécanisme d\'attention transformer pondère davantage les tokens au début et à la fin de la fe | Claim that attention weights the start and end more heavily overstated the source; now states the measured tendency, or the item was reworded. |
| fr | 1520 | a: 'La fenêtre de contexte englobe tout le texte que le modèle peut voir lors d\'un appel d\'inféren | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| fr | 1524 | a: 'L\'effet « lost in the middle », documenté par Liu et al. (2023) à Stanford, montre que l\'atten | Removed "Stanford", "systematically underweights" and the unsourced ~2,000-token / first 10-15% thresholds; reworded to the measured performance drop. |
| fr | 1528 | a: 'Le RLHF est une technique post-entraînement où des évaluateurs humains notent les sorties, un mo | Constitutional AI was described as an RLHF add-on and tied to Claude Opus 5.5 specifically; now matches the 2022 paper (self-critique and AI feedback). |
| fr | 1531 | q: 'Quelle est la différence architecturale entre GPT-6.2 Astra, Claude et Gemini ?', | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| fr | 1532 | a: 'Tous trois sont des LLMs basés sur transformer mais diffèrent par leur taille et leur post-entra | Comparison answer now states what Anthropic itself says (a written constitution shapes training) instead of naming Constitutional AI for the current model. |
| fr | 1536 | a: 'En anglais, 1 000 mots représentent environ 1 300–1 350 tokens. Soit ~1 token = 0,75 mot. Pour l | FAQ: unsourced "1,000 Chinese/Japanese words = 2,000 tokens" removed; count with the model's tokenizer. |
| fr | 1540 | a: 'La température affûte ou aplatit l\'ensemble de la distribution de probabilités — température 0  | FAQ: added that many cloud frontier models no longer accept temperature/top-p. |
| fr | 1548 | '[Liu et al., 2023. « Lost in the Middle: How Language Models Use Long Contexts »](https://arxiv.org | Source description overstated the Liu et al. paper (attention bias, Stanford-only); now says what it measured. |
| fr | 1550 | '[OpenAI. Documentation du tokeniseur](https://platform.openai.com/docs/guides/tokens) — guide inter | Source link led to a 404; replaced with the verified tiktoken repository. |
| ja | 1568 | seoTitle: 'LLMの実装：トークン・注意・推論の仕組み（2026年版）', | Title rewritten: within the locale length budget, search wording first, year removed. |
| ja | 1569 | metaDescription: 'LLMはトークンを確率分布で予測します（理解ではなく）。トークン化、Transformer注意メカニズム、RLHF、推論パラメータ、モデルベンチマークを学びます。' | Meta description rewritten: the old one promised benchmarks or regional detail the page does not deliver. |
| ja | 1570 | dateModified: '2026-10-19', | Freshness metadata moved to 2026-12-18. |
| ja | 1581 | { '@type': 'ListItem', position: 2, name: 'モデルは私たちの最後の会話を覚えています', description: 'すべてのAPI呼び出しはステートレスです | "Each API call is stateless" was too absolute (stateful APIs store history); now scoped to the model itself. |
| ja | 1595 | dateModified: '2026-10-19', | Freshness metadata moved to 2026-12-18. |
| ja | 1596 | keywords: ['大規模言語モデル', 'LLMアーキテクチャ', 'Transformer', 'トークン化', '注意メカニズム', 'RLHF', '温度', 'コンテキストウィンドウ', | Keyword/schema entity updated to the current model name. |
| ja | 1598 | { '@type': 'SoftwareApplication', name: 'GPT-6.2 Astra' }, | Keyword/schema entity updated to the current model name. |
| ja | 1600 | { '@type': 'SoftwareApplication', name: 'Gemini 4 Argon' }, | Keyword/schema entity updated to the current model name. |
| ja | 1607 | gammaDescription: '以下のスライドデッキは次をカバーします：テキストをトークンIDに変換するトークン化、トランスフォーマーアテンションが「中間で失われる」効果を作成する方法、RLHF | Slide description said transformer attention creates the lost-in-the-middle effect; the cited paper measures performance, not the cause. |
| ja | 1616 | '**LLM（大規模言語モデル）は、トランスフォーマーベースのニューラルネットワークで、与えられた入力シーケンスの最も可能性の高い次のトークンを予測するように訓練されています — データベース、検索エ | Japanese text said tens of billions of words; the English source says hundreds of billions. |
| ja | 1617 | 'プロンプトを入力すると、モデルはテキストを数値トークンIDのシーケンスに変換し、数十のトランスフォーマーレイヤーを通して渡し、そのボキャブラリー全体（通常50,000〜100,000トークン）上の確 | Vocabulary range 50,000-100,000 was below current tokenizers (o200k_base has about 200,000); now 100,000-200,000. |
| ja | 1618 | 'このアーキテクチャは、ユーザーを混乱させるいくつかの動作を説明します。なぜLLMは信じ得るが間違った事実「[幻覚](/prompt-engineering/prompt-engineering-gl | Internal link lacked the locale prefix and led readers to the English page. |
| ja | 1635 | '**LLMはトークンを予測し、回答を予測しません。** これらは統計的に可能性の高いテキストシーケンスを生成します — 取得された事実、論理的推論、または検証された情報ではありません。', | Japanese wording reversed or distorted the English meaning (wrong unit, imperative, broken sentence); corrected to match. |
| ja | 1636 | '**1トークン≈0.75英語単語。** 1,000語のドキュメントは〜1,300トークンを使用します。中国語と日本語は〜50％密です。', | Removed the fixed Chinese/Japanese ratio (0.5 words per token, twice as many, 50% denser): no source supports it; OpenAI only says other languages differ. |
| ja | 1637 | '**[温度](/prompt-engineering/prompt-engineering-glossary#temperature)は創造性対決定性を制御します。** 温度0 =決定的。温度1.0 | Temperature summary tightened (close to deterministic, not guaranteed) and notes that many cloud models no longer accept the setting. |
| ja | 1638 | '**[コンテキストウィンドウ](/prompt-engineering/prompt-engineering-glossary#context-window)はメモリではありません。** GPT-6 | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ja | 1639 | '**位置は決定的です。** トランスフォーマー[注意](/prompt-engineering/prompt-engineering-glossary#attention)メカニズムは、コンテキスト | Takeaway reworded in the same update (RLHF / position bullet); the position point remains in the neighbouring bullet without the mechanism claim. |
| ja | 1640 | '**[RLHF](/prompt-engineering/prompt-engineering-glossary#rlhf)は動作を形作る、機能ではない。** 拒否、トーン、有用性はポストトレーニン | Internal link lacked the locale prefix and led readers to the English page. |
| ja | 1645 | title: '[トークン化](/prompt-engineering/prompt-engineering-glossary#tokenization)：テキストが数字になる方法', | Internal link lacked the locale prefix and led readers to the English page. |
| ja | 1647 | '**LLMがテキストを処理する前に、それを整数トークンIDのシーケンスに変換する必要があります — [トークン化](/prompt-engineering/prompt-engineering-gl | Said GPT-6.2/6.3 Astra, Claude and Gemini use BPE: not published for these models; now limited to OpenAI's published tiktoken tokenizers. |
| ja | 1648 | 'トークン化は言語に依存しています。英語のテキストは平均1トークンあたり0.75単語です。中国語と日本語は1トークンあたり0.5単語になります — 同じドキュメントは中国語では英語の約2倍のトークンが | Removed the fixed Chinese/Japanese ratio (0.5 words per token, twice as many, 50% denser): no source supports it; OpenAI only says other languages differ. |
| ja | 1655 | { '入力テキスト': '"ChatGPT"', 'トークン': '"Chat", "G", "PT"', 'トークン数': '3' }, | Token split and count re-run with tiktoken o200k_base: "ChatGPT" is 2 tokens. |
| ja | 1656 | { '入力テキスト': '"你好世界"（こんにちは世界、中国語）', 'トークン': '"你好", "世界"', 'トークン数': 'モデルに応じて2–4' }, | Range 2-4 replaced by the counted value, 2 tokens with o200k_base. |
| ja | 1665 | '重要な実際の結果：「Lost in the Middle」効果。Stanford Universityの Liu et al.（2023）の研究は、LLMが長いコンテキストの真ん中の情報を体系的に下 | Removed "Stanford", "systematically underweights" and the unsourced ~2,000-token / first 10-15% thresholds; reworded to the measured performance drop. |
| ja | 1673 | '事前トレーニング中、モデルは大量のコーパスを処理します — MetaはLlama 3ファミリーについて約15兆トークンという数値を公表しています。OpenAI、Anthropic、Google De | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ja | 1674 | 'ポストトレーニングアライメント — 通常、強化学習から人的フィードバック（RLHF）またはその変種（RLAIF、DPO） — がモデルを有用なアシスタントに形作ります。人間の評価者は、有用性、無害性 | Japanese wording reversed or distorted the English meaning (wrong unit, imperative, broken sentence); corrected to match. |
| ja | 1677 | '**事前トレーニング：** Webスケールデータの教師なし次トークン予測。言語パターン、世界知識、推論のショートカットをモデルウェイトにエンコードします。オープンウェイトモデルはおよそ7Bから405 | Open-weight parameter range 7B-405B was outdated. |
| ja | 1678 | '**監視されたファインチューニング（SFT）：** モデルは、純粋なテキスト予測器ではなくアシスタントとして動作するために、キュートされた指示応答ペアで訓練されます。', | Garbled Japanese wording fixed (wrong words or doubled "100 days"). |
| ja | 1679 | '**RLHF / DPO：** 人的嗜好がモデルを有用で無害で誠実な出力に向かって導きます。DPO（Direct Preference Optimization）はLlamaおよびMistralモデ | DPO use by Mistral was not verified; limited to Llama 3. |
| ja | 1680 | '**Constitutional AI（Anthropic）：** Claudeは、エッジケースで人的フィードバックへの依存性を減らすために、原則のセット（「憲法」）を使って追加でトレーニングされま | Constitutional AI was described as an RLHF add-on and tied to Claude Opus 5.5 specifically; now matches the 2022 paper (self-critique and AI feedback). |
| ja | 1687 | '**推論中、モデルはトークンごとに出力を生成します — 語彙全体にわたって確率分布を計算し、制御するデコーディングパラメータに従ってそこから選択します。** 3つの主なパラメータは[温度](/pro | Internal link lacked the locale prefix and led readers to the English page. |
| ja | 1693 | { 'パラメータ': 'トップp（核）', '範囲': '0.0 – 1.0', '効果': 'サンプリングを、累積確率がpに達するトークンに制限', '推奨される用途': 'ほとんどのタスク0.9– | Japanese wording reversed or distorted the English meaning (wrong unit, imperative, broken sentence); corrected to match. |
| ja | 1701 | title: '[コンテキストウィンドウ](/prompt-engineering/prompt-engineering-glossary#context-window)：モデルが見ることができるもの | Internal link lacked the locale prefix and led readers to the English page. |
| ja | 1703 | '**[コンテキストウィンドウ](/prompt-engineering/prompt-engineering-glossary#context-window)は、単一の推論呼び出しでモデルが処理でき | Internal link lacked the locale prefix and led readers to the English page. |
| ja | 1709 | { 'モデル': 'GPT-6.2 Astra（OpenAI）', 'コンテキストウィンドウ': '1,050,000トークン', '概算単語相当': '〜790,000単語', '実用的なドキュメン | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ja | 1711 | { 'モデル': 'Gemini 4 Argon（Google DeepMind）', 'コンテキストウィンドウ': '1,000,000トークン', '概算単語相当': '〜750,000単語',  | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ja | 1722 | '**重要な指示を最初に配置してください。** システムプロンプトは各ユーザーメッセージの前に処理されます。長いプロンプトに深く埋められた指示は、「Lost in the Middle」効果のため下重 | "Under-weighted" instructions overstated the effect; reworded to "more easily missed". |
| ja | 1723 | '**温度はオンオフスイッチではありません。** コード生成と事実関連タスクについて0。コンテンツ生成については0.5〜0.7。1.0を超えると、多様性が増加しますが、幻覚リスクは大幅に増加します。' | "Use temperature 0" now says "where the model accepts it", since many cloud models reject the setting. |
| ja | 1724 | '**トークン数はコストと遅延に線形に影響します。** APIの価格設定はトークンごとに行われます（入力と出力）。100日の100日ユーザーを持つ10,000トークンのシステムプロンプトは、入力だけで | Garbled Japanese wording fixed (wrong words or doubled "100 days"). |
| ja | 1725 | '**モデルは彼らが間違っていることを「知らない」。** 幻覚はトークン予測の構造的特性です — モデルは統計的に可能性の高いもの、検証されたもの、ではなく、出力します。重要なアプリケーションでは、常 | Japanese wording reversed or distorted the English meaning (wrong unit, imperative, broken sentence); corrected to match. |
| ja | 1726 | '**コンテキストウィンドウ≠注意品質。** 1,000,000トークンのコンテキストウィンドウは、モデルが同じように1,000,000トークンすべてに注意を払っていることを意味しません。〜50,00 | Unsourced ~50,000-token threshold for RAG removed; advice kept without a number. |
| ja | 1737 | { '誤解': '"モデルは私たちの最後の会話を覚えています"', '実際に何が起こるか': 'すべてのAPI呼び出しはステートレスです；履歴はコンテキストウィンドウに明示的に含まれる必要があります' | "Each API call is stateless" was too absolute (stateful APIs store history); now scoped to the model itself. |
| ja | 1739 | { '誤解': '"より高い温度=より賢い出力"', '実際に何が起こるか': '温度はサンプリングのランダム性を制御し、能力やパフォーマンスではありません', 'プロンプトエンジニアリングへの影響' | Japanese wording reversed or distorted the English meaning (wrong unit, imperative, broken sentence); corrected to match. |
| ja | 1748 | 'PromptQuorumのマルチモデルディスパッチを使用すると、特定の温度で利用可能なすべてのモデルに対して同時に各プロンプトを実行し、側次に出力を比較できます — これは特定のタスクの温度設定をキ | Product paragraph implied temperature can be set on every model; now limited to models that accept it. |
| ja | 1755 | '**LLMアーキテクチャとパフォーマンスは、トレーニングデータの構成、トークン化戦略、地域全体の規制要件によって大きく異なります。** グローバルモデルを展開するチームにとって、これらの違いを理解す | "Performance varies significantly across regions" had no source; reworded to differences in training data, tokenizers and market rules. |
| ja | 1756 | '**[Qwen3.6](/prompt-engineering/prompt-engineering-glossary#tokenization)はCJKスクリプト（中国語、日本語、韓国語）の優れた | Unsourced Qwen claims (tokens per character, 40% saving, 20% CJK training data) replaced with model-card facts. |
| ja | 1757 | '**Mistral AIはMistral Small 4とMistral Large 4をEU展開向けに設計したと位置づけており**、GDPR、EU AI法、およびデータ保存とモデルの透明性に関する | GDPR/EU AI Act data-filtering and documented-provenance claims conflict with Mistral saying it does not disclose training datasets. |
| ja | 1758 | '**DeepSeek-V4のアーキテクチャはトレーニング構成に反映されています**：事前訓練データは中国語と英語に大きく偏っており、コードの比率も高く、その他の言語は比較的わずかです。この比率は、中 | Unsourced claims about DeepSeek training mix, bias and weaker performance in other languages removed; model-card facts instead. |
| ja | 1765 | '[基礎：プロンプトエンジニアリングとは？](/prompt-engineering/what-is-prompt-engineering) — LLMアーキテクチャの知識を体系的なプロンプト設計に適 | Internal link lacked the locale prefix and led readers to the English page. |
| ja | 1766 | '[基礎：コンテキストウィンドウの説明 — AIが忘れる理由](/prompt-engineering/context-windows-explained-why-ai-forgets) — コンテキ | Internal link lacked the locale prefix and led readers to the English page. |
| ja | 1767 | '[基礎：トークン、コスト＆制限：AIプロンプティングの経済学](/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting)  | Related-reading line updated for the current model name or link. |
| ja | 1768 | '[基礎：AI幻覚が説明 — LLMなぜ物を作る](/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — トークン予測と不足し | Internal link lacked the locale prefix and led readers to the English page. |
| ja | 1775 | '**トークンから始める：LLMは文字や単語ではなく、トークン（サブワード単位）を見ていることを理解してください。英語では通常1単語あたり1〜2トークンです。** オンラインのトークナイザー（Open | How-to step: dropped the unverified Anthropic online tokenizer and corrected the ChatGPT split to two tokens. |
| ja | 1778 | '**温度とtop-pを実験して、出力がどう変化するかを確認する。** T=0.0（決定的）、T=0.7（多様だが一貫性あり）、T=1.5（ランダム）でテキストを生成してください。Tが高いほど変動が大 | Experiment step now says to use a local AI model, because many cloud models reject or ignore temperature/top-p. |
| ja | 1779 | '**コンテキストウィンドウを理解する：モデルは最近のトークンの固定されたウィンドウしか「見て」いません。** GPT-6.2 Astraの105万トークンウィンドウは約790,000語に相当します。 | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ja | 1789 | a: 'いいえ。LLMは人間の意味でテキストを理解しません。彼らは、トレーニング中に学習したパターンに基づいて、以前のトークンに基づいて統計的に最も可能性の高い次のトークンを予測します。理解、意図、意 | FAQ vocabulary range updated (100,000-200,000). |
| ja | 1793 | a: 'トークンはLLMが処理する最小単位です — 英語では約0.75単語であり、中国語または日本語では約0.5単語です。単語、部分単語、句読点、スペースはすべてトークンです。GPT-6.2 Astr | FAQ: removed the unverified BPE attribution to named models and the fixed Chinese/Japanese ratio. |
| ja | 1797 | a: '温度はモデルが確率分布からサンプリングする方法をランダムに制御します。温度0は最高確率トークンを常に選択します（決定的）。温度1.0は分布に比例してサンプル。1.5を超えると、分布が平坦化され | FAQ: added that many cloud frontier models no longer accept temperature/top-p. |
| ja | 1801 | a: 'トランスフォーマー注意メカニズムは、コンテキストウィンドウの開始と終了でトークンにより多くの重みを付け、中央のトークンより — Liu et al.による「Lost in the Middle | Claim that attention weights the start and end more heavily overstated the source; now states the measured tendency, or the item was reworded. |
| ja | 1805 | a: '強化学習から人的フィードバック（RLHF）は、人間の評価者がモデル出力を評価し、報酬モデルがこれらの評価で訓練されるポストトレーニングステップです。ベースLLMはその後、報酬を最大化するために | Japanese wording reversed or distorted the English meaning (wrong unit, imperative, broken sentence); corrected to match. |
| ja | 1809 | a: 'コンテキストウィンドウは、推論呼び出し中にモデルが見ることができるすべてのテキストをカバーしています — システムプロンプト、履歴、現在のメッセージ。永続的なメモリではありません。会話が終わる | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ja | 1813 | a: 'Stanford Universityのパパラ Liu et al.（2023）によって文書化される「Lost in the Middle」効果は、トランスフォーマー注意が長いコンテキストの中 | Removed "Stanford", "systematically underweights" and the unsourced ~2,000-token / first 10-15% thresholds; reworded to the measured performance drop. |
| ja | 1817 | a: 'RLHFは、人間の評価者がモデル出力を評価し、報酬モデルが訓練され、LLMがその報酬を最大化するために微調整されるポストトレーニング技術です。Constitutional AI（Claudeの | Constitutional AI was described as an RLHF add-on and tied to Claude Opus 5.5 specifically; now matches the 2022 paper (self-critique and AI feedback). |
| ja | 1820 | q: 'アーキテクチャのGPT-6.2 Astra、Claude、Geminはどのように異なりますか？', | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ja | 1821 | a: '3つはすべてトランスフォーマーベースのLLMですが、スケールとポストトレーニングが異なります。GPT-6.2 Astra（OpenAI）：1,050,000トークン。Claude Opus 5 | Comparison answer now states what Anthropic itself says (a written constitution shapes training) instead of naming Constitutional AI for the current model. |
| ja | 1824 | q: '1,000文字のテキストにはいくつのトークンがありますか？', | Japanese wording reversed or distorted the English meaning (wrong unit, imperative, broken sentence); corrected to match. |
| ja | 1825 | a: '英語では、1,000語は約1,300–1,350トークンに相当します。約1トークン= 0.75単語。中国語または日本語：1トークン≈0.5単語 — 1,000の中国語単語≈2,000トークン。 | FAQ: unsourced "1,000 Chinese/Japanese words = 2,000 tokens" removed; count with the model's tokenizer. |
| ja | 1829 | a: '温度は全体の確率分布を鋭くまたは平坦化します — 温度0 =決定的、温度1.0 =標準、温度2.0 =非常にランダム。トップp（核サンプリング）は、累積確率がpに達する最小の トークン集合にサ | FAQ: added that many cloud frontier models no longer accept temperature/top-p. |
| ja | 1838 | '[Liu et al.、2023。「Lost in the Middle：言語モデルが長いコンテキストをどのように使用するか」](https://arxiv.org/abs/2307.03172)  | Source description overstated the Liu et al. paper (attention bias, Stanford-only); now says what it measured. |
| ja | 1840 | '[OpenAI。トークナイザードキュメンテーション](https://platform.openai.com/docs/guides/tokens) — トークン計数とGPTモデルのトークン化の仕組 | Source link led to a 404; replaced with the verified tiktoken repository. |
| zh | 1858 | seoTitle: 'LLM工作原理解析：令牌、注意力与推理（2026年版）', | Title rewritten: within the locale length budget, search wording first, year removed. |
| zh | 1859 | metaDescription: 'LLM通过概率分布预测令牌，并非真实理解。学习令牌化、Transformer注意力机制、RLHF和推理参数，参考主流模型基准数据，掌握提示工程最佳实践。', | Meta description rewritten: the old one promised benchmarks or regional detail the page does not deliver. |
| zh | 1860 | dateModified: '2026-10-19', | Freshness metadata moved to 2026-12-18. |
| zh | 1871 | { '@type': 'ListItem', position: 2, name: '模型记得我们上次的对话', description: '每个API调用都是无状态的；历史记录必须明确包含在上下文窗 | "Each API call is stateless" was too absolute (stateful APIs store history); now scoped to the model itself. |
| zh | 1885 | dateModified: '2026-10-19', | Freshness metadata moved to 2026-12-18. |
| zh | 1886 | keywords: ['大型语言模型', 'LLM架构', 'Transformer', '令牌化', '注意力机制', 'RLHF', '温度', '上下文窗口', '提示工程', 'GPT-6.2 | Keyword/schema entity updated to the current model name. |
| zh | 1888 | { '@type': 'SoftwareApplication', name: 'GPT-6.2 Astra' }, | Keyword/schema entity updated to the current model name. |
| zh | 1890 | { '@type': 'SoftwareApplication', name: 'Gemini 4 Argon' }, | Keyword/schema entity updated to the current model name. |
| zh | 1897 | gammaDescription: '以下幻灯片涵盖：标记化如何将文本转换为标记ID、转换器注意力如何创建"中间遗失"效果、RLHF与预训练的区别、推理参数参考表（温度0.0-2.0、Top-p、最大 | Slide description said transformer attention creates the lost-in-the-middle effect; the cited paper measures performance, not the cause. |
| zh | 1907 | '当您输入提示时，模型将您的文本转换为数字令牌ID序列，通过数十个Transformer层传递，并输出整个词汇表（通常50,000至100,000个令牌）的概率分布。它从该分布中选择一个令牌，将其附加 | Vocabulary range 50,000-100,000 was below current tokenizers (o200k_base has about 200,000); now 100,000-200,000. |
| zh | 1908 | '这种架构解释了令用户困惑的几种行为：为什么LLM会"[幻觉](/prompt-engineering/prompt-engineering-glossary#hallucination)"（预测可能 | Internal link lacked the locale prefix and led readers to the English page. |
| zh | 1926 | '**1个令牌≈0.75个英语单词。** 1,000词的文档使用约1,300个令牌。中文和日文密度约高50%。', | Removed the fixed Chinese/Japanese ratio (0.5 words per token, twice as many, 50% denser): no source supports it; OpenAI only says other languages differ. |
| zh | 1927 | '**[温度](/prompt-engineering/prompt-engineering-glossary#temperature)控制创意与确定性。** 温度0=确定性。温度1.0=按比例采样。 | Temperature summary tightened (close to deterministic, not guaranteed) and notes that many cloud models no longer accept the setting. |
| zh | 1928 | '**[上下文窗口](/prompt-engineering/prompt-engineering-glossary#context-window)不是记忆。** GPT-6.2 Astra：105万 | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| zh | 1929 | '**位置至关重要。** Transformer[注意力](/prompt-engineering/prompt-engineering-glossary#attention)机制对上下文开头和结尾的 | Takeaway reworded in the same update (RLHF / position bullet); the position point remains in the neighbouring bullet without the mechanism claim. |
| zh | 1930 | '**[RLHF](/prompt-engineering/prompt-engineering-glossary#rlhf)塑造行为，而非能力。** 拒绝、语气和有用性来自训练后微调——而非基础架构 | Internal link lacked the locale prefix and led readers to the English page. |
| zh | 1935 | title: '[令牌化](/prompt-engineering/prompt-engineering-glossary#tokenization)：文本如何变为数字', | Internal link lacked the locale prefix and led readers to the English page. |
| zh | 1937 | '**在LLM处理文本之前，必须将其转换为整数令牌ID序列——这一过程称为[令牌化](/prompt-engineering/prompt-engineering-glossary#tokenizat | Said GPT-6.2/6.3 Astra, Claude and Gemini use BPE: not published for these models; now limited to OpenAI's published tiktoken tokenizers. |
| zh | 1938 | '令牌化取决于语言。英文文本平均每0.75个单词对应1个令牌。中文和日文为每0.5个词对应1个令牌——同一文档的中文版本需要约英文版两倍的令牌，直接影响API成本和上下文窗口使用。', | Removed the fixed Chinese/Japanese ratio (0.5 words per token, twice as many, 50% denser): no source supports it; OpenAI only says other languages differ. |
| zh | 1945 | { '输入文本': '"ChatGPT"', '令牌': '"Chat", "G", "PT"', '令牌数量': '3' }, | Token split and count re-run with tiktoken o200k_base: "ChatGPT" is 2 tokens. |
| zh | 1946 | { '输入文本': '"你好世界"（中文问候）', '令牌': '"你好", "世界"', '令牌数量': '根据模型为2–4' }, | Range 2-4 replaced by the counted value, 2 tokens with o200k_base. |
| zh | 1955 | '一个重要的实际结果："Lost in the Middle"效应。Stanford University的Liu et al.（2023）的研究表明，LLM系统性地低估长上下文中间的信息。对于超过约 | Removed "Stanford", "systematically underweights" and the unsourced ~2,000-token / first 10-15% thresholds; reworded to the measured performance drop. |
| zh | 1963 | '在预训练期间，模型处理大量语料库——Meta 公布 Llama 3 系列的预训练语料约为 15 万亿个令牌。OpenAI、Anthropic 和 Google DeepMind 均未公开其闭源前沿模 | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| zh | 1967 | '**预训练：** 对网络规模数据进行无监督的下一个令牌预测。将语言模式、世界知识和推理捷径编码到模型权重中。开放权重模型的参数量约为 7B 至 405B；混合专家（MoE）模型标称的总参数量远高于每 | Open-weight parameter range 7B-405B was outdated. |
| zh | 1969 | '**RLHF / DPO：** 人类偏好引导模型产生有用、无害和诚实的输出。DPO（直接偏好优化）是Llama和Mistral模型使用的计算效率更高的替代方案。', | DPO use by Mistral was not verified; limited to Llama 3. |
| zh | 1970 | '**Constitutional AI（Anthropic）：** Claude额外使用一套原则（"宪法"）进行训练，以减少对边缘案例中人类反馈的依赖——Claude Opus 5.5使用此方法。' | Constitutional AI was described as an RLHF add-on and tied to Claude Opus 5.5 specifically; now matches the 2022 paper (self-critique and AI feedback). |
| zh | 1977 | '**在推理过程中，模型逐令牌生成输出——计算整个词汇表的概率分布，并根据您控制的解码参数从中选择。** 三个主要参数是[温度](/prompt-engineering/prompt-engineer | Internal link lacked the locale prefix and led readers to the English page. |
| zh | 1991 | title: '[上下文窗口](/prompt-engineering/prompt-engineering-glossary#context-window)：模型能看到什么', | Internal link lacked the locale prefix and led readers to the English page. |
| zh | 1993 | '**[上下文窗口](/prompt-engineering/prompt-engineering-glossary#context-window)是模型在单次推理调用中能处理的最大令牌数——包括系统 | Internal link lacked the locale prefix and led readers to the English page. |
| zh | 1999 | { '模型': 'GPT-6.2 Astra（OpenAI）', '上下文窗口': '1,050,000令牌', '近似单词当量': '约790,000词', '实际文档限制': '约1,600页PD | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| zh | 2001 | { '模型': 'Gemini 4 Argon（Google DeepMind）', '上下文窗口': '1,000,000令牌', '近似单词当量': '约750,000词', '实际文档限制':  | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| zh | 2012 | '**将重要指令放在最前面。** 系统提示在每条用户消息之前处理。由于"Lost in the Middle"效应，深埋在长提示中的指令权重较低。将约束和角色定义放在系统提示中。', | "Under-weighted" instructions overstated the effect; reworded to "more easily missed". |
| zh | 2013 | '**温度不是开关。** 代码生成和事实性任务为0。内容生成为0.5–0.7。超过1.0会增加多样性，但会显著提高幻觉风险。', | "Use temperature 0" now says "where the model accepts it", since many cloud models reject the setting. |
| zh | 2014 | '**令牌数量对成本和延迟有线性影响。** API定价按令牌计算（输入和输出）。拥有100名日常用户的10,000令牌系统提示仅输入每天花费100万令牌——无情地压缩指令。', | Cost example assumed one request per user per day without saying so. |
| zh | 2016 | '**上下文窗口≠注意力质量。** 1,000,000令牌的上下文窗口并不意味着模型对所有1,000,000个令牌给予同等的注意力。对于超过约50,000令牌的文档，考虑使用RAG进行分块，而非完整上 | Unsourced ~50,000-token threshold for RAG removed; advice kept without a number. |
| zh | 2027 | { '误解': '"模型记得我们上次的对话"', '实际发生的情况': '每个API调用都是无状态的；历史记录必须明确包含在上下文窗口中', '对提示工程的影响': '在系统提示或对话历史中包含相关的 | "Each API call is stateless" was too absolute (stateful APIs store history); now scoped to the model itself. |
| zh | 2038 | '使用PromptQuorum的多模型调度，您可以同时针对所有可用模型在特定温度下运行每个提示，并并排比较输出——这使得校准特定任务的温度设置变得实际可行，而不是依赖模型默认值。', | Product paragraph implied temperature can be set on every model; now limited to models that accept it. |
| zh | 2045 | '**LLM架构和性能因训练数据构成、令牌化策略和法规要求在不同地区存在显著差异。** 对于全球部署模型的团队来说，理解这些差异至关重要。', | "Performance varies significantly across regions" had no source; reworded to differences in training data, tokenizers and market rules. |
| zh | 2046 | '**[Qwen3.6](/prompt-engineering/prompt-engineering-glossary#tokenization)在CJK脚本（中文、日文、韩文）上实现了卓越的令牌化 | Unsourced Qwen claims (tokens per character, 40% saving, 20% CJK training data) replaced with model-card facts. |
| zh | 2047 | '**Mistral AI将Mistral Small 4和Mistral Large 4定位为专为欧盟部署设计**，并表示训练数据的过滤考虑了GDPR、欧盟《人工智能法案》以及欧盟关于数据存储和模型 | GDPR/EU AI Act data-filtering and documented-provenance claims conflict with Mistral saying it does not disclose training datasets. |
| zh | 2048 | '**DeepSeek-V4的架构反映了其训练构成**：预训练数据大幅偏向中文和英文，代码占比也相当高，其他语言的数据则相对较少。这一比例产生了一个优先考虑中文语言流畅性和代码生成速度的模型，在资源匮 | Unsourced claims about DeepSeek training mix, bias and weaker performance in other languages removed; model-card facts instead. |
| zh | 2055 | '[基础：什么是提示工程？](/prompt-engineering/what-is-prompt-engineering) — 如何将LLM架构知识应用于系统性提示设计', | Internal link lacked the locale prefix and led readers to the English page. |
| zh | 2056 | '[基础：上下文窗口解析——AI为何遗忘](/prompt-engineering/context-windows-explained-why-ai-forgets) — 深入探讨上下文窗口限制和检索 | Internal link lacked the locale prefix and led readers to the English page. |
| zh | 2057 | '[基础：令牌、成本与限制：AI提示的经济学](/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — 令牌定价、速率 | Related-reading line updated for the current model name or link. |
| zh | 2058 | '[基础：AI幻觉解析——LLM为何编造内容](/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — 令牌预测和缺乏事实检索如 | Internal link lacked the locale prefix and led readers to the English page. |
| zh | 2065 | '**从令牌开始：理解LLM看到的不是字母或单词，而是令牌（子词单元），英语中通常每个单词对应1-2个令牌。** 使用在线令牌化工具（如OpenAI或Anthropic提供的工具）计算示例文本中的令牌 | How-to step: dropped the unverified Anthropic online tokenizer and corrected the ChatGPT split to two tokens. |
| zh | 2068 | '**尝试调整温度和top-p，观察输出的变化。** 在T=0.0（确定性）、T=0.7（多样但连贯）和T=1.5（随机）下生成文本。观察到T越高变化越大。理解top-p（核采样）会过滤掉不太可能的令 | Experiment step now says to use a local AI model, because many cloud models reject or ignore temperature/top-p. |
| zh | 2069 | '**理解上下文窗口：模型只能"看到"最近令牌的固定窗口。** GPT-6.2 Astra的105万令牌窗口约等于790,000个单词。较旧的信息因落在窗口之外而被"遗忘"。这解释了为什么LLM有时会 | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| zh | 2079 | a: '不。LLM不以人类的方式理解文本。它们根据训练期间学习的模式，基于先前的令牌预测统计上最可能的下一个令牌。没有理解、意图或意识——只有在约50,000至100,000个令牌的词汇表上的加权概率 | FAQ vocabulary range updated (100,000-200,000). |
| zh | 2083 | a: '令牌是LLM处理的最小单位——英语约0.75个单词，中文或日文约0.5个词。单词、子词、标点符号和空格都是令牌。GPT-6.2 Astra使用字节对编码（BPE）将文本分割为令牌。1,000词 | FAQ: removed the unverified BPE attribution to named models and the fixed Chinese/Japanese ratio. |
| zh | 2087 | a: '温度控制模型从其概率分布中采样的随机程度。温度0始终选择概率最高的令牌（确定性）。温度1.0按比例从分布中采样。超过1.5，分布变平，幻觉风险增加。大多数生产应用在0.1到0.7之间效果最佳。 | FAQ: added that many cloud frontier models no longer accept temperature/top-p. |
| zh | 2091 | a: 'Transformer注意力机制对上下文窗口开头和结尾的令牌赋予比中间令牌更多的权重——这一模式被Liu et al.（2023）记录为"Lost in the Middle"效应。对于超过约 | Claim that attention weights the start and end more heavily overstated the source; now states the measured tendency, or the item was reworded. |
| zh | 2099 | a: '上下文窗口涵盖模型在推理调用期间能看到的所有文本——系统提示、历史记录和当前消息。它不是持久记忆：对话结束时，模型不保留任何内容。GPT-6.2 Astra：1,050,000令牌。Claud | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| zh | 2103 | a: '"Lost in the Middle"效应由Stanford University的Liu et al.（2023）记录，表明Transformer注意力系统性地低估长上下文中间的信息。避免 | Removed "Stanford", "systematically underweights" and the unsourced ~2,000-token / first 10-15% thresholds; reworded to the measured performance drop. |
| zh | 2107 | a: 'RLHF是一种训练后技术，人类评估者对模型输出进行评分，训练奖励模型，然后对LLM进行微调以最大化该奖励。Constitutional AI（Anthropic为Claude开发）通过一套书面 | Constitutional AI was described as an RLHF add-on and tied to Claude Opus 5.5 specifically; now matches the 2022 paper (self-critique and AI feedback). |
| zh | 2110 | q: 'GPT-6.2 Astra、Claude和Gemini在架构上有何不同？', | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| zh | 2111 | a: '三者都是基于Transformer的LLM，但在规模和训练后处理上有所不同。GPT-6.2 Astra（OpenAI）：1,050,000令牌。Claude Opus 5.5（Anthropi | Comparison answer now states what Anthropic itself says (a written constitution shapes training) instead of naming Constitutional AI for the current model. |
| zh | 2115 | a: '英语中，1,000词约对应1,300–1,350个令牌。约1个令牌=0.75个单词。中文或日文：1个令牌≈0.5个词——1,000个中文词≈2,000个令牌。令牌数量直接影响API成本和上下文 | FAQ: unsourced "1,000 Chinese/Japanese words = 2,000 tokens" removed; count with the model's tokenizer. |
| zh | 2119 | a: '温度锐化或平坦化整个概率分布——温度0=确定性，温度1.0=标准，温度2.0=非常随机。Top-p（核采样）将采样限制在累积概率达到p的最小令牌集合上。对于大多数任务，建议调整Top-p（0. | FAQ: added that many cloud frontier models no longer accept temperature/top-p. |
| zh | 2128 | '[Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/a | Source description overstated the Liu et al. paper (attention bias, Stanford-only); now says what it measured. |
| zh | 2130 | '[OpenAI. 令牌化器文档](https://platform.openai.com/docs/guides/tokens) — 关于令牌计数及GPT模型令牌化编码方式的交互式指南', | Source link led to a 404; replaced with the verified tiktoken repository. |
| pt | 2148 | seoTitle: 'Como os LLMs Funcionam: Tokens, Atenção e Inferência (2026)', | Title rewritten: within the locale length budget, search wording first, year removed. |
| pt | 2149 | metaDescription: 'LLMs preveem tokens por distribuições de probabilidade — não por significado. Apre | Meta description rewritten: the old one promised benchmarks or regional detail the page does not deliver. |
| pt | 2150 | dateModified: '2026-10-19', | Freshness metadata moved to 2026-12-18. |
| pt | 2161 | { '@type': 'ListItem', position: 2, name: 'O modelo lembra da nossa última conversa', description: ' | "Each API call is stateless" was too absolute (stateful APIs store history); now scoped to the model itself. |
| pt | 2175 | dateModified: '2026-10-19', | Freshness metadata moved to 2026-12-18. |
| pt | 2176 | keywords: ['grandes modelos de linguagem', 'arquitetura LLM', 'transformer', 'tokenização', 'mecanis | Keyword/schema entity updated to the current model name. |
| pt | 2178 | { '@type': 'SoftwareApplication', name: 'GPT-6.2 Astra' }, | Keyword/schema entity updated to the current model name. |
| pt | 2180 | { '@type': 'SoftwareApplication', name: 'Gemini 4 Argon' }, | Keyword/schema entity updated to the current model name. |
| pt | 2185 | author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/ | Inline author object replaced by the shared authorPerson(). |
| pt | 2189 | gammaDescription: 'O deck de slides cobre: como a tokenização converte texto em IDs de token, como o | Slide description said transformer attention creates the lost-in-the-middle effect; the cited paper measures performance, not the cause. |
| pt | 2199 | 'Quando você digita um prompt, o modelo converte seu texto em uma sequência de IDs de token numérico | Vocabulary range 50,000-100,000 was below current tokenizers (o200k_base has about 200,000); now 100,000-200,000. |
| pt | 2200 | 'Essa arquitetura explica vários comportamentos que confundem os usuários: por que os LLMs "[alucina | Internal link lacked the locale prefix and led readers to the English page. |
| pt | 2217 | '**1 token ≈ 0,75 palavras em inglês.** Um documento de 1.000 palavras usa ~1.300 tokens. Chinês e j | Removed the fixed Chinese/Japanese ratio (0.5 words per token, twice as many, 50% denser): no source supports it; OpenAI only says other languages differ. |
| pt | 2218 | '**A [temperatura](/prompt-engineering/prompt-engineering-glossary#temperature) controla criatividad | Temperature summary tightened (close to deterministic, not guaranteed) and notes that many cloud models no longer accept the setting. |
| pt | 2219 | '**Os [context windows](/prompt-engineering/prompt-engineering-glossary#context-window) não são memó | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| pt | 2220 | '**A posição importa.** O [attention](/prompt-engineering/prompt-engineering-glossary#attention) do  | Claim that attention weights the start and end more heavily overstated the source; now states the measured tendency, or the item was reworded. |
| pt | 2221 | '**O [RLHF](/prompt-engineering/prompt-engineering-glossary#rlhf) molda o comportamento, não a capac | Internal link lacked the locale prefix and led readers to the English page. |
| pt | 2225 | title: '[Tokenização](/prompt-engineering/prompt-engineering-glossary#tokenization): Como o Texto Vi | Internal link lacked the locale prefix and led readers to the English page. |
| pt | 2227 | '**Antes de um LLM poder processar qualquer texto, ele precisa convertê-lo em uma sequência de IDs d | Said GPT-6.2/6.3 Astra, Claude and Gemini use BPE: not published for these models; now limited to OpenAI's published tiktoken tokenizers. |
| pt | 2228 | 'A tokenização depende do idioma. O texto em inglês tem em média aproximadamente 1 token por 0,75 pa | Removed the fixed Chinese/Japanese ratio (0.5 words per token, twice as many, 50% denser): no source supports it; OpenAI only says other languages differ. |
| pt | 2235 | { 'Texto de entrada': '"ChatGPT"', Tokens: '"Chat", "G", "PT"', 'Número de tokens': '3' }, | Token split and count re-run with tiktoken o200k_base: "ChatGPT" is 2 tokens. |
| pt | 2236 | { 'Texto de entrada': '"你好世界" (Olá mundo, chinês)', Tokens: '"你好", "世界"', 'Número de tokens': '2–4 d | Range 2-4 replaced by the counted value, 2 tokens with o200k_base. |
| pt | 2244 | 'Uma implicação prática fundamental: o efeito "lost in the middle". Pesquisas de Liu et al. (2023) e | Removed "Stanford", "systematically underweights" and the unsourced ~2,000-token / first 10-15% thresholds; reworded to the measured performance drop. |
| pt | 2251 | 'Durante o pré-treinamento, o modelo processa um corpus massivo — a Meta publicou um número de aprox | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| pt | 2255 | '**Pré-treinamento:** Previsão não supervisionada do próximo token em dados na escala da web. Codifi | Open-weight parameter range 7B-405B was outdated. |
| pt | 2257 | '**RLHF / DPO:** As preferências humanas guiam o modelo em direção a saídas úteis, inofensivas e hon | DPO use by Mistral was not verified; limited to Llama 3. |
| pt | 2258 | '**Constitutional AI (Anthropic):** O Claude é adicionalmente treinado usando um conjunto de princíp | Constitutional AI was described as an RLHF add-on and tied to Claude Opus 5.5 specifically; now matches the 2022 paper (self-critique and AI feedback). |
| pt | 2264 | '**Durante a inferência, o modelo gera a saída token a token — calculando uma distribuição de probab | Internal link lacked the locale prefix and led readers to the English page. |
| pt | 2277 | title: '[Context Windows](/prompt-engineering/prompt-engineering-glossary#context-window): O Que o M | Internal link lacked the locale prefix and led readers to the English page. |
| pt | 2279 | '**O [context window](/prompt-engineering/prompt-engineering-glossary#context-window) é o número máx | Internal link lacked the locale prefix and led readers to the English page. |
| pt | 2285 | { Modelo: 'GPT-6.2 Astra (OpenAI)', 'Context window': '1.050.000 tokens', 'Equivalente aproximado em | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| pt | 2287 | { Modelo: 'Gemini 4 Argon (Google DeepMind)', 'Context window': '1.000.000 tokens', 'Equivalente apr | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| pt | 2297 | '**Coloque as instruções críticas primeiro.** O system prompt é processado antes de qualquer mensage | "Under-weighted" instructions overstated the effect; reworded to "more easily missed". |
| pt | 2298 | '**A temperatura é um controle gradual, não um interruptor binário.** Use temperatura 0 para geração | "Use temperature 0" now says "where the model accepts it", since many cloud models reject the setting. |
| pt | 2299 | '**O número de tokens afeta custo e latência de forma linear.** O preço da API é por token (entrada  | Cost example assumed one request per user per day without saying so. |
| pt | 2301 | '**Context window ≠ qualidade de atenção.** Um context window de 1.000.000 tokens não significa que  | Unsourced ~50,000-token threshold for RAG removed; advice kept without a number. |
| pt | 2312 | { Equívoco: '"O modelo lembra da nossa última conversa"', 'O que realmente acontece': 'Cada chamada  | "Each API call is stateless" was too absolute (stateful APIs store history); now scoped to the model itself. |
| pt | 2322 | 'Usando o dispatch multi-modelo do PromptQuorum, você pode executar qualquer prompt simultaneamente  | Product paragraph implied temperature can be set on every model; now limited to models that accept it. |
| pt | 2328 | '**A arquitetura e o desempenho dos LLMs variam significativamente pela composição dos dados de trei | "Performance varies significantly across regions" had no source; reworded to differences in training data, tokenizers and market rules. |
| pt | 2329 | '**O [Qwen3.6](/prompt-engineering/prompt-engineering-glossary#tokenization) alcança eficiência de t | Unsourced Qwen claims (tokens per character, 40% saving, 20% CJK training data) replaced with model-card facts. |
| pt | 2330 | '**A Mistral AI posiciona o Mistral Small 4 e o Mistral Large 4 como projetados para implantação eur | GDPR/EU AI Act data-filtering and documented-provenance claims conflict with Mistral saying it does not disclose training datasets. |
| pt | 2331 | '**A arquitetura do DeepSeek-V4 reflete sua composição de treinamento**: os dados de pré-treinamento | Unsourced claims about DeepSeek training mix, bias and weaker performance in other languages removed; model-card facts instead. |
| pt | 2337 | '[Fundamentos: O Que é Prompt Engineering?](/prompt-engineering/what-is-prompt-engineering) — como a | Internal link lacked the locale prefix and led readers to the English page. |
| pt | 2338 | '[Fundamentos: Context Windows Explicados — Por Que a IA Esquece](/prompt-engineering/context-window | Internal link lacked the locale prefix and led readers to the English page. |
| pt | 2339 | '[Fundamentos: Tokens, Custos e Limites: A Economia do Prompting com IA](/prompt-engineering/tokens- | Related-reading line updated for the current model name or link. |
| pt | 2340 | '[Fundamentos: Alucinações de IA Explicadas — Por Que LLMs Inventam Coisas](/prompt-engineering/ai-h | Internal link lacked the locale prefix and led readers to the English page. |
| pt | 2341 | '[Limitações de IA: O Que os LLMs Não Podem Fazer](/prompt-engineering/ai-limitations-what-llms-cant | Internal link lacked the locale prefix and led readers to the English page. |
| pt | 2347 | '**Comece com os tokens: entenda que os LLMs não veem letras ou palavras, mas tokens (unidades de su | How-to step: dropped the unverified Anthropic online tokenizer and corrected the ChatGPT split to two tokens. |
| pt | 2350 | '**Experimente temperatura e top-p para ver como eles alteram a saída.** Gere texto a T=0,0 (determi | Experiment step now says to use a local AI model, because many cloud models reject or ignore temperature/top-p. |
| pt | 2351 | '**Entenda os context windows: o modelo "vê" apenas uma janela fixa de tokens recentes.** A janela d | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| pt | 2360 | a: 'Não. Os LLMs não entendem texto no sentido humano. Eles preveem o próximo token estatisticamente | FAQ vocabulary range updated (100,000-200,000). |
| pt | 2364 | a: 'Um token é a menor unidade que um LLM processa — aproximadamente 0,75 palavras em inglês e 0,5 p | FAQ: removed the unverified BPE attribution to named models and the fixed Chinese/Japanese ratio. |
| pt | 2368 | a: 'A temperatura controla com que aleatoriedade o modelo faz amostragem da sua distribuição de prob | FAQ: added that many cloud frontier models no longer accept temperature/top-p. |
| pt | 2372 | a: 'O transformer attention tende a ponderar mais os tokens próximos ao início e ao fim do context w | Claim that attention weights the start and end more heavily overstated the source; now states the measured tendency, or the item was reworded. |
| pt | 2380 | a: 'O context window é todo o texto que o modelo pode ver durante uma única chamada de inferência —  | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| pt | 2384 | a: 'O efeito "lost in the middle", documentado por Liu et al. (2023) em Stanford, mostra que o trans | Removed "Stanford", "systematically underweights" and the unsourced ~2,000-token / first 10-15% thresholds; reworded to the measured performance drop. |
| pt | 2388 | a: 'RLHF (Reinforcement Learning from Human Feedback) usa avaliadores humanos para pontuar saídas, t | Constitutional AI was described as an RLHF add-on and tied to Claude Opus 5.5 specifically; now matches the 2022 paper (self-critique and AI feedback). |
| pt | 2391 | q: 'Qual é a diferença arquitetural entre GPT-6.2 Astra, Claude e Gemini?', | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| pt | 2392 | a: 'Os três são LLMs baseados em transformer mas diferem em escala e pós-treinamento. GPT-6.2 Astra  | Comparison answer now states what Anthropic itself says (a written constitution shapes training) instead of naming Constitutional AI for the current model. |
| pt | 2396 | a: 'Em inglês, 1.000 palavras ≈ 1.300–1.350 tokens. Aproximadamente 1 token = 0,75 palavras. Para ch | FAQ: unsourced "1,000 Chinese/Japanese words = 2,000 tokens" removed; count with the model's tokenizer. |
| pt | 2400 | a: 'A temperatura aguça ou achata toda a distribuição de probabilidade — temperatura 0 = determiníst | FAQ: added that many cloud frontier models no longer accept temperature/top-p. |
| pt | 2408 | '[Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/a | Source description overstated the Liu et al. paper (attention bias, Stanford-only); now says what it measured. |
| pt | 2410 | '[OpenAI. Documentação do Tokenizador](https://platform.openai.com/docs/guides/tokens) — guia intera | Source link led to a 404; replaced with the verified tiktoken repository. |
| ko | 2428 | seoTitle: 'LLM 작동 원리: 토큰, 어텐션, 추론 (2026)', | Title rewritten: within the locale length budget, search wording first, year removed. |
| ko | 2429 | metaDescription: 'LLM은 의미 이해가 아닌 확률 분포를 통해 토큰을 예측합니다. 토크나이제이션, 트랜스포머 어텐션, RLHF, 추론 매개변수를 주요 모델 벤치마크와 | Meta description rewritten: the old one promised benchmarks or regional detail the page does not deliver. |
| ko | 2430 | dateModified: '2026-10-19', | Freshness metadata moved to 2026-12-18. |
| ko | 2441 | { '@type': 'ListItem', position: 2, name: '모델이 지난 대화를 기억한다', description: '각 API 호출은 무상태입니다; 기록은 컨텍스 | "Each API call is stateless" was too absolute (stateful APIs store history); now scoped to the model itself. |
| ko | 2455 | dateModified: '2026-10-19', | Freshness metadata moved to 2026-12-18. |
| ko | 2456 | keywords: ['대규모 언어 모델', 'LLM 아키텍처', '트랜스포머', '토크나이제이션', '어텐션 메커니즘', 'RLHF', '온도', '컨텍스트 윈도우', '프롬프트  | Keyword/schema entity updated to the current model name. |
| ko | 2458 | { '@type': 'SoftwareApplication', name: 'GPT-6.2 Astra' }, | Keyword/schema entity updated to the current model name. |
| ko | 2460 | { '@type': 'SoftwareApplication', name: 'Gemini 4 Argon' }, | Keyword/schema entity updated to the current model name. |
| ko | 2465 | author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/ | Inline author object replaced by the shared authorPerson(). |
| ko | 2469 | gammaDescription: '아래 슬라이드 덱은 다음 내용을 다룹니다: 토크나이제이션이 텍스트를 토큰 ID로 변환하는 방법, 트랜스포머 어텐션이 "중간 손실" 효과를 만드는  | Slide description said transformer attention creates the lost-in-the-middle effect; the cited paper measures performance, not the cause. |
| ko | 2479 | '프롬프트를 입력하면 모델은 텍스트를 숫자 토큰 ID 시퀀스로 변환하고, 이를 수십 개의 트랜스포머 레이어를 통해 전달한 뒤, 전체 어휘(일반적으로 50,000–100,000개 토 | Vocabulary range 50,000-100,000 was below current tokenizers (o200k_base has about 200,000); now 100,000-200,000. |
| ko | 2497 | '**1 토큰 ≈ 영어 단어 0.75개.** 1,000단어 문서는 약 1,300개의 토큰을 사용합니다. 중국어와 일본어는 약 50% 더 밀도가 높습니다.', | Removed the fixed Chinese/Japanese ratio (0.5 words per token, twice as many, 50% denser): no source supports it; OpenAI only says other languages differ. |
| ko | 2498 | '**[온도](/ko/prompt-engineering/prompt-engineering-glossary#temperature)는 창의성과 결정론을 조절합니다.** 온도 0 = 결 | Temperature summary tightened (close to deterministic, not guaranteed) and notes that many cloud models no longer accept the setting. |
| ko | 2499 | '**[컨텍스트 윈도우](/ko/prompt-engineering/prompt-engineering-glossary#context-window)는 메모리가 아닙니다.** GPT-6 | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ko | 2500 | '**위치가 중요합니다.** 트랜스포머 [어텐션](/ko/prompt-engineering/prompt-engineering-glossary#attention)은 컨텍스트의 처음과 | Claim that attention weights the start and end more heavily overstated the source; now states the measured tendency, or the item was reworded. |
| ko | 2507 | '**LLM이 텍스트를 처리하기 전에 먼저 정수 토큰 ID 시퀀스로 변환해야 합니다 — 이 과정을 [토크나이제이션](/ko/prompt-engineering/prompt-engin | Said GPT-6.2/6.3 Astra, Claude and Gemini use BPE: not published for these models; now limited to OpenAI's published tiktoken tokenizers. |
| ko | 2508 | '토크나이제이션은 언어에 따라 다릅니다. 영어 텍스트는 평균적으로 단어 0.75개당 토큰 1개에 해당합니다. 중국어와 일본어는 단어 0.5개당 토큰 1개에 해당합니다 — 동일한 문 | Removed the fixed Chinese/Japanese ratio (0.5 words per token, twice as many, 50% denser): no source supports it; OpenAI only says other languages differ. |
| ko | 2515 | { '입력 텍스트': '"ChatGPT"', '토큰': '"Chat", "G", "PT"', '토큰 수': '3' }, | Token split and count re-run with tiktoken o200k_base: "ChatGPT" is 2 tokens. |
| ko | 2516 | { '입력 텍스트': '"你好世界" (안녕하세요, 중국어)', '토큰': '"你好", "世界"', '토큰 수': '모델에 따라 2–4' }, | Range 2-4 replaced by the counted value, 2 tokens with o200k_base. |
| ko | 2524 | '핵심적인 실제 시사점은 "중간 손실" 효과입니다. Stanford University의 Liu et al.(2023) 연구에 따르면 LLM은 긴 컨텍스트의 중간 부분에 있는 정보 | Removed "Stanford", "systematically underweights" and the unsourced ~2,000-token / first 10-15% thresholds; reworded to the measured performance drop. |
| ko | 2531 | '사전 학습 중에 모델은 대규모 코퍼스를 처리합니다 — Meta는 Llama 3 제품군에 대해 약 15조 개의 토큰이라는 수치를 공개했습니다. OpenAI, Anthropic, G | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ko | 2535 | '**사전 학습:** 웹 규모 데이터에 대한 비지도 다음 토큰 예측. 언어 패턴, 세계 지식, 추론 단축키를 모델 가중치에 인코딩합니다. 공개 가중치 모델은 약 7B에서 405B  | Open-weight parameter range 7B-405B was outdated. |
| ko | 2537 | '**RLHF / DPO:** 인간의 선호도가 모델을 유용하고 무해하며 정직한 출력으로 이끕니다. DPO(직접 선호도 최적화)는 Llama 및 Mistral 모델이 사용하는 더 계 | DPO use by Mistral was not verified; limited to Llama 3. |
| ko | 2538 | '**Constitutional AI (Anthropic):** Claude는 엣지 케이스에서 인간 피드백에 대한 의존도를 줄이기 위해 원칙 집합("헌법")을 사용하여 추가로 학습 | Constitutional AI was described as an RLHF add-on and tied to Claude Opus 5.5 specifically; now matches the 2022 paper (self-critique and AI feedback). |
| ko | 2559 | '**[컨텍스트 윈도우](/ko/prompt-engineering/prompt-engineering-glossary#context-window)는 모델이 단일 추론 호출에서 처리할 | "Nothing persists between sessions" was absolute; now scoped to the model itself. |
| ko | 2565 | { '모델': 'GPT-6.2 Astra (OpenAI)', '컨텍스트 윈도우': '1,050,000 토큰', '대략적인 단어 수 환산': '약 790,000단어', '실용적인 문 | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ko | 2567 | { '모델': 'Gemini 4 Argon (Google DeepMind)', '컨텍스트 윈도우': '1,000,000 토큰', '대략적인 단어 수 환산': '약 750,000단어 | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ko | 2577 | '**중요한 지시사항은 처음에 배치하십시오.** 시스템 프롬프트는 모든 사용자 메시지보다 먼저 처리됩니다. 긴 프롬프트 중간에 묻혀 있는 지시사항은 "중간 손실" 효과로 인해 가중 | "Under-weighted" instructions overstated the effect; reworded to "more easily missed". |
| ko | 2578 | '**온도는 이진 스위치가 아닌 조절 다이얼입니다.** 코드 생성과 사실 기반 과제에는 온도 0을 사용하십시오. 콘텐츠 생성에는 0.5–0.7을 사용하십시오. 1.0 초과는 다양성 | "Use temperature 0" now says "where the model accepts it", since many cloud models reject the setting. |
| ko | 2579 | '**토큰 수는 비용과 지연 시간에 선형적으로 영향을 미칩니다.** API 가격은 토큰당(입력 및 출력) 책정됩니다. 일일 사용자 100명의 10,000 토큰 시스템 프롬프트는 입 | Cost example assumed one request per user per day without saying so. |
| ko | 2581 | '**컨텍스트 윈도우 ≠ 어텐션 품질.** 1,000,000 토큰 컨텍스트 윈도우가 모델이 모든 1,000,000 토큰에 동등하게 주의를 기울인다는 의미는 아닙니다. 약 50,00 | Unsourced ~50,000-token threshold for RAG removed; advice kept without a number. |
| ko | 2591 | { '오해': '"모델이 지난 대화를 기억한다"', '실제로 일어나는 일': '각 API 호출은 무상태입니다; 기록은 컨텍스트 윈도우에 명시적으로 포함해야 합니다', '프롬프트 엔 | "Each API call is stateless" was too absolute (stateful APIs store history); now scoped to the model itself. |
| ko | 2601 | 'PromptQuorum의 멀티 모델 디스패치를 사용하면 지정된 온도에서 모든 사용 가능한 모델에 동시에 프롬프트를 실행하고 출력을 나란히 비교할 수 있습니다 — 모델 기본값에 의 | Product paragraph implied temperature can be set on every model; now limited to models that accept it. |
| ko | 2607 | '**LLM의 아키텍처와 성능은 학습 데이터 구성, 토크나이제이션 전략, 규제 제약 등에 따라 지역별로 크게 다릅니다.** 이러한 차이를 이해하는 것은 모델을 전 세계적으로 배포하 | "Performance varies significantly across regions" had no source; reworded to differences in training data, tokenizers and market rules. |
| ko | 2608 | '**[Qwen3.6](/ko/prompt-engineering/prompt-engineering-glossary#tokenization)은 CJK(중국어, 일본어, 한국어) 스크 | Unsourced Qwen claims (tokens per character, 40% saving, 20% CJK training data) replaced with model-card facts. |
| ko | 2609 | '**Mistral AI는 Mistral Small 4와 Mistral Large 4를 유럽 배포를 위해 설계된 모델로 소개하며**, GDPR, EU AI 법, 데이터 보존 및 모 | GDPR/EU AI Act data-filtering and documented-provenance claims conflict with Mistral saying it does not disclose training datasets. |
| ko | 2610 | '**DeepSeek-V4의 아키텍처는 학습 구성을 반영합니다**: 사전 학습 데이터는 중국어와 영어에 크게 치우쳐 있고, 코드 비중도 상당하며, 그 외 언어의 데이터는 상대적으로 | Unsourced claims about DeepSeek training mix, bias and weaker performance in other languages removed; model-card facts instead. |
| ko | 2618 | '[기초: 토큰, 비용, 한계: AI 프롬프팅의 경제학](/ko/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting | Related-reading line updated for the current model name or link. |
| ko | 2626 | '**토큰부터 시작하십시오: LLM이 글자나 단어가 아닌 토큰(서브워드 단위)을 보며, 영어에서는 일반적으로 단어당 1–2 토큰임을 이해하십시오.** 온라인 토크나이저(OpenAI | How-to step: dropped the unverified Anthropic online tokenizer and corrected the ChatGPT split to two tokens. |
| ko | 2629 | '**온도와 top-p를 실험하여 출력이 어떻게 변하는지 확인하십시오.** T=0.0(결정론적), T=0.7(다양하지만 일관성 있음), T=1.5(무작위)에서 텍스트를 생성하십시오 | Experiment step now says to use a local AI model, because many cloud models reject or ignore temperature/top-p. |
| ko | 2630 | '**컨텍스트 윈도우를 이해하십시오: 모델은 최근 토큰의 고정된 윈도우만 "봅니다".** GPT-6.2 Astra의 105만 토큰 윈도우는 약 790,000단어에 해당합니다. 오래 | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ko | 2639 | a: '아닙니다. LLM은 인간적 의미에서 텍스트를 이해하지 않습니다. 학습 중 학습된 패턴을 기반으로 이전 토큰을 고려하여 통계적으로 가장 확률이 높은 다음 토큰을 예측합니다.  | FAQ vocabulary range updated (100,000-200,000). |
| ko | 2643 | a: '토큰은 LLM이 처리하는 가장 작은 단위입니다 — 영어에서는 약 단어 0.75개, 중국어나 일본어에서는 약 0.5개에 해당합니다. 단어, 서브워드, 구두점, 공백이 모두 토 | FAQ: removed the unverified BPE attribution to named models and the fixed Chinese/Japanese ratio. |
| ko | 2647 | a: '온도는 모델이 확률 분포에서 얼마나 무작위로 샘플링하는지를 제어합니다. 온도 0은 항상 가장 높은 확률의 다음 토큰을 선택합니다(결정론적). 온도 1.0은 분포에서 비례적으 | FAQ: added that many cloud frontier models no longer accept temperature/top-p. |
| ko | 2651 | a: '트랜스포머 어텐션은 컨텍스트 윈도우의 시작과 끝 근처의 토큰에 중간 토큰보다 더 높은 가중치를 부여하는 경향이 있습니다 — Liu et al.(2023)이 문서화한 "중간  | Claim that attention weights the start and end more heavily overstated the source; now states the measured tendency, or the item was reworded. |
| ko | 2659 | a: '컨텍스트 윈도우는 단일 추론 호출 중에 모델이 볼 수 있는 모든 텍스트입니다 — 시스템 프롬프트, 기록, 현재 메시지를 포함합니다. 지속적인 메모리가 아닙니다: 대화가 끝나 | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ko | 2663 | a: 'Stanford University의 Liu et al.(2023)이 문서화한 "중간 손실" 효과는 트랜스포머 어텐션이 긴 컨텍스트 중간의 정보를 체계적으로 과소 평가한다는 | Removed "Stanford", "systematically underweights" and the unsourced ~2,000-token / first 10-15% thresholds; reworded to the measured performance drop. |
| ko | 2667 | a: 'RLHF(인간 피드백 강화 학습)는 인간 평가자가 출력을 채점하고, 보상 모델을 학습하며, LLM을 파인튜닝하여 보상을 최대화하는 학습 후 기법입니다. Constitutio | Constitutional AI was described as an RLHF add-on and tied to Claude Opus 5.5 specifically; now matches the 2022 paper (self-critique and AI feedback). |
| ko | 2670 | q: 'GPT-6.2 Astra, Claude, Gemini의 아키텍처적 차이는 무엇입니까?', | Outdated model name or context figure replaced by the current one (GPT-6.3 Astra; Gemini 4 Carbon, 1,048,576 tokens, after Argon was deprecated). |
| ko | 2671 | a: '세 모델 모두 트랜스포머 기반 LLM이지만 규모와 학습 후 처리에서 차이가 있습니다. GPT-6.2 Astra(OpenAI): 1,050,000 토큰. Claude Opus | Comparison answer now states what Anthropic itself says (a written constitution shapes training) instead of naming Constitutional AI for the current model. |
| ko | 2675 | a: '영어에서 1,000단어 ≈ 1,300–1,350 토큰입니다. 대략 1 토큰 = 0.75단어입니다. 중국어나 일본어의 경우 1 토큰 ≈ 0.5단어를 사용하십시오 — 중국어/일 | FAQ: unsourced "1,000 Chinese/Japanese words = 2,000 tokens" removed; count with the model's tokenizer. |
| ko | 2679 | a: '온도는 전체 확률 분포를 날카롭게 하거나 평탄하게 합니다 — 온도 0 = 결정론적, 온도 1.0 = 표준, 온도 2.0 = 매우 무작위적. Top-p(핵 샘플링)는 샘플링을 | FAQ: added that many cloud frontier models no longer accept temperature/top-p. |
| ko | 2687 | '[Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/a | Source description overstated the Liu et al. paper (attention bias, Stanford-only); now says what it measured. |
| ko | 2689 | '[OpenAI. 토크나이저 문서](https://platform.openai.com/docs/guides/tokens) — 토큰 계산 및 GPT 모델용 텍스트 인코딩 방법에 대한 | Source link led to a 404; replaced with the verified tiktoken repository. |

## 2026-12-18 (vs 070a684de)
- **An LLM splits your text into tokens, uses transformer attention to relate them, and predicts the next token from a probability distribution, one step at a time. On its own it does not look facts up, so it can sound confident and still be wrong.**
- How LLMs Work: Tokens, Attention, Context, Inference
- How LLMs work: tokens, transformer attention, context windows, training and inference, and why many cloud models no longer accept a temperature setting.
- The model itself keeps no memory between calls; if the app or API does not store history, include it yourself. Include relevant prior context in the system prompt or conversation history.
- The slide deck below covers: how tokenization converts text to token IDs, how transformer attention works, the lost-in-the-middle effect, RLHF vs pretraining differences, and inference parameter reference table (temperature 0.0–2.0, top-p, max tokens). Download the PDF as an LLM architecture referen
- When you type a prompt, the model converts your text into a sequence of numeric token IDs, passes them through dozens of transformer layers, and outputs a probability distribution over its entire vocabulary (typically 100,000–200,000 tokens). It samples one token from that distribution, appends it t
- **1 token ≈ 0.75 English words.** A 1,000-word document uses ~1,300 tokens. Other languages have different ratios.
- **[Temperature](/prompt-engineering/prompt-engineering-glossary#temperature) controls creativity vs. determinism.** Temperature 0 = close to deterministic. Temperature 1.0 = proportional sampling. Above 1.5, output becomes much more random and errors are more likely. Many cloud models no longer acce
- **[Context windows](/prompt-engineering/prompt-engineering-glossary#context-window) are not memory.** GPT-6.3 Astra: 1.05M tokens. Claude Opus 5.5: 1M tokens. Gemini 4 Carbon: 1M tokens. The model itself keeps nothing between sessions.
- **Position matters.** Models tend to use information at the start and end of a long context better than information in the middle. Put critical instructions first and last.
- **Before an LLM can process any text, it must convert it into a sequence of integer token IDs — a process called [tokenization](/prompt-engineering/prompt-engineering-glossary#tokenization).** OpenAI's published tiktoken tokenizers use Byte Pair Encoding (BPE), which splits text into frequently occu
- Tokenization is language-dependent. English text averages approximately 1 token per 0.75 words. Other languages, including Chinese and Japanese, follow different ratios and can need more tokens for the same content, which affects API cost and context window usage, so count with your model's tokenize
- One key practical implication: the \"lost in the middle\" effect. Liu et al. (2023) found that model performance drops when the relevant information sits in the middle of a long context rather than at the start or end. As a rule of thumb for long prompts, put critical instructions in the system prom
- During pretraining, the model processes a massive corpus — Meta published a figure of roughly 15 trillion tokens for the Llama 3 family. OpenAI, Anthropic, and Google DeepMind do not disclose corpus sizes for their closed frontier models, so any figure quoted for GPT-6.3 Astra, Claude Opus 5.5, or G
- **Pretraining:** Unsupervised next-token prediction on web-scale data. Encodes language patterns, world knowledge, and reasoning shortcuts into model weights. Open-weight models range from about 1B to more than 1T parameters; mixture-of-experts models advertise a total far above what is active per t
- **RLHF / DPO:** Human preferences guide the model toward helpful, harmless, and honest outputs. DPO (Direct Preference Optimization) is a more compute-efficient alternative used for the Llama 3 models.
- **Constitutional AI (Anthropic):** Anthropic trains Claude with a written set of principles (a "constitution"). Its 2022 Constitutional AI research used AI feedback guided by such principles to reduce reliance on human labels.
- Inference has two phases. In prefill the model processes your whole prompt at once; in decode it produces the answer one token at a time. A KV cache keeps the key and value vectors already computed so they are not recalculated for every new token. It speeds up generation but takes memory that grows 
- **Many cloud frontier models no longer accept these settings.** Claude Opus 5.5 returns an error for a non-default temperature, top-p or top-k. OpenAI says to remove temperature and top-p for GPT-6 Astra when reasoning is on. Google says Gemini 3.6 and newer models ignore custom values. The table th
- **The [context window](/prompt-engineering/prompt-engineering-glossary#context-window) sets how many tokens the model can handle in one inference call — combining the system prompt, conversation history, documents, and the current user message.** The model itself keeps nothing between calls; an app 
- Word counts for GPT-6.3 Astra, Gemini 4 Carbon and Llama are estimates at about 0.75 English words per token (the Claude figure is Anthropic’s), and page counts are rough. The figures above are model maximums. A local AI runtime often loads less: Ollama defaults to 4k tokens below 24 GiB of VRAM, 32
- Gemini 4 Carbon (Google DeepMind)
- **Place critical instructions first.** The system prompt is processed before any user message. Instructions buried in the middle of long prompts are more easily missed because of the \"lost in the middle\" effect. Put constraints and role definitions in the system prompt.
- **Temperature is a dial, not a binary switch.** Where the model accepts it, use temperature 0 for code generation and factual tasks. Use 0.5–0.7 for content generation. Above 1.0, output becomes more varied and errors are more likely.
- **Token count affects cost and latency linearly.** API pricing is per token (input and output). A 10,000-token system prompt with 100 users sending one request a day costs 1,000,000 tokens/day in input alone — compress instructions ruthlessly.
- **Context window ≠ attention quality.** A 1,000,000-token context window does not mean the model attends equally to all 1,000,000 tokens. For very long documents, consider splitting them and retrieving only the relevant parts (RAG) instead of sending everything.
- The model itself keeps no memory between calls; if the app or API does not store history, include it yourself
- With PromptQuorum's multi-model dispatch, you can run one prompt against several models at once and compare the outputs side by side. Temperature only has an effect on models that still accept the setting.
- **LLM families differ in training data and tokenization, and the rules for using them differ by market.** Understanding these differences is critical for teams deploying models globally.
- **Qwen publishes open-weight models such as Qwen4-35B-A3B**, whose model card lists a native context of 1,048,576 tokens and a hybrid linear and sparse attention design. Tokenizers differ between model families, so the same Chinese, Japanese or Korean text can produce different token counts. Count w
- **Mistral AI, based in France, offers Mistral Small 4 and Mistral Large 4.** Its documentation describes Large 4 as an open-weight mixture-of-experts model with a 1M-token context and more than 160 languages. Mistral states that it does not disclose the specific datasets used to train its models, so
- **DeepSeek publishes DeepSeek-V4 as open weights.** The model card describes V4-Pro as a mixture-of-experts model with 1.6T total and 49B activated parameters, V4-Flash with 284B total and 13B activated, a 1M-token context and hybrid attention. A newer V4.1-Flash is also published.
- [Fundamentals: Tokens, Costs & Limits: The Economics of AI Prompting](/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — token pricing, rate limits, and cost optimization across GPT-6.3 Astra, Claude, and Gemini
- **Start with tokens: understand that LLMs don\'t see letters or words, they see tokens (subword units), usually 1–2 tokens per word in English.** Use an online tokenizer (for example OpenAI\'s) to count tokens in sample text. See how \'ChatGPT\' becomes \'Chat\' + \'GPT\', and how that affects prici
- **Experiment with temperature and top-p to see how they change output.** Generate text at T=0.0 (close to deterministic), T=0.7 (varied but coherent), and T=1.5 (random). See that higher T = more variation. Understand top-p (nucleus sampling) filters unlikely tokens, reducing nonsense. Run this on a
- **Understand context windows: the model \'sees\' only a fixed window of recent tokens.** GPT-6.3 Astra\'s 1.05M-token window is ~790,000 words. Old information gets \'forgotten\' because it falls outside the window. This explains why LLMs sometimes contradict information earlier in a long conversati
- No. LLMs do not understand text in the human sense. They predict the statistically most probable next token given the tokens before it, based on patterns learned during training. There is no comprehension, intent, or awareness — only weighted probability distributions over a vocabulary of roughly 10
- A token is the smallest unit an LLM processes — roughly 0.75 words in English; the ratio differs in other languages. Words, sub-words, punctuation, and spaces all become tokens. OpenAI\'s published tiktoken tokenizers use BPE (Byte Pair Encoding) to split text into tokens. A 1,000-word document beco
- Temperature controls how randomly the model samples from its probability distribution. Temperature 0 always picks the highest-probability next token (close to deterministic). Temperature 1.0 samples proportionally from the distribution. Above 1.5, output becomes much more random and errors are more 
- Models tend to use information near the beginning and end of a long context better than information in the middle — the \"lost in the middle\" effect documented by Liu et al. (2023). For long prompts, place the most critical instruction at the start and repeat key constraints at the end.
- The context window is all text the model can see during one inference call — system prompt, history, and current message. It is not persistent: when the conversation ends, the model retains nothing. GPT-6.3 Astra: 1,050,000 tokens. Claude Opus 5.5: 1,000,000 tokens. Gemini 4 Carbon: 1,048,576 tokens
- The \"lost in the middle\" effect, described by Liu et al. (2023), is a drop in performance when the relevant information sits in the middle of a long context instead of at the start or end. To reduce it, place critical instructions in the system prompt, keep the most important material near the sta
- RLHF (Reinforcement Learning from Human Feedback) uses human raters to score outputs, trains a reward model, and fine-tunes the LLM to maximize reward. Constitutional AI, described by Anthropic in 2022, has the model critique and revise its answers against written principles and then learns from AI 
- What is the difference between GPT-6.3 Astra, Claude, and Gemini architecturally?
- All three are transformer-based LLMs trained on massive text corpora but differ in scale and post-training. GPT-6.3 Astra (OpenAI) has a 1.05M-token context window. Claude Opus 5.5 (Anthropic) has 1M tokens and Anthropic says a written constitution shapes its training. Gemini 4 Carbon (Google DeepMi
- In English, 1,000 words ≈ 1,300–1,350 tokens with typical BPE tokenizers such as those of OpenAI\'s earlier GPT models. Roughly 1 token = 0.75 words. Other languages, including Chinese and Japanese, have different ratios, so count with your model\'s tokenizer. Token count directly affects API cost a
- Temperature sharpens or flattens the entire probability distribution — temperature 0 is close to deterministic, 1.0 is the default, and 2.0 is very random. Top-p (nucleus sampling) instead restricts sampling to the smallest set of tokens whose cumulative probability reaches p. For most tasks, tune t
- What does a 100 million token context window mean?
- It means a model could read 100 million tokens in a single request. Magic, which announced a research model called LTM-2-mini with such a window in August 2024, puts that at roughly 10 million lines of code or about 750 novels. GPT-6.3 Astra, Claude Opus 5.5 and Gemini 4 Carbon offer about 1M tokens
- How do tokens affect the quality and length of LLM answers?
- Your input and the answer share the context window, and each model also caps output length: 128,000 tokens for GPT-6.3 Astra and Claude Opus 5.5. A low max-tokens setting can cut an answer off mid-sentence. Long inputs cost more and respond more slowly, and accuracy can fall as the window fills, so 
- Not by themselves. A token is a piece of text that the tokenizer maps to an integer ID. Inside the model each ID is looked up as an embedding, which is a vector of numbers, and the transformer layers work on those vectors. So tokens are represented by vectors.
- [Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/abs/2307.03172) — study showing that model performance depends on where relevant information sits in a long context
- [OpenAI. tiktoken](https://github.com/openai/tiktoken) — OpenAI’s open-source BPE tokenizer library
- [Magic. 100M Token Context Windows](https://magic.dev/blog/100m-token-context-windows) — the developer announcement of the 100M-token research model
- [Anthropic. Claude Models Overview](https://platform.claude.com/docs/en/models/overview) — current Claude context and output limits
- [Anthropic. Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) — sampling parameters rejected by current Claude models
- [OpenAI. GPT-6 Astra guide](https://developers.openai.com/api/docs/guides/latest-model/gpt-6-astra) — when to remove temperature and top-p
- [Google. What’s new in Gemini 3.6](https://ai.google.dev/gemini-api/docs/whats-new-gemini-3.6) — sampling parameters deprecated and ignored
- [Mistral. Training datasets](https://help.mistral.ai/en/articles/347390-does-mistral-ai-communicate-on-the-training-datasets) — what Mistral discloses about training data
- [OpenAI. GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — GPT-6.3 Astra context and output limits
- [Google. Gemini 4 Carbon](https://aistudio.google.com/docs/models/gemini-4-carbon) — Gemini 4 Carbon context and output limits
- [Ollama. Context Length](https://docs.ollama.com/context-length) — default context lengths for local AI
- Große Sprachmodelle sagen das nächste Token per Wahrscheinlichkeitsverteilung voraus — kein Verstehen, kein Abrufen. Lernen Sie Tokenisierung, Attention, RLHF und Inferenzparameter kennen.
- **Ein LLM zerlegt Ihren Text in Tokens, setzt sie per Transformer-Attention in Beziehung und sagt Schritt für Schritt das nächste Token aus einer Wahrscheinlichkeitsverteilung voraus. Von sich aus schlägt es keine Fakten nach und kann deshalb überzeugend klingen und trotzdem falschliegen.**
- Wie LLMs funktionieren: Tokens, Attention und Kontext
- Wie LLMs funktionieren: Tokens, Attention, Kontextfenster, Training und Inferenz – und warum viele Cloud-Modelle keine Temperatur mehr annehmen.
- Das Modell selbst behält zwischen Aufrufen nichts; speichern App oder API den Verlauf nicht, müssen Sie ihn mitgeben. Relevanten früheren Kontext im System-Prompt oder Gesprächsverlauf einbeziehen.
- Große Sprachmodelle sagen das nächste Token per Wahrscheinlichkeitsverteilung voraus — kein Verstehen, kein Abrufen. Lernen Sie Tokenisierung, Attention, RLHF und Inferenzparameter kennen.
- Das Foliendeck behandelt: wie Tokenisierung Text in Token-IDs umwandelt, wie Transformer-Attention funktioniert, den „Lost-in-the-Middle"-Effekt, RLHF vs. Pretraining-Unterschiede und eine Referenztabelle für Inferenzparameter (Temperatur 0,0–2,0, Top-p, max Token). PDF als LLM-Architektur-Referenzk
- Wenn Sie einen Prompt eingeben, wandelt das Modell Ihren Text in eine Folge numerischer Token-IDs um, leitet sie durch dutzende Transformer-Schichten und gibt eine Wahrscheinlichkeitsverteilung über sein gesamtes Vokabular aus (typischerweise 100.000–200.000 Tokens). Es wählt einen Token aus dieser 
- Diese Architektur erklärt mehrere Verhaltensweisen, die Nutzer verwirren: warum LLMs plausible, aber falsche Fakten "[halluzinieren](/de/prompt-engineering/prompt-engineering-glossary#hallucination)" (sie sagen wahrscheinlichen Text voraus, keine verifizierten Wahrheiten), warum sie bei Arithmetik v
- **1 Token ≈ 0,75 englische Wörter.** Ein 1.000-Wort-Dokument verwendet ~1.300 Tokens. In anderen Sprachen gelten andere Verhältnisse.
- **[Temperatur](/de/prompt-engineering/prompt-engineering-glossary#temperature) steuert Kreativität oder Determinismus.** Temperatur 0 = nahezu deterministisch. Temperatur 1,0 = proportionales Sampling. Über 1,5 wird die Ausgabe deutlich zufälliger; Fehler werden wahrscheinlicher. Viele Cloud-Modelle
- **[Kontextfenster](/de/prompt-engineering/prompt-engineering-glossary#context-window) sind kein Gedächtnis.** GPT-6.3 Astra: 1,05M Tokens. Claude Opus 5.5: 1M Tokens. Gemini 4 Carbon: 1 Mio. Tokens. Das Modell selbst behält zwischen Sitzungen nichts.
- **Die Position zählt.** Modelle nutzen Informationen am Anfang und Ende eines langen Kontexts meist besser als solche in der Mitte. Setzen Sie kritische Anweisungen an den Anfang und ans Ende.
- **[RLHF](/de/prompt-engineering/prompt-engineering-glossary#rlhf) formt Verhalten, nicht Fähigkeiten.** Ablehnungen, Ton und Hilfsbereitschaft entstehen durch Post-Training-Fine-Tuning — nicht durch die Basisarchitektur.
- [Tokenisierung](/de/prompt-engineering/prompt-engineering-glossary#tokenization): Wie Text zu Zahlen wird
- **Bevor ein LLM Text verarbeiten kann, muss es ihn in eine Folge ganzzahliger Token-IDs umwandeln – dieser Vorgang heißt [Tokenisierung](/de/prompt-engineering/prompt-engineering-glossary#tokenization).** Die veröffentlichten tiktoken-Tokenizer von OpenAI nutzen Byte Pair Encoding (BPE), das Text in
- Tokenisierung ist sprachabhängig. Englischer Text umfasst durchschnittlich 1 Token pro 0,75 Wörtern. Für andere Sprachen, darunter Chinesisch und Japanisch, gelten andere Verhältnisse, und derselbe Inhalt kann mehr Tokens benötigen. Das wirkt sich auf API-Kosten und Kontextfenster aus, zählen Sie da
- Eine wichtige praktische Folge ist der „Lost in the Middle“-Effekt. Liu et al. (2023) stellten fest, dass die Leistung sinkt, wenn die relevante Information in der Mitte eines langen Kontexts steht statt am Anfang oder Ende. Faustregel für lange Prompts: Setzen Sie kritische Anweisungen in den Syste
- Während des Vortrainings verarbeitet das Modell ein massives Korpus — Meta hat für die Llama-3-Familie eine Größenordnung von rund 15 Billionen Tokens veröffentlicht. OpenAI, Anthropic und Google DeepMind legen die Korpusgrößen ihrer geschlossenen Frontier-Modelle nicht offen; jede Zahl zu GPT-6.3 A
- **Pretraining:** Unüberwachte Vorhersage des nächsten Tokens auf Daten im Web-Maßstab. Sprachmuster, Weltwissen und Abkürzungen beim Schlussfolgern werden in den Modellgewichten kodiert. Modelle mit offenen Gewichten reichen von etwa 1 Mrd. bis über 1 Billion Parameter; Mixture-of-Experts-Modelle ne
- **RLHF / DPO:** Menschliche Präferenzen lenken das Modell zu hilfreichen, unschädlichen und ehrlichen Ausgaben. DPO (Direct Preference Optimization) ist eine rechensparsamere Alternative, die bei den Llama-3-Modellen eingesetzt wurde.
- **Constitutional AI (Anthropic):** Anthropic trainiert Claude mit schriftlichen Prinzipien (einer „Verfassung"). In der Constitutional-AI-Forschung von 2022 verringerte KI-Feedback nach solchen Prinzipien den Bedarf an menschlichen Bewertungen.
- **Während der Inferenz erzeugt das Modell die Ausgabe Token für Token — berechnet eine Wahrscheinlichkeitsverteilung über das gesamte Vokabular und wählt gemäß den von Ihnen kontrollierten Decoding-Parametern daraus.** Die drei wichtigsten Parameter sind [Temperatur](/de/prompt-engineering/prompt-en
- Die Inferenz hat zwei Phasen. Beim Prefill verarbeitet das Modell Ihren gesamten Prompt auf einmal, beim Decoding erzeugt es die Antwort Token für Token. Ein KV-Cache speichert die bereits berechneten Key- und Value-Vektoren, damit sie nicht für jedes neue Token neu berechnet werden. Er beschleunigt
- **Viele Cloud-Spitzenmodelle nehmen diese Einstellungen nicht mehr an.** Claude Opus 5.5 meldet bei abweichender Temperatur, Top-p oder Top-k einen Fehler. OpenAI rät, Temperatur und Top-p bei GPT-6 Astra mit aktivem Reasoning wegzulassen. Laut Google ignorieren Gemini 3.6 und neuere Modelle eigene 
- [Kontextfenster](/de/prompt-engineering/prompt-engineering-glossary#context-window): Was das Modell sehen kann
- **Das [Kontextfenster](/de/prompt-engineering/prompt-engineering-glossary#context-window) ist die maximale Anzahl von Tokens, die das Modell in einem einzelnen Inferenzaufruf verarbeiten kann — kombiniert aus System-Prompt, Gesprächsverlauf, Dokumenten und der aktuellen Nutzernachricht.** Das Modell
- Die Wortzahlen für GPT-6.3 Astra, Gemini 4 Carbon und Llama sind Schätzungen mit etwa 0,75 englischen Wörtern pro Token (der Claude-Wert stammt von Anthropic), die Seitenzahlen sind grobe Richtwerte. Die Werte oben sind Modell-Maxima. Lokale KI lädt oft weniger: Ollama nutzt standardmäßig 4k Tokens 
- Gemini 4 Carbon (Google DeepMind)
- **Kritische Anweisungen zuerst.** Der System-Prompt wird vor jeder Nutzernachricht verarbeitet. Anweisungen in der Mitte langer Prompts werden wegen des „Lost in the Middle“-Effekts leichter übersehen. Vorgaben und Rollendefinitionen gehören in den System-Prompt.
- **Temperatur ist kein An-/Ausschalter.** Wenn das Modell die Einstellung annimmt: Temperatur 0 für Code-Generierung und sachliche Aufgaben. 0,5–0,7 für Content-Generierung. Über 1,0 wird die Ausgabe vielfältiger, und Fehler werden wahrscheinlicher.
- **Token-Anzahl beeinflusst Kosten und Latenz linear.** API-Preisgestaltung erfolgt pro Token (Eingabe und Ausgabe). Ein 10.000-Token-System-Prompt mit 100 Nutzern, die je eine Anfrage pro Tag senden, kostet allein durch Eingaben 1.000.000 Tokens/Tag — Anweisungen kompromisslos komprimieren.
- **Kontextfenster ≠ Aufmerksamkeitsqualität.** Ein 1.000.000-Token-Kontextfenster bedeutet nicht, dass das Modell alle 1.000.000 Tokens gleich stark beachtet. Erwägen Sie bei sehr langen Dokumenten, sie aufzuteilen und nur die relevanten Teile abzurufen (RAG), statt alles zu senden.
- Das Modell selbst behält zwischen Aufrufen nichts; speichern App oder API den Verlauf nicht, müssen Sie ihn mitgeben
- Mit dem Multi-Modell-Dispatch von PromptQuorum führen Sie einen Prompt gleichzeitig auf mehreren Modellen aus und vergleichen die Ausgaben nebeneinander. Die Temperatur wirkt nur bei Modellen, die die Einstellung noch annehmen.
- **LLM-Familien unterscheiden sich bei Trainingsdaten und Tokenisierung, und die Regeln für ihren Einsatz unterscheiden sich je nach Markt.** Das Verstehen dieser Unterschiede ist entscheidend für Teams, die Modelle global einsetzen.
- **Qwen veröffentlicht Modelle mit offenen Gewichten wie Qwen4-35B-A3B**, dessen Modellkarte einen nativen Kontext von 1.048.576 Tokens und eine Hybridarchitektur aus Linear- und Sparse-Attention nennt. Tokenizer unterscheiden sich je nach Modellfamilie, derselbe chinesische, japanische oder koreanis
- **Mistral AI mit Sitz in Frankreich bietet Mistral Small 4 und Mistral Large 4 an.** Die Dokumentation beschreibt Large 4 als Mixture-of-Experts-Modell mit offenen Gewichten, 1 Mio. Tokens Kontext und mehr als 160 Sprachen. Mistral erklärt, die konkreten Datensätze, mit denen die Modelle trainiert w
- **DeepSeek veröffentlicht DeepSeek-V4 mit offenen Gewichten.** Laut Modellkarte ist V4-Pro ein Mixture-of-Experts-Modell mit 1,6 Billionen Parametern insgesamt und 49 Mrd. aktivierten, V4-Flash hat 284 Mrd. insgesamt und 13 Mrd. aktivierte, dazu 1 Mio. Tokens Kontext und hybride Attention. Ein neuer
- [Grundlagen: Was ist Prompt Engineering?](/de/prompt-engineering/what-is-prompt-engineering) — wie man das Wissen über LLM-Architektur auf systematisches Prompt-Design anwendet
- [Grundlagen: Kontextfenster erklärt — Warum KI vergisst](/de/prompt-engineering/context-windows-explained-why-ai-forgets) — Tiefgang zu Kontextfensterlimits und Retrieval-Strategien
- [Grundlagen: Tokens, Kosten & Limits: Die Ökonomie des KI-Promptings](/de/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — Token-Preisgestaltung, Rate Limits und Kostenoptimierung über GPT-6.3 Astra, Claude und Gemini
- [Grundlagen: KI-Halluzinationen erklärt — Warum LLMs Dinge erfinden](/de/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — wie Token-Vorhersage und fehlende Faktenabrufung zu Konfidenzfehlern führen
- [KI-Grenzen: Was LLMs nicht können](/de/prompt-engineering/ai-limitations-what-llms-cant-do) — die acht strukturellen Einschränkungen, die alle LLMs teilen, und der technische Workaround für jede
- **Beginnen Sie mit Tokens: Verstehen Sie, dass LLMs keine Buchstaben oder Wörter sehen, sondern Tokens (Subwort-Einheiten), im Englischen meist 1–2 Tokens pro Wort.** Nutzen Sie einen Online-Tokenizer (zum Beispiel von OpenAI), um Tokens in einem Beispieltext zu zählen. Sehen Sie, wie „ChatGPT" zu „
- **Experimentieren Sie mit Temperature und Top-p, um zu sehen, wie sie den Output verändern.** Erzeugen Sie Text bei T=0,0 (nahezu deterministisch), T=0,7 (variiert, aber kohärent) und T=1,5 (zufällig). Höheres T bedeutet mehr Variation. Top-p (Nucleus Sampling) filtert unwahrscheinliche Tokens herau
- **Verstehen Sie Kontextfenster: Das Modell „sieht" nur ein festes Fenster der jüngsten Tokens.** Das 1,05M-Token-Fenster von GPT-6.3 Astra entspricht ~790.000 Wörtern. Ältere Informationen werden „vergessen", weil sie außerhalb des Fensters liegen. Das erklärt, warum LLMs sich manchmal in einem lang
- Nein. LLMs verstehen Text nicht im menschlichen Sinne. Sie sagen das statistisch wahrscheinlichste nächste Token auf Basis der vorherigen Tokens voraus, basierend auf während des Trainings gelernten Mustern. Es gibt kein Verstehen, keine Absicht, kein Bewusstsein — nur gewichtete Wahrscheinlichkeits
- Ein Token ist die kleinste Einheit, die ein LLM verarbeitet — etwa 0,75 Wörter auf Englisch; in anderen Sprachen gelten andere Verhältnisse. Wörter, Subwörter, Satzzeichen und Leerzeichen werden alle zu Tokens. Die veröffentlichten tiktoken-Tokenizer von OpenAI verwenden BPE (Byte Pair Encoding), um
- Die Temperatur steuert, wie zufällig das Modell aus seiner Wahrscheinlichkeitsverteilung sampelt. Temperatur 0 wählt stets den Token mit der höchsten Wahrscheinlichkeit (nahezu deterministisch). Temperatur 1,0 sampelt proportional aus der Verteilung. Über 1,5 wird die Ausgabe deutlich zufälliger; Fe
- Modelle nutzen Informationen am Anfang und Ende eines langen Kontexts meist besser als solche in der Mitte – der von Liu et al. (2023) beschriebene „Lost in the Middle“-Effekt. Setzen Sie bei langen Prompts die wichtigste Anweisung an den Anfang und wiederholen Sie zentrale Vorgaben am Ende.
- Das Kontextfenster umfasst den gesamten Text, den das Modell während eines Inferenzaufrufs sehen kann — System-Prompt, Verlauf und aktuelle Nachricht. Es ist kein persistentes Gedächtnis: Wenn das Gespräch endet, behält das Modell nichts. GPT-6.3 Astra: 1.050.000 Tokens. Claude Opus 5.5: 1.000.000 T
- Der „Lost in the Middle“-Effekt, beschrieben von Liu et al. (2023), ist ein Leistungsabfall, wenn die relevante Information in der Mitte eines langen Kontexts statt am Anfang oder Ende steht. So verringern Sie ihn: kritische Anweisungen in den System-Prompt, das Wichtigste nach vorn und die zentrale
- RLHF ist eine Post-Training-Technik, bei der menschliche Bewerter Modellausgaben beurteilen, ein Belohnungsmodell trainiert wird und das LLM fine-getuned wird, den Reward zu maximieren. Bei Constitutional AI, 2022 von Anthropic beschrieben, prüft und überarbeitet das Modell seine Antworten anhand sc
- Was ist der Unterschied zwischen GPT-6.3 Astra, Claude und Gemini in der Architektur?
- Alle drei sind transformerbasierte LLMs, unterscheiden sich aber in Skalierung und Post-Training. GPT-6.3 Astra (OpenAI): 1.050.000 Tokens. Claude Opus 5.5 (Anthropic): 1.000.000 Tokens, laut Anthropic prägt eine schriftliche „Verfassung" sein Training. Gemini 4 Carbon (Google DeepMind): 1.048.576 T
- Auf Englisch entsprechen 1.000 Wörter ungefähr 1.300–1.350 Tokens. Etwa 1 Token = 0,75 Wörter. Für andere Sprachen, darunter Chinesisch und Japanisch, gelten andere Verhältnisse, zählen Sie daher mit dem Tokenizer Ihres Modells. Die Token-Anzahl beeinflusst direkt API-Kosten und Kontextfenster-Verbr
- Die Temperatur schärft oder verflacht die gesamte Wahrscheinlichkeitsverteilung — Temperatur 0 = nahezu deterministisch, Temperatur 1,0 = Standard, Temperatur 2,0 = sehr zufällig. Top-p (Nucleus Sampling) beschränkt das Sampling auf die kleinste Menge von Tokens, deren kumulierte Wahrscheinlichkeit 
- Was bedeutet ein Kontextfenster von 100 Millionen Tokens?
- Ein Modell könnte 100 Millionen Tokens in einer einzigen Anfrage lesen. Magic kündigte im August 2024 mit LTM-2-mini ein Forschungsmodell mit diesem Fenster an und beziffert es auf rund 10 Millionen Zeilen Code oder etwa 750 Romane. GPT-6.3 Astra, Claude Opus 5.5 und Gemini 4 Carbon bieten etwa 1 Mi
- Wie beeinflussen Tokens Qualität und Länge von LLM-Antworten?
- Eingabe und Antwort teilen sich das Kontextfenster, und jedes Modell begrenzt zusätzlich die Ausgabe: 128.000 Tokens bei GPT-6.3 Astra und Claude Opus 5.5. Ein niedriges Max-Tokens-Limit kann eine Antwort mitten im Satz abschneiden. Lange Eingaben kosten mehr und antworten langsamer, und die Genauig
- Nicht an sich. Ein Token ist ein Textstück, dem der Tokenizer eine ganzzahlige ID zuordnet. Im Modell wird zu jeder ID ein Embedding nachgeschlagen, also ein Zahlenvektor, mit dem die Transformer-Schichten arbeiten. Tokens werden also durch Vektoren dargestellt.
- [Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/abs/2307.03172) — Studie, die zeigt, dass die Leistung davon abhängt, wo die relevante Information in einem langen Kontext steht
- [OpenAI. tiktoken](https://github.com/openai/tiktoken) — die quelloffene BPE-Tokenizer-Bibliothek von OpenAI
- [Magic. 100M Token Context Windows](https://magic.dev/blog/100m-token-context-windows) — Ankündigung des Entwicklers zum 100M-Token-Forschungsmodell
- [Anthropic. Claude Models Overview](https://platform.claude.com/docs/en/models/overview) — aktuelle Kontext- und Ausgabelimits von Claude
- [Anthropic. Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) — Sampling-Parameter, die aktuelle Claude-Modelle ablehnen
- [OpenAI. GPT-6 Astra Leitfaden](https://developers.openai.com/api/docs/guides/latest-model/gpt-6-astra) — wann Temperatur und Top-p zu entfernen sind
- [Google. Neu in Gemini 3.6](https://ai.google.dev/gemini-api/docs/whats-new-gemini-3.6) — veraltete und ignorierte Sampling-Parameter
- [Mistral. Trainingsdatensätze](https://help.mistral.ai/en/articles/347390-does-mistral-ai-communicate-on-the-training-datasets) — was Mistral zu Trainingsdaten offenlegt
- [OpenAI. GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — Kontext- und Ausgabelimits von GPT-6.3 Astra
- [Google. Gemini 4 Carbon](https://aistudio.google.com/docs/models/gemini-4-carbon) — Kontext- und Ausgabelimits von Gemini 4 Carbon
- [Ollama. Context Length](https://docs.ollama.com/context-length) — Standard-Kontextlängen für lokale KI
- **Un LLM divide tu texto en tokens, los relaciona mediante la atención del transformer y predice el siguiente token a partir de una distribución de probabilidad, paso a paso. Por sí solo no consulta hechos, por lo que puede sonar seguro y aun así equivocarse.**
- Cómo funcionan los LLMs: tokens, attention, ventana de contexto, entrenamiento e inferencia, y por qué muchos modelos en la nube ya no aceptan temperatura.
- El modelo en sí no recuerda nada entre llamadas; si la aplicación o la API no guardan el historial, inclúyelo tú. Incluye el contexto previo relevante en el system prompt o el historial de conversación.
- El deck cubre: cómo la tokenización convierte texto en IDs de token, cómo funciona el transformer attention, el efecto "lost in the middle", diferencias entre RLHF y pretraining, y tabla de referencia de parámetros de inferencia (temperatura 0.0–2.0, top-p, max tokens). Descarga el PDF como tarjeta 
- Cuando escribes un prompt, el modelo convierte tu texto en una secuencia de IDs de token numéricos, los pasa por docenas de capas de transformer y produce una distribución de probabilidad sobre todo su vocabulario (típicamente 100.000–200.000 tokens). Toma muestras de un token de esa distribución, l
- Esta arquitectura explica varios comportamientos que confunden a los usuarios: por qué los LLMs "[alucinan](/es/prompt-engineering/prompt-engineering-glossary#hallucination)" hechos plausibles pero falsos (predicen texto probable, no verdad verificada), por qué pueden fallar en aritmética (patrones 
- **1 token ≈ 0.75 palabras en inglés.** Un documento de 1.000 palabras usa ~1.300 tokens. En otros idiomas la proporción es distinta.
- **La [temperatura](/es/prompt-engineering/prompt-engineering-glossary#temperature) regula creatividad frente a determinismo.** Temperatura 0 = casi determinista. Temperatura 1,0 = muestreo proporcional. Por encima de 1,5 la salida es mucho más aleatoria y los errores son más probables. Muchos modelo
- **Los [context windows](/es/prompt-engineering/prompt-engineering-glossary#context-window) no son memoria.** GPT-6.3 Astra: 1.05M tokens. Claude Opus 5.5: 1M tokens. Gemini 4 Carbon: 1M tokens. El modelo en sí no conserva nada entre sesiones.
- **La posición importa.** Los modelos suelen aprovechar mejor la información del principio y del final de un contexto largo que la del medio. Coloca las instrucciones críticas al principio y al final.
- **[RLHF](/es/prompt-engineering/prompt-engineering-glossary#rlhf) da forma al comportamiento, no a la capacidad.** Los rechazos, el tono y la utilidad vienen del fine-tuning post-entrenamiento — no de la arquitectura base.
- [Tokenización](/es/prompt-engineering/prompt-engineering-glossary#tokenization): Cómo el texto se convierte en números
- **Antes de que un LLM pueda procesar texto, debe convertirlo en una secuencia de identificadores de token enteros, un proceso llamado [tokenización](/es/prompt-engineering/prompt-engineering-glossary#tokenization).** Los tokenizadores tiktoken publicados por OpenAI usan Byte Pair Encoding (BPE), que
- La tokenización depende del idioma. El texto en inglés promedia aproximadamente 1 token por 0.75 palabras. Otros idiomas, como el chino y el japonés, siguen proporciones distintas y pueden necesitar más tokens para el mismo contenido, lo que afecta al coste de la API y al uso del context window, así
- Una consecuencia práctica clave es el efecto «lost in the middle». Liu et al. (2023) observaron que el rendimiento baja cuando la información relevante está en medio de un contexto largo y no al principio o al final. Como regla orientativa en prompts largos, pon las instrucciones críticas en el syst
- Durante el pretraining, el modelo procesa un corpus masivo — Meta publicó una cifra de aproximadamente 15 billones de tokens para la familia Llama 3. OpenAI, Anthropic y Google DeepMind no divulgan el tamaño del corpus de sus modelos frontier cerrados, así que cualquier cifra citada para GPT-6.3 Ast
- **Preentrenamiento:** predicción no supervisada del siguiente token sobre datos a escala de la web. Codifica patrones del lenguaje, conocimiento del mundo y atajos de razonamiento en los pesos. Los modelos de pesos abiertos van desde unos 1.000 millones hasta más de un billón de parámetros; los de m
- **RLHF / DPO:** las preferencias humanas orientan el modelo hacia respuestas útiles, inofensivas y honestas. DPO (Direct Preference Optimization) es una alternativa que requiere menos cómputo y se usó en los modelos Llama 3.
- **Constitutional AI (Anthropic):** Anthropic entrena a Claude con un conjunto de principios escritos (una "constitución"). En su investigación de 2022, la retroalimentación de IA guiada por esos principios redujo la dependencia de etiquetas humanas.
- **Durante la inferencia, el modelo genera el output token a token — calculando una distribución de probabilidad sobre todo el vocabulario y tomando muestras de ella según los parámetros de decodificación que controlas.** Los tres parámetros más importantes son [temperatura](/es/prompt-engineering/pr
- La inferencia tiene dos fases. En el prefill el modelo procesa todo tu prompt de una vez; en la decodificación genera la respuesta token a token. Una caché KV guarda los vectores key y value ya calculados para no recalcularlos con cada token nuevo. Acelera la generación, pero ocupa memoria que crece
- **Muchos modelos punteros en la nube ya no aceptan estos ajustes.** Claude Opus 5.5 devuelve un error si cambias temperature, top-p o top-k. OpenAI indica quitar temperature y top-p en GPT-6 Astra con razonamiento activo. Google indica que Gemini 3.6 y posteriores ignoran los valores personalizados.
- [Context Windows](/es/prompt-engineering/prompt-engineering-glossary#context-window): Lo que el modelo puede ver
- **El [context window](/es/prompt-engineering/prompt-engineering-glossary#context-window) es el número máximo de tokens que el modelo puede procesar en una sola llamada de inferencia — combinando el system prompt, el historial de conversación, los documentos y el user message actual.** El modelo en s
- Las palabras de GPT-6.3 Astra, Gemini 4 Carbon y Llama son estimaciones con unas 0,75 palabras en inglés por token (la cifra de Claude es de Anthropic) y las páginas son aproximadas. Las cifras anteriores son máximos del modelo. La IA local suele cargar menos: Ollama usa por defecto 4k tokens con me
- Gemini 4 Carbon (Google DeepMind)
- **Pon primero las instrucciones críticas.** El system prompt se procesa antes que cualquier mensaje del usuario. Las instrucciones enterradas en medio de prompts largos se pasan por alto con más facilidad por el efecto «lost in the middle». Pon las restricciones y la definición del rol en el system 
- **La temperatura es un dial, no un interruptor binario.** Si el modelo lo admite, usa temperatura 0 para generación de código y tareas de hechos. Usa 0.5–0.7 para generación de contenido. Por encima de 1.0 la salida es más variada y los errores son más probables.
- **El número de tokens afecta al coste y la latencia de forma lineal.** Los precios de la API son por token (input y output). Un system prompt de 10.000 tokens con 100 usuarios que envían una petición al día cuesta 1.000.000 tokens/día solo en input — comprime las instrucciones sin piedad.
- **Context window ≠ calidad de attention.** Un context window de 1.000.000 tokens no significa que el modelo preste igual atención a todos los 1.000.000 tokens. Con documentos muy largos, considera dividirlos y recuperar solo las partes relevantes (RAG) en lugar de enviarlo todo.
- El modelo en sí no recuerda nada entre llamadas; si la aplicación o la API no guardan el historial, inclúyelo tú
- Con el envío multimodelo de PromptQuorum puedes ejecutar un prompt en varios modelos a la vez y comparar las respuestas en paralelo. La temperatura solo afecta a los modelos que todavía aceptan el ajuste.
- **Las familias de LLM se diferencian en datos de entrenamiento y tokenización, y las normas para usarlas cambian según el mercado.** Entender estas diferencias es fundamental para los equipos que despliegan modelos globalmente.
- **Qwen publica modelos de pesos abiertos como Qwen4-35B-A3B**, cuya ficha indica un contexto nativo de 1.048.576 tokens y un diseño híbrido de atención lineal y dispersa. Los tokenizadores difieren entre familias de modelos, así que un mismo texto en chino, japonés o coreano puede dar recuentos dist
- **Mistral AI, con sede en Francia, ofrece Mistral Small 4 y Mistral Large 4.** Su documentación describe Large 4 como un modelo mixture-of-experts de pesos abiertos con 1 millón de tokens de contexto y más de 160 idiomas. Mistral declara que no divulga los conjuntos de datos concretos con los que en
- **DeepSeek publica DeepSeek-V4 con pesos abiertos.** Su ficha describe V4-Pro como un modelo mixture-of-experts con 1,6 billones de parámetros en total y 49.000 millones activados, V4-Flash con 284.000 millones en total y 13.000 millones activados, 1 millón de tokens de contexto y atención híbrida. 
- [Fundamentos: ¿Qué es el Prompt Engineering?](/es/prompt-engineering/what-is-prompt-engineering) — cómo aplicar el conocimiento de la arquitectura LLM al diseño sistemático de prompts
- [Fundamentos: Las ventanas de contexto explicadas: por qué la IA olvida](/es/prompt-engineering/context-windows-explained-why-ai-forgets) — análisis profundo de los límites del context window y las estrategias de recuperación
- [Fundamentos: Tokens, costes y límites: la economía del prompting con IA](/es/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — precios de tokens, límites de tasa y optimización de costes en GPT-6.3 Astra, Claude y Gemini
- [Fundamentos: Alucinaciones de la IA: por qué los LLMs inventan cosas](/es/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — cómo la predicción de tokens y la falta de recuperación de hechos llevan a errores de confianza
- [Limitaciones de la IA: lo que los LLMs no pueden hacer](/es/prompt-engineering/ai-limitations-what-llms-cant-do) — las ocho restricciones estructurales que comparten todos los LLMs y el workaround de ingeniería para cada una
- **Empieza con los tokens: entiende que los LLMs no ven letras ni palabras, ven tokens (unidades de subpalabra), normalmente 1–2 tokens por palabra en inglés.** Usa un tokenizador online (por ejemplo, el de OpenAI) para contar tokens en texto de muestra. Observa cómo "ChatGPT" se convierte en "Chat" 
- **Entiende por qué los LLMs alucinan: predicen "tokens probables siguientes" basándose en patrones de datos de entrenamiento, no "hechos correctos".** Cuando los datos de entrenamiento tienen información conflictiva o escasa sobre un tema, la mejor estimación del modelo a veces es incorrecta. Esta e
- **Experimenta con temperatura y top-p para ver cómo cambian el output.** Genera texto a T=0.0 (casi determinista), T=0.7 (variado pero coherente) y T=1.5 (aleatorio). Observa que mayor T = mayor variación. Entiende que top-p (nucleus sampling) filtra tokens poco probables, reduciendo el sinsentido. 
- **Entiende los context windows: el modelo "ve" solo una ventana fija de tokens recientes.** La ventana de 1.05M tokens de GPT-6.3 Astra es ~790.000 palabras. La información antigua se "olvida" porque cae fuera de la ventana. Esto explica por qué los LLMs a veces contradicen información anterior en u
- No. Los LLMs no entienden el texto en el sentido humano. Predicen el token siguiente estadísticamente más probable dado los tokens anteriores, basándose en patrones aprendidos durante el entrenamiento. No hay comprensión, intención ni conciencia — solo distribuciones de probabilidad ponderadas sobre
- Un token es la unidad más pequeña que procesa un LLM — aproximadamente 0.75 palabras en inglés; en otros idiomas la proporción es distinta. Las palabras, las subpalabras, la puntuación y los espacios se convierten en tokens. Los tokenizadores tiktoken publicados por OpenAI usan BPE (Byte Pair Encodi
- La temperatura controla con qué aleatoriedad el modelo toma muestras de su distribución de probabilidad. Temperatura 0 siempre elige el token de mayor probabilidad (casi determinista). Temperatura 1.0 toma muestras proporcionalmente de la distribución. Por encima de 1.5 la salida es mucho más aleato
- Los modelos suelen aprovechar mejor la información del principio y del final de un contexto largo que la del medio: es el efecto «lost in the middle» descrito por Liu et al. (2023). En prompts largos, pon la instrucción más crítica al principio y repite las restricciones clave al final.
- El context window es todo el texto que el modelo puede ver durante una sola llamada de inferencia — system prompt, historial y message actual. No es memoria persistente: cuando termina la conversación, el modelo no retiene nada. GPT-6.3 Astra: 1.050.000 tokens. Claude Opus 5.5: 1.000.000 tokens. Gem
- El efecto «lost in the middle», descrito por Liu et al. (2023), es una caída de rendimiento cuando la información relevante está en medio de un contexto largo y no al principio o al final. Para reducirlo, pon las instrucciones críticas en el system prompt, coloca lo más importante al principio y rep
- RLHF usa evaluadores humanos para puntuar outputs, entrena un modelo de recompensa y ajusta el LLM para maximizar la recompensa. En Constitutional AI, descrito por Anthropic en 2022, el modelo critica y revisa sus respuestas según principios escritos y luego aprende de juicios de preferencia generad
- ¿Cuál es la diferencia entre GPT-6.3 Astra, Claude y Gemini arquitecturalmente?
- Los tres son LLMs basados en transformer pero difieren en escala y post-entrenamiento. GPT-6.3 Astra (OpenAI): 1.050.000 tokens. Claude Opus 5.5 (Anthropic): 1.000.000 tokens, según Anthropic, una "constitución" escrita orienta su entrenamiento. Gemini 4 Carbon (Google DeepMind): 1.048.576 tokens. E
- En inglés, 1.000 palabras ≈ 1.300–1.350 tokens. Aproximadamente 1 token = 0.75 palabras. Otros idiomas, como el chino y el japonés, tienen proporciones distintas, así que cuenta con el tokenizador de tu modelo. El número de tokens afecta directamente al coste de la API y al consumo del context windo
- La temperatura aguza o aplana toda la distribución de probabilidad — temperatura 0 = casi determinista, temperatura 1.0 = estándar, temperatura 2.0 = muy aleatorio. Top-p (nucleus sampling) restringe el muestreo al conjunto más pequeño de tokens cuya probabilidad acumulada alcanza p — top-p 0.9 sign
- ¿Qué significa una ventana de contexto de 100 millones de tokens?
- Que un modelo podría leer 100 millones de tokens en una sola petición. Magic, que en agosto de 2024 anunció un modelo de investigación llamado LTM-2-mini con esa ventana, lo cifra en unos 10 millones de líneas de código o unas 750 novelas. GPT-6.3 Astra, Claude Opus 5.5 y Gemini 4 Carbon ofrecen alr
- ¿Cómo afectan los tokens a la calidad y la longitud de las respuestas?
- La entrada y la respuesta comparten la ventana de contexto, y cada modelo limita además la salida: 128.000 tokens en GPT-6.3 Astra y Claude Opus 5.5. Un límite de tokens bajo puede cortar una respuesta a media frase. Las entradas largas cuestan más y responden más despacio, y la precisión puede baja
- ¿Los tokens son vectores?
- No por sí mismos. Un token es un fragmento de texto al que el tokenizador asigna un identificador entero. Dentro del modelo cada identificador se convierte en un embedding, un vector de números, y las capas del transformer trabajan con esos vectores. Es decir, los tokens se representan mediante vect
- [Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/abs/2307.03172) — estudio que muestra que el rendimiento depende de dónde está la información relevante en un contexto largo
- [OpenAI. tiktoken](https://github.com/openai/tiktoken) — la biblioteca de tokenización BPE de código abierto de OpenAI
- [EleutherAI. GPT-NeoX-20B: An Open-Source Autoregressive Language Model](https://arxiv.org/abs/2204.06745) — análisis de documentación de entrenamiento de un modelo de código abierto y sus decisiones de arquitectura
- [Fu et al., 2023. "Hungry Hungry Hippos: Towards Language Modeling with State Space Models"](https://arxiv.org/abs/2212.14052) — investigación sobre alternativas de espacio de estados a la atención pura del transformer para contextos largos
- [Magic. 100M Token Context Windows](https://magic.dev/blog/100m-token-context-windows) — anuncio del desarrollador sobre el modelo de investigación de 100M de tokens
- [Anthropic. Claude Models Overview](https://platform.claude.com/docs/en/models/overview) — límites actuales de contexto y salida de Claude
- [Anthropic. Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) — parámetros de muestreo que rechazan los modelos Claude actuales
- [OpenAI. Guía de GPT-6 Astra](https://developers.openai.com/api/docs/guides/latest-model/gpt-6-astra) — cuándo quitar temperature y top-p
- [Google. Novedades de Gemini 3.6](https://ai.google.dev/gemini-api/docs/whats-new-gemini-3.6) — parámetros de muestreo obsoletos e ignorados
- [Mistral. Datos de entrenamiento](https://help.mistral.ai/en/articles/347390-does-mistral-ai-communicate-on-the-training-datasets) — qué divulga Mistral sobre sus datos de entrenamiento
- [OpenAI. GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — límites de contexto y salida de GPT-6.3 Astra
- [Google. Gemini 4 Carbon](https://aistudio.google.com/docs/models/gemini-4-carbon) — límites de contexto y salida de Gemini 4 Carbon
- [Ollama. Context Length](https://docs.ollama.com/context-length) — contexto por defecto para IA local
- **يقسّم النموذج اللغوي الكبير نصك إلى رموز، ويربط بينها بآلية الانتباه في بنية المحوّل، ثم يتنبأ بالرمز التالي من توزيع احتمالي، خطوة بخطوة. وهو لا يتحقق من الحقائق بمفرده، لذا قد يبدو واثقًا من إجابته ويكون مخطئًا رغم ذلك.**
- كيف تعمل نماذج LLMs: الرموز والانتباه والسياق
- كيف تعمل نماذج LLMs: الرموز، والانتباه، ونافذة السياق، والتدريب والاستدلال، ولماذا لم تعد نماذج سحابية كثيرة تقبل ضبط درجة الحرارة.
- النموذج نفسه لا يحتفظ بذاكرة بين الاستدعاءات؛ وإذا لم يحفظ التطبيق أو الواجهة السجل فأرفقه بنفسك. أدرج السياق السابق ذا الصلة في التلقيح النظامي أو تاريخ المحادثة.
- يغطي العرض التقديمي: كيف يحوّل التحليل إلى رموز النصَّ إلى معرّفات، وكيف يعمل انتباه المحوّل، وتأثير "الضياع في المنتصف"، والفروق بين RLHF والتدريب المسبق، وجدول مرجعي لمعاملات الاستدلال (درجة الحرارة 0.0–2.0، top-p، الحد الأقصى للرموز). نزّل ملف PDF كبطاقة مرجعية لبنية LLM.
- عندما تكتب تلقيحاً، يحوّل النموذج نصّك إلى تسلسل من معرّفات الرموز الرقمية، ويمرّرها عبر عشرات طبقات المحوّل، ثم يُنتج توزيعاً احتمالياً على كامل مفرداته (عادةً 100,000–200,000 رمز). يأخذ عيّنة من رمز ذلك التوزيع، يضيفه إلى التسلسل، ويكرر حتى يُولّد رمز الإيقاف أو يصل الحد الأقصى للمخرجات.
- **1 رمز ≈ 0.75 كلمة بالإنجليزية.** مستند من 1,000 كلمة يستخدم ~1,300 رمز. وتختلف النسبة في اللغات الأخرى.
- **[درجة الحرارة](/ar/prompt-engineering/prompt-engineering-glossary#temperature) توازن بين الإبداع والحتمية.** درجة الحرارة 0 قريبة من الحتمية، و1.0 أخذ عيّنات تناسبي، وفوق 1.5 يصبح المخرج أكثر عشوائية بكثير وتزداد احتمالية الأخطاء. ولم تعد نماذج سحابية كثيرة تقبلها.
- **[نوافذ السياق](/ar/prompt-engineering/prompt-engineering-glossary#context-window) ليست ذاكرة.** GPT-6.3 Astra: 1.05M رمز. Claude Opus 5.5: 1M رمز. Gemini 4 Carbon: 1M رمز. النموذج نفسه لا يحتفظ بشيء بين الجلسات.
- **الموضع مهم.** تستفيد النماذج عادةً من معلومات بداية السياق الطويل ونهايته أكثر من معلومات وسطه. ضع التعليمات الحاسمة في البداية والنهاية.
- **[RLHF](/ar/prompt-engineering/prompt-engineering-glossary#rlhf) يُشكّل السلوك لا القدرة.** الرفض والنبرة والفائدة تأتي من الضبط الدقيق بعد التدريب — لا من البنية الأساسية.
- [التحليل إلى رموز](/ar/prompt-engineering/prompt-engineering-glossary#tokenization): كيف يتحوّل النص إلى أرقام
- **قبل أن يعالج نموذج LLM أي نص يجب تحويله إلى تسلسل من معرّفات رموز صحيحة، وتُسمى هذه العملية [التحليل إلى رموز](/ar/prompt-engineering/prompt-engineering-glossary#tokenization).** تستخدم محلّلات tiktoken التي تنشرها OpenAI ترميز الأزواج الثنائية (BPE) الذي يقسّم النص إلى أجزاء كلمات متكررة. ولدى ال
- يعتمد التحليل إلى رموز على اللغة. يبلغ متوسط النص الإنجليزي حوالي رمز واحد لكل 0.75 كلمة. أما اللغات الأخرى، ومنها الصينية واليابانية، فتختلف فيها النسبة وقد يحتاج المحتوى نفسه إلى رموز أكثر، مما يؤثر على تكلفة الواجهة البرمجية واستخدام نافذة السياق، لذا احسب العدد بمحلّل نموذجك. حُسبت الأمثلة أدناه
- من أهم التداعيات العملية تأثير \"الضياع في المنتصف\". فقد لاحظ Liu et al. (2023) أن الأداء يتراجع عندما تقع المعلومة المطلوبة في منتصف سياق طويل بدل بدايته أو نهايته. وكقاعدة تقريبية في التلقيحات الطويلة، ضع التعليمات الحاسمة في التلقيح النظامي وكرّر القيد الأهم في نهاية رسالتك.
- خلال التدريب المسبق، يعالج النموذج مجموعة بيانات ضخمة — نشرت Meta رقماً يقارب 15 تريليون رمز لعائلة Llama 3. أمّا OpenAI وAnthropic وGoogle DeepMind فلا تُفصح عن أحجام مجموعات بيانات نماذجها الحدّية المغلقة، لذا فأي رقم يُذكر عن GPT-6.3 Astra أو Claude Opus 5.5 أو Gemini 4 Carbon هو تقدير وليس رقماً
- **التدريب المسبق:** تنبؤ غير خاضع للإشراف بالرمز التالي على بيانات بحجم الويب، تُرمَّز خلاله أنماط اللغة ومعرفة العالم واختصارات الاستدلال في الأوزان. تتراوح النماذج مفتوحة الأوزان بين نحو مليار وأكثر من تريليون معامل، وتذكر نماذج mixture-of-experts إجمالياً يفوق كثيراً ما يُفعَّل لكل رمز، لذا قارن 
- **RLHF / DPO:** توجّه التفضيلات البشرية النموذج نحو مخرجات مفيدة وغير ضارة وصادقة. وDPO (التحسين المباشر للتفضيل) بديل أقل استهلاكاً للحوسبة استُخدم في نماذج Llama 3.
- **الذكاء الاصطناعي الدستوري (Anthropic):** تدرّب Anthropic نموذج Claude بمجموعة من المبادئ المكتوبة ("الدستور"). وفي بحثها عام 2022 استُخدمت تغذية راجعة من الذكاء الاصطناعي وفق هذه المبادئ لتقليل الاعتماد على التقييمات البشرية.
- **خلال الاستدلال، يُولّد النموذج المخرج رمزاً تلو الآخر — محسوباً توزيعاً احتمالياً على كامل المفردات وآخذاً عيّنة منه وفق معاملات فك الترميز التي تتحكم فيها.** أهم ثلاثة معاملات هي [درجة الحرارة](/ar/prompt-engineering/prompt-engineering-glossary#temperature) و[top-p](/ar/prompt-engineering/prompt-
- للاستدلال مرحلتان. في مرحلة التهيئة (prefill) يعالج النموذج تلقيحك كله دفعة واحدة، وفي مرحلة فك الترميز (decode) يُنتج الإجابة رمزاً تلو الآخر. تحتفظ ذاكرة KV المؤقتة بمتجهات key وvalue المحسوبة حتى لا يُعاد حسابها مع كل رمز جديد. وهي تسرّع التوليد لكنها تشغل ذاكرة تكبر مع طول السياق، وهذا أحد أسباب
- **لم تعد نماذج سحابية متقدمة كثيرة تقبل هذه الإعدادات.** يُرجع Claude Opus 5.5 خطأً عند تغيير درجة الحرارة أو top-p أو top-k. وتطلب OpenAI حذف درجة الحرارة وtop-p في GPT-6 Astra عند تفعيل الاستدلال. وتقول Google إن Gemini 3.6 والإصدارات الأحدث تتجاهل القيم المخصصة. لذا ينطبق الجدول أساساً على نماذج 
- [نوافذ السياق](/ar/prompt-engineering/prompt-engineering-glossary#context-window): ما يراه النموذج
- **[نافذة السياق](/ar/prompt-engineering/prompt-engineering-glossary#context-window) هي الحد الأقصى لعدد الرموز التي يستطيع النموذج معالجتها في استدعاء استدلال واحد — جامعةً التلقيح النظامي وتاريخ المحادثة والمستندات والرسالة الحالية للمستخدم.** النموذج نفسه لا يحتفظ بشيء بين الاستدعاءات؛ وقد يحفظ ال
- أعداد الكلمات لنماذج GPT-6.3 Astra وGemini 4 Carbon وLlama تقديرية بمعدل نحو 0.75 كلمة إنجليزية لكل رمز (رقم Claude صادر عن Anthropic)، وأعداد الصفحات تقريبية. الأرقام أعلاه هي الحدود القصوى للنماذج. وغالباً ما يحمّل الذكاء الاصطناعي المحلي أقل من ذلك: يستخدم Ollama افتراضياً 4k رمز عند أقل من 24 Gi
- Gemini 4 Carbon (Google DeepMind)
- **ضع التعليمات الحاسمة أولاً.** يُعالَج التلقيح النظامي قبل أي رسالة من المستخدم. والتعليمات المدفونة في وسط تلقيح طويل يسهل إغفالها بسبب تأثير \"الضياع في المنتصف\". ضع القيود وتعريف الدور في التلقيح النظامي.
- **درجة الحرارة مقياس تدريجي لا مفتاح ثنائي.** إذا كان النموذج يقبلها، استخدم درجة الحرارة 0 لتوليد الكود والمهام الواقعية. استخدم 0.5–0.7 لتوليد المحتوى. فوق 1.0 يصبح المخرج أكثر تنوعاً وتزداد احتمالية الأخطاء.
- **عدد الرموز يؤثر على التكلفة والكمون خطياً.** أسعار الواجهة البرمجية لكل رمز (مدخل ومخرج). تلقيح نظامي من 10,000 رمز مع 100 مستخدم يرسل كل منهم طلباً واحداً يومياً يُكلّف 1,000,000 رمز/يوم من المدخلات فقط — اضغط التعليمات بلا رحمة.
- **نافذة السياق ≠ جودة الانتباه.** نافذة سياق من 1,000,000 رمز لا تعني انتباه النموذج المتساوي لجميع الرموز. مع المستندات الطويلة جداً فكّر في تقسيمها واسترجاع الأجزاء ذات الصلة فقط (RAG) بدلاً من إرسال كل شيء.
- النموذج نفسه لا يحتفظ بذاكرة بين الاستدعاءات؛ وإذا لم يحفظ التطبيق أو الواجهة السجل فأرفقه بنفسك
- باستخدام الإرسال متعدد النماذج في PromptQuorum يمكنك تشغيل تلقيح واحد على عدة نماذج معاً ومقارنة المخرجات جنباً إلى جنب. ولا تؤثر درجة الحرارة إلا في النماذج التي ما زالت تقبل هذا الإعداد.
- **تختلف عائلات نماذج LLM في بيانات التدريب والتحليل إلى رموز، وتختلف قواعد استخدامها من سوق إلى آخر.** إن فهم هذه الاختلافات جوهري للفرق التي تنشر نماذج عالمياً.
- **تنشر Qwen نماذج مفتوحة الأوزان مثل Qwen4-35B-A3B**، وتذكر بطاقة النموذج سياقاً أصلياً من 1,048,576 رمزاً وتصميماً هجيناً يجمع الانتباه الخطي والمتناثر. تختلف محلّلات الرموز بين عائلات النماذج، فقد يختلف عدد الرموز للنص الصيني أو الياباني أو الكوري نفسه. احسب بمحلّل النموذج الذي تستخدمه فعلاً.
- **تقدّم Mistral AI، ومقرها فرنسا، نموذجَي Mistral Small 4 وMistral Large 4.** تصف وثائقها Large 4 بأنه نموذج mixture-of-experts مفتوح الأوزان بسياق من مليون رمز وأكثر من 160 لغة. وتصرّح Mistral بأنها لا تكشف عن مجموعات البيانات المحددة المستخدمة في تدريب نماذجها، لذا تحقق من الامتثال للائحة GDPR وقا
- **تنشر DeepSeek نموذج DeepSeek-V4 بأوزان مفتوحة.** تصف بطاقة النموذج V4-Pro بأنه mixture-of-experts بإجمالي 1.6 تريليون معامل منها 49 ملياراً نشطة، وV4-Flash بإجمالي 284 ملياراً منها 13 ملياراً نشطة، مع سياق من مليون رمز وانتباه هجين. ونُشر أيضاً إصدار أحدث هو V4.1-Flash.
- [الأساسيات: نوافذ السياق — لماذا ينسى الذكاء الاصطناعي](/ar/prompt-engineering/context-windows-explained-why-ai-forgets) — تحليل معمّق لحدود نافذة السياق واستراتيجيات الاسترداد
- [الأساسيات: الرموز والتكاليف والحدود: اقتصاديات تلقيح الذكاء الاصطناعي](/ar/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — أسعار الرموز وحدود المعدل وتحسين التكاليف في GPT-6.3 Astra وClaude وGemini
- **ابدأ بالرموز: افهم أن نماذج LLM لا ترى حروفاً أو كلمات، بل ترى رموزاً (وحدات فرعية للكلمات)، عادةً 1–2 رمز لكل كلمة إنجليزية.** استخدم أداة تحليل رموز عبر الإنترنت (OpenAI) لعد الرموز في نص نموذجي. لاحظ كيف تتحول "ChatGPT" إلى "Chat" + "GPT"، وكيف يؤثر ذلك على الأسعار ونوافذ السياق.
- **افهم لماذا تُهلوس نماذج LLM: إنها تتنبأ بـ"الرموز التالية المحتملة" بناءً على أنماط بيانات التدريب لا "الحقائق الصحيحة".** عندما تحتوي بيانات التدريب على معلومات متضاربة أو شحيحة حول موضوع ما، قد يكون أفضل تخمين النموذج خاطئاً في بعض الأحيان. هذه خاصية أصيلة لا ثغرة قابلة للإصلاح. اضبط درجة الحرار
- **جرّب درجة الحرارة وtop-p لترى كيف تُغيّر المخرج.** ولّد نصاً عند T=0.0 (قريب من الحتمية) وT=0.7 (متنوع لكن متماسك) وT=1.5 (عشوائي). لاحظ أن T أعلى = تنوع أكبر. افهم أن top-p (أخذ عيّنات النواة) يُصفّي الرموز قليلة الاحتمال مما يُقلّل الهراء. جرّب ذلك على نموذج ذكاء اصطناعي محلي، لأن نماذج سحابية ك
- **افهم نوافذ السياق: النموذج "يرى" فقط نافذة ثابتة من الرموز الأخيرة.** نافذة 1.05M رمز لـGPT-6.3 Astra هي ~790,000 كلمة. المعلومات القديمة "تُنسى" لأنها تسقط خارج النافذة. يُفسّر هذا لماذا تتناقض نماذج LLM أحياناً مع معلومات سابقة في محادثة طويلة.
- لا. لا تفهم نماذج LLM النص بالمعنى البشري. إنها تتنبأ بالرمز التالي الأكثر احتمالاً إحصائياً بناءً على الرموز السابقة، استناداً إلى الأنماط المتعلَّمة أثناء التدريب. لا يوجد فهم أو نية أو وعي — فقط توزيعات احتمالية موزونة على مفردات مؤلفة من حوالي 100,000–200,000 رمز.
- الرمز هو أصغر وحدة تعالجها نماذج LLM — حوالي 0.75 كلمة بالإنجليزية، وتختلف النسبة في اللغات الأخرى. تُحوَّل الكلمات والكلمات الفرعية وعلامات الترقيم والمسافات إلى رموز. تستخدم محلّلات tiktoken التي تنشرها OpenAI ترميز BPE (ترميز الأزواج الثنائية) لتقسيم النص إلى رموز. مستند من 1,000 كلمة يُصبح حوالي
- درجة الحرارة تتحكم في مدى عشوائية أخذ النموذج عيّنات من توزيع احتمالاته. درجة الحرارة 0 دائماً تختار الرمز الأعلى احتمالاً (قريب من الحتمية). درجة الحرارة 1.0 تأخذ عيّنات تناسبياً من التوزيع. فوق 1.5 يصبح المخرج أكثر عشوائية بكثير وتزداد احتمالية الأخطاء. والنطاق 0.1–0.7 نقطة بداية شائعة. لم يعد Cla
- تستفيد النماذج عادةً من معلومات بداية السياق الطويل ونهايته أكثر من وسطه، وهو تأثير \"الضياع في المنتصف\" الذي وصفه Liu et al. (2023). في التلقيحات الطويلة ضع التعليمة الأهم في البداية وكرّر القيود الأساسية في النهاية.
- نافذة السياق هي كل النص الذي يستطيع النموذج رؤيته أثناء استدعاء استدلال واحد — التلقيح النظامي والتاريخ والرسالة الحالية. إنها ليست ذاكرة مستمرة: عند انتهاء المحادثة، لا يحتفظ النموذج بشيء. GPT-6.3 Astra: 1,050,000 رمز. Claude Opus 5.5: 1,000,000 رمز. Gemini 4 Carbon: 1,048,576 رمز.
- تأثير \"الضياع في المنتصف\" الذي وصفه Liu et al. (2023) هو تراجع في الأداء عندما تقع المعلومة المطلوبة في وسط سياق طويل بدل بدايته أو نهايته. للحد منه ضع التعليمات الحاسمة في التلقيح النظامي، وقدّم المحتوى الأهم، وكرّر القيد الأساسي في النهاية. ومع مجموعات المستندات الكبيرة جداً يكون التوليد المعزَّ
- يستخدم RLHF مُقيّمين بشريين لتقييم المخرجات، ويُدرّب نموذج مكافأة، ويضبط نموذج LLM لتعظيم المكافأة. أما الذكاء الاصطناعي الدستوري الذي وصفته Anthropic عام 2022 فيقوم فيه النموذج بنقد إجاباته ومراجعتها وفق مبادئ مكتوبة، ثم يتعلم من أحكام تفضيل يصدرها الذكاء الاصطناعي، مما يتطلب تقييمات بشرية أقل بكثي
- ما الفرق المعماري بين GPT-6.3 Astra وClaude وGemini؟
- الثلاثة نماذج LLM قائمة على المحوّل لكنها تختلف في الحجم وما بعد التدريب. GPT-6.3 Astra (OpenAI): 1,050,000 رمز. Claude Opus 5.5 (Anthropic): 1,000,000 رمز، وتقول Anthropic إن "دستوراً" مكتوباً يوجّه تدريبه. Gemini 4 Carbon (Google DeepMind): 1,048,576 رمز. أصبحت نوافذ السياق في الفئة العليا متقاربة
- بالإنجليزية، 1,000 كلمة ≈ 1,300–1,350 رمز. تقريباً 1 رمز = 0.75 كلمة. أما اللغات الأخرى، ومنها الصينية واليابانية، فتختلف فيها النسبة، لذا احسب العدد بمحلّل نموذجك. يؤثر عدد الرموز مباشرةً على تكلفة الواجهة البرمجية واستهلاك نافذة السياق. تختلف أدوات التحليل إلى رموز باختلاف المزوّد: تذكر Anthropic 
- درجة الحرارة تُحدّد أو تُسطّح توزيع الاحتمالات بأكمله — درجة الحرارة 0 = قريب من الحتمية، 1.0 = قياسي، 2.0 = عشوائي جداً. Top-p (أخذ عيّنات النواة) يقصر أخذ العيّنات على أصغر مجموعة من الرموز التي يبلغ احتمالها التراكمي p — top-p 0.9 يعني \"أخذ عيّنات من الرموز التي تُشكّل 90% من كتلة الاحتمال\". لم
- ماذا تعني نافذة سياق من 100 مليون رمز؟
- تعني أن النموذج يستطيع قراءة 100 مليون رمز في طلب واحد. وقد أعلنت Magic في أغسطس 2024 عن نموذج بحثي اسمه LTM-2-mini بهذه النافذة، وتقدّرها بنحو 10 ملايين سطر برمجي أو نحو 750 رواية. أما GPT-6.3 Astra وClaude Opus 5.5 وGemini 4 Carbon فتوفر نحو مليون رمز، أي أقل بنحو 100 مرة. حجم النافذة يبيّن مقدار 
- كيف تؤثر الرموز في جودة الإجابات وطولها؟
- يتقاسم المدخل والإجابة نافذة السياق، ولكل نموذج أيضاً حد لطول المخرج: 128,000 رمز في GPT-6.3 Astra وClaude Opus 5.5. وقد يقطع الحد المنخفض للرموز الإجابة في منتصف الجملة. المدخلات الطويلة تكلّف أكثر وتستجيب أبطأ، وقد تتراجع الدقة مع امتلاء النافذة، لذا أرسل ما يلزم بدل كل شيء.
- ليست متجهات بحد ذاتها. الرمز جزء من النص يمنحه المحلّل معرّفاً صحيحاً. وداخل النموذج يقابل كل معرّف تضمين، أي متجه من الأرقام، وتعمل طبقات المحوّل على هذه المتجهات. أي أن الرموز تُمثَّل بمتجهات.
- [Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/abs/2307.03172) — دراسة تبيّن أن أداء النموذج يعتمد على موضع المعلومة المطلوبة في السياق الطويل
- [OpenAI. tiktoken](https://github.com/openai/tiktoken) — مكتبة OpenAI مفتوحة المصدر للتحليل إلى رموز بطريقة BPE
- [EleutherAI. GPT-NeoX-20B: An Open-Source Autoregressive Language Model](https://arxiv.org/abs/2204.06745) — توثيق تدريب نموذج مفتوح المصدر وتحليل خياراته المعمارية
- [Fu et al., 2023. "Hungry Hungry Hippos: Towards Language Modeling with State Space Models"](https://arxiv.org/abs/2212.14052) — بحث في بدائل فضاء الحالة للانتباه الخالص في المحوّل لمعالجة السياقات الطويلة
- [Magic. 100M Token Context Windows](https://magic.dev/blog/100m-token-context-windows) — إعلان المطوّر عن النموذج البحثي ذي المئة مليون رمز
- [Anthropic. Claude Models Overview](https://platform.claude.com/docs/en/models/overview) — حدود السياق والمخرج الحالية في Claude
- [Anthropic. Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) — معاملات أخذ العيّنات التي ترفضها نماذج Claude الحالية
- [OpenAI. دليل GPT-6 Astra](https://developers.openai.com/api/docs/guides/latest-model/gpt-6-astra) — متى تُحذف درجة الحرارة وtop-p
- [Google. الجديد في Gemini 3.6](https://ai.google.dev/gemini-api/docs/whats-new-gemini-3.6) — معاملات أخذ العيّنات المهملة والمتجاهلة
- [Mistral. بيانات التدريب](https://help.mistral.ai/en/articles/347390-does-mistral-ai-communicate-on-the-training-datasets) — ما تفصح عنه Mistral بشأن بيانات التدريب
- [OpenAI. GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — حدود السياق والمخرج في GPT-6.3 Astra
- [Google. Gemini 4 Carbon](https://aistudio.google.com/docs/models/gemini-4-carbon) — حدود السياق والمخرج في Gemini 4 Carbon
- [Ollama. Context Length](https://docs.ollama.com/context-length) — أطوال السياق الافتراضية للذكاء الاصطناعي المحلي
- **Un LLM découpe votre texte en tokens, les met en relation grâce à l’attention du transformer et prédit le token suivant à partir d’une distribution de probabilité, pas à pas. Seul, il ne vérifie aucun fait : il peut donc sembler sûr et se tromper.**
- LLM : tokens, contexte et inférence, comment ça marche
- Comment fonctionne un LLM : tokens, attention, fenêtre de contexte, entraînement, inférence, et pourquoi bien des modèles cloud refusent la température.
- Le modèle lui-même ne retient rien d’un appel à l’autre ; si l’application ou l’API ne conserve pas l’historique, fournissez-le. Incluez le contexte précédent pertinent dans le system prompt ou l\'historique de conversation.
- Le diaporama ci-dessous couvre : la tokenisation convertit le texte en ID de jetons, comment fonctionne l\'attention du transformateur, l\'effet « perdu au milieu », les différences entre RLHF et préentraînement, et un tableau de référence des paramètres d\'inférence (température 0,0–2,0, top-p, max
- Lorsque vous saisissez un prompt, le modèle convertit votre texte en une séquence d\'identifiants de tokens numériques, les fait passer à travers des dizaines de couches transformer et produit une distribution de probabilités sur l\'ensemble de son vocabulaire (typiquement 100 000 à 200 000 tokens).
- Cette architecture explique plusieurs comportements qui désorientent les utilisateurs : pourquoi les LLMs "[hallucinent](/fr/prompt-engineering/prompt-engineering-glossary#hallucination)" des faits plausibles mais faux (ils prédisent un texte probable, pas des vérités vérifiées), pourquoi ils peuven
- **1 token ≈ 0,75 mot en anglais.** Un document de 1 000 mots utilise ~1 300 tokens. Le ratio diffère dans les autres langues.
- **La [température](/fr/prompt-engineering/prompt-engineering-glossary#temperature) arbitre entre créativité et déterminisme.** Température 0 = quasi déterministe. Température 1,0 = échantillonnage proportionnel. Au-delà de 1,5, la sortie devient bien plus aléatoire et les erreurs plus probables. Bea
- **Les [fenêtres de contexte](/fr/prompt-engineering/prompt-engineering-glossary#context-window) ne sont pas de la mémoire.** GPT-6.3 Astra : 1,05M tokens. Claude Opus 5.5 : 1M tokens. Gemini 4 Carbon : 1 M de tokens. Le modèle lui-même ne retient rien d’une session à l’autre.
- **La position compte.** Les modèles exploitent généralement mieux le début et la fin d’un long contexte que le milieu. Placez les consignes critiques au début et à la fin.
- **Le [RLHF](/fr/prompt-engineering/prompt-engineering-glossary#rlhf) façonne le comportement, pas les capacités.** Les refus, le ton et la serviabilité proviennent du fine-tuning post-entraînement — pas de l\'architecture de base.
- [Tokenisation](/fr/prompt-engineering/prompt-engineering-glossary#tokenization) : comment le texte devient des nombres
- **Avant de pouvoir traiter un texte, un LLM doit le convertir en une suite d’identifiants de tokens entiers : c’est la [tokenisation](/fr/prompt-engineering/prompt-engineering-glossary#tokenization).** Les tokenizers tiktoken publiés par OpenAI utilisent le Byte Pair Encoding (BPE), qui découpe le t
- La tokenisation dépend de la langue. Le texte anglais représente en moyenne 1 token pour 0,75 mots. Les autres langues, dont le chinois et le japonais, suivent d’autres ratios et un même contenu peut demander plus de tokens, ce qui affecte le coût de l’API et l’utilisation de la fenêtre de contexte 
- Conséquence pratique majeure : l’effet « lost in the middle ». Liu et al. (2023) ont observé que les performances baissent quand l’information utile se trouve au milieu d’un long contexte plutôt qu’au début ou à la fin. Règle pratique pour les longs prompts : placez les consignes critiques dans le s
- Pendant le pré-entraînement, le modèle traite un corpus massif — Meta a publié un ordre de grandeur d\'environ 15 billions de tokens pour la famille Llama 3. OpenAI, Anthropic et Google DeepMind ne divulguent pas la taille du corpus de leurs modèles frontier fermés : tout chiffre avancé pour GPT-6.3
- **Pré-entraînement :** prédiction non supervisée du token suivant sur des données à l’échelle du web. Les motifs de la langue, des connaissances sur le monde et des raccourcis de raisonnement sont encodés dans les poids. Les modèles à poids ouverts vont d’environ 1 milliard à plus de 1 000 milliards
- **RLHF / DPO :** les préférences humaines orientent le modèle vers des réponses utiles, inoffensives et honnêtes. Le DPO (Direct Preference Optimization), moins gourmand en calcul, a été utilisé pour les modèles Llama 3.
- **Constitutional AI (Anthropic) :** Anthropic entraîne Claude avec des principes écrits (une « constitution »). Dans ses travaux de 2022, un retour fourni par l’IA selon ces principes réduisait le besoin d’annotations humaines.
- **Pendant l\'inférence, le modèle génère la sortie token par token — calcule une distribution de probabilités sur l\'ensemble du vocabulaire et échantillonne selon les paramètres de décodage que vous contrôlez.** Les trois paramètres les plus importants sont la [température](/fr/prompt-engineering/p
- L’inférence comporte deux phases. Au prefill, le modèle traite tout votre prompt d’un coup ; au décodage, il produit la réponse token par token. Un cache KV conserve les vecteurs key et value déjà calculés pour ne pas les recalculer à chaque nouveau token. Il accélère la génération mais occupe une m
- **Beaucoup de modèles cloud de pointe n’acceptent plus ces réglages.** Claude Opus 5.5 renvoie une erreur si la température, le top-p ou le top-k sont modifiés. OpenAI demande de retirer température et top-p pour GPT-6 Astra quand le raisonnement est actif. Selon Google, Gemini 3.6 et les versions s
- [Fenêtres de contexte](/fr/prompt-engineering/prompt-engineering-glossary#context-window) : ce que le modèle peut voir
- **La [fenêtre de contexte](/fr/prompt-engineering/prompt-engineering-glossary#context-window) est le nombre maximum de tokens que le modèle peut traiter en un seul appel d\'inférence — combinant le system prompt, l\'historique de conversation, les documents et le message utilisateur actuel.** Le mod
- Les nombres de mots pour GPT-6.3 Astra, Gemini 4 Carbon et Llama sont des estimations à environ 0,75 mot anglais par token (le chiffre de Claude vient d’Anthropic) et les nombres de pages sont indicatifs. Les valeurs ci-dessus sont des maximums. En IA locale, on charge souvent moins : Ollama utilise
- Gemini 4 Carbon (Google DeepMind)
- **Placez les consignes critiques en premier.** Le system prompt est traité avant tout message utilisateur. Une consigne enfouie au milieu d’un long prompt risque davantage d’être ignorée à cause de l’effet « lost in the middle ». Mettez contraintes et définition du rôle dans le system prompt.
- **La température est un réglage graduel, pas un interrupteur.** Si le modèle l’accepte : température 0 pour la génération de code et les tâches factuelles. 0,5–0,7 pour la génération de contenu. Au-dessus de 1,0, la sortie est plus variée et les erreurs plus probables.
- **Le nombre de tokens affecte le coût et la latence de façon linéaire.** La tarification API est par token (entrée et sortie). Un system prompt de 10 000 tokens avec 100 utilisateurs envoyant chacun une requête par jour coûte 1 000 000 tokens/jour en entrée seule — compressez les instructions sans c
- **Fenêtre de contexte ≠ qualité d\'attention.** Une fenêtre de contexte de 1 000 000 tokens ne signifie pas que le modèle accorde une attention égale aux 1 000 000 tokens. Pour les documents très longs, envisagez de les découper et de ne récupérer que les passages utiles (RAG) au lieu de tout envoye
- Le modèle lui-même ne retient rien d’un appel à l’autre ; si l’application ou l’API ne conserve pas l’historique, fournissez-le
- Avec l’envoi multimodèle de PromptQuorum, vous exécutez un prompt sur plusieurs modèles à la fois et comparez les réponses côte à côte. La température n’agit que sur les modèles qui acceptent encore ce réglage.
- **Les familles de LLM diffèrent par leurs données d\'entraînement et leur tokenisation, et les règles qui encadrent leur usage varient selon le marché.** Comprendre ces différences est crucial pour les équipes déployant des modèles à l\'échelle mondiale.
- **Qwen publie des modèles à poids ouverts comme Qwen4-35B-A3B**, dont la fiche indique un contexte natif de 1 048 576 tokens et une attention hybride linéaire et clairsemée. Les tokenizers diffèrent d’une famille à l’autre : un même texte chinois, japonais ou coréen peut donner des décomptes différe
- **Mistral AI, établie en France, propose Mistral Small 4 et Mistral Large 4.** Sa documentation décrit Large 4 comme un modèle mixture-of-experts à poids ouverts, avec 1 million de tokens de contexte et plus de 160 langues. Mistral indique ne pas divulguer les jeux de données précis utilisés pour en
- **DeepSeek publie DeepSeek-V4 en poids ouverts.** Sa fiche décrit V4-Pro comme un modèle mixture-of-experts de 1 600 milliards de paramètres au total dont 49 milliards activés, V4-Flash avec 284 milliards au total et 13 milliards activés, 1 million de tokens de contexte et une attention hybride. Un 
- [Fondamentaux : Qu\'est-ce que l\'ingénierie de prompt ?](/fr/prompt-engineering/what-is-prompt-engineering) — comment appliquer les connaissances sur l\'architecture LLM à la conception systématique de prompts
- [Fondamentaux : Fenêtres de contexte expliquées — Pourquoi l\'IA oublie](/fr/prompt-engineering/context-windows-explained-why-ai-forgets) — exploration approfondie des limites des fenêtres de contexte et des stratégies de récupération
- [Fondamentaux : Tokens, coûts et limites : l\'économie du prompting IA](/fr/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — tarification des tokens, limites de débit et optimisation des coûts pour GPT-6.3 Astra, Claude et Gemini
- [Fondamentaux : Hallucinations IA expliquées — Pourquoi les LLMs inventent](/fr/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — comment la prédiction de tokens et l\'absence de récupération de faits conduisent à des erreurs de confiance
- [Limites de l’IA : ce que les LLMs ne peuvent pas faire](/fr/prompt-engineering/ai-limitations-what-llms-cant-do) — les huit contraintes structurelles communes à tous les LLMs et la parade technique pour chacune
- **Commencez par les tokens : comprenez que les LLMs ne voient pas de lettres ni de mots, mais des tokens (unités de sous-mots), généralement 1 à 2 tokens par mot en anglais.** Utilisez un tokenizer en ligne (par exemple celui d\'OpenAI) pour compter les tokens dans un texte d\'exemple. Observez comm
- **Expérimentez avec la température et le top-p pour voir comment ils modifient la sortie.** Générez du texte à T=0.0 (quasi déterministe), T=0.7 (varié mais cohérent) et T=1.5 (aléatoire). Un T plus élevé signifie plus de variation. Le top-p (nucleus sampling) filtre les tokens peu probables, réduis
- **Comprenez les fenêtres de contexte : le modèle ne « voit » qu\'une fenêtre fixe des tokens les plus récents.** La fenêtre de 1,05M tokens de GPT-6.3 Astra équivaut à environ 790 000 mots. Les informations anciennes sont « oubliées » car elles tombent hors de la fenêtre. Cela explique pourquoi les 
- Non. Les LLMs ne comprennent pas le texte au sens humain. Ils prédisent le prochain token statistiquement le plus probable sur la base des tokens précédents, selon des patterns appris pendant l\'entraînement. Il n\'y a ni compréhension, ni intention, ni conscience — seulement des distributions de pr
- Un token est la plus petite unité traitée par un LLM — environ 0,75 mot en anglais ; le ratio diffère dans les autres langues. Les mots, sous-mots, ponctuation et espaces deviennent tous des tokens. Les tokenizers tiktoken publiés par OpenAI utilisent le BPE (Byte Pair Encoding) pour diviser le text
- La température contrôle à quel point le modèle échantillonne au hasard dans sa distribution de probabilités. Température 0 sélectionne toujours le token de probabilité maximale (quasi déterministe). Température 1,0 échantillonne proportionnellement à la distribution. Au-delà de 1,5, la sortie devien
- Les modèles exploitent généralement mieux le début et la fin d’un long contexte que le milieu : c’est l’effet « lost in the middle » décrit par Liu et al. (2023). Pour les longs prompts, placez la consigne la plus critique au début et répétez les contraintes clés à la fin.
- La fenêtre de contexte englobe tout le texte que le modèle peut voir lors d\'un appel d\'inférence — system prompt, historique et message actuel. Ce n\'est pas de la mémoire persistante : lorsque la conversation se termine, le modèle ne retient rien. GPT-6.3 Astra : 1 050 000 tokens. Claude Opus 5.5
- L’effet « lost in the middle », décrit par Liu et al. (2023), est une baisse de performance quand l’information utile se trouve au milieu d’un long contexte plutôt qu’au début ou à la fin. Pour le limiter, placez les consignes critiques dans le system prompt, l’essentiel au début et répétez la contr
- Le RLHF est une technique post-entraînement où des évaluateurs humains notent les sorties, un modèle de récompense est entraîné et le LLM est fine-tuné pour maximiser la récompense. Avec le Constitutional AI, décrit par Anthropic en 2022, le modèle critique et révise ses réponses selon des principes
- Quelle est la différence architecturale entre GPT-6.3 Astra, Claude et Gemini ?
- Tous trois sont des LLMs basés sur transformer mais diffèrent par leur taille et leur post-entraînement. GPT-6.3 Astra (OpenAI) : 1 050 000 tokens. Claude Opus 5.5 (Anthropic) : 1 000 000 tokens, Anthropic indique qu’une « constitution » écrite guide son entraînement. Gemini 4 Carbon (Google DeepMin
- En anglais, 1 000 mots représentent environ 1 300–1 350 tokens. Soit ~1 token = 0,75 mot. Les autres langues, dont le chinois et le japonais, ont d’autres ratios : comptez avec le tokenizer de votre modèle. Le nombre de tokens affecte directement le coût API et la consommation de la fenêtre de conte
- La température affûte ou aplatit l'ensemble de la distribution de probabilités — température 0 = quasi déterministe, température 1,0 = standard, température 2,0 = très aléatoire. Le top-p (nucleus sampling) ne tire que parmi les tokens les plus probables, jusqu’à ce que leurs probabilités additionné
- Que signifie une fenêtre de contexte de 100 millions de tokens ?
- Qu’un modèle pourrait lire 100 millions de tokens en une seule requête. Magic, qui a annoncé en août 2024 un modèle de recherche nommé LTM-2-mini doté d’une telle fenêtre, l’évalue à environ 10 millions de lignes de code ou 750 romans. GPT-6.3 Astra, Claude Opus 5.5 et Gemini 4 Carbon offrent enviro
- Comment les tokens influencent-ils la qualité et la longueur des réponses des LLM ?
- L’entrée et la réponse partagent la fenêtre de contexte, et chaque modèle plafonne aussi la sortie : 128 000 tokens pour GPT-6.3 Astra et Claude Opus 5.5. Une limite de tokens trop basse peut couper une réponse en pleine phrase. Les entrées longues coûtent plus cher et répondent plus lentement, et l
- Les tokens sont-ils des vecteurs ?
- Pas en eux-mêmes. Un token est un fragment de texte auquel le tokenizer attribue un identifiant entier. Dans le modèle, chaque identifiant est associé à un embedding, un vecteur de nombres, et les couches du transformer travaillent sur ces vecteurs. Les tokens sont donc représentés par des vecteurs.
- [Liu et al., 2023. « Lost in the Middle: How Language Models Use Long Contexts »](https://arxiv.org/abs/2307.03172) — étude montrant que les performances dépendent de la place de l’information utile dans un long contexte
- [OpenAI. tiktoken](https://github.com/openai/tiktoken) — la bibliothèque de tokenisation BPE open source d’OpenAI
- [Magic. 100M Token Context Windows](https://magic.dev/blog/100m-token-context-windows) — annonce du développeur sur le modèle de recherche à 100M de tokens
- [Anthropic. Claude Models Overview](https://platform.claude.com/docs/en/models/overview) — limites actuelles de contexte et de sortie de Claude
- [Anthropic. Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) — paramètres d’échantillonnage refusés par les modèles Claude actuels
- [OpenAI. Guide GPT-6 Astra](https://developers.openai.com/api/docs/guides/latest-model/gpt-6-astra) — quand retirer température et top-p
- [Google. Nouveautés de Gemini 3.6](https://ai.google.dev/gemini-api/docs/whats-new-gemini-3.6) — paramètres d’échantillonnage obsolètes et ignorés
- [Mistral. Données d’entraînement](https://help.mistral.ai/en/articles/347390-does-mistral-ai-communicate-on-the-training-datasets) — ce que Mistral divulgue sur ses données d’entraînement
- [OpenAI. GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — limites de contexte et de sortie de GPT-6.3 Astra
- [Google. Gemini 4 Carbon](https://aistudio.google.com/docs/models/gemini-4-carbon) — limites de contexte et de sortie de Gemini 4 Carbon
- [Ollama. Context Length](https://docs.ollama.com/context-length) — longueurs de contexte par défaut en IA locale
- **LLMはテキストをトークンに分割し、Transformerのアテンションで関係を捉え、確率分布から次のトークンを一つずつ予測します。それだけでは事実を調べないため、自信ありげでも誤ることがあります。**
- LLMの仕組み：トークン・注意・推論をわかりやすく解説
- LLMの仕組みを解説。トークン化、アテンション、コンテキストウィンドウ、学習と推論の流れに加え、多くのクラウドモデルが温度指定を受け付けなくなった理由も整理します。
- モデル自体は呼び出し間で何も記憶しません。アプリやAPIが履歴を保存しない場合は、自分で含めてください。システムプロンプトまたは会話履歴に関連する以前のコンテキストを含めてください。
- 以下のスライドデッキは次をカバーします：テキストをトークンIDに変換するトークン化、トランスフォーマーアテンションの仕組み、「中間で失われる」効果、RLHFと事前学習の違い、推論パラメータ参照表（温度0.0～2.0、Top-p、最大トークン数）。PDFをLLMアーキテクチャリファレンスカードとしてダウンロードしてください。
- **LLM（大規模言語モデル）は、トランスフォーマーベースのニューラルネットワークで、与えられた入力シーケンスの最も可能性の高い次のトークンを予測するように訓練されています — データベース、検索エンジン、推論システムではありません。** このモデルは、トレーニング中にWebページ、書籍、コード、その他のテキストから数千億語を処理することで、トークン間の統計的な関係を学習します。
- プロンプトを入力すると、モデルはテキストを数値トークンIDのシーケンスに変換し、数十のトランスフォーマーレイヤーを通して渡し、そのボキャブラリー全体（通常100,000〜200,000トークン）上の確率分布を出力します。その分布からトークンを選択し、シーケンスに追加し、停止トークンが生成されるか出力制限に達するまで繰り返します。
- このアーキテクチャは、ユーザーを混乱させるいくつかの動作を説明します。なぜLLMは信じ得るが間違った事実「[幻覚](/ja/prompt-engineering/prompt-engineering-glossary#hallucination)」するのか（検証された真実ではなく、可能性の高いテキストを予測）、なぜ算術に失敗できるのか（トークンパターン、実際の計算ではない）、そしてなぜプロンプトを言い換えると出力が変わるのか（異なるトークンシーケンスが異なる確率分布をトリガー）。
- **LLMが予測するのは回答ではなくトークンです。** 統計的にもっともらしい文章を生成するのであって、取得した事実、論理的な推論、検証済みの情報ではありません。
- **1トークン≈0.75英語単語。** 1,000語のドキュメントは〜1,300トークンを使用します。他の言語では比率が異なります。
- **[温度](/ja/prompt-engineering/prompt-engineering-glossary#temperature)は創造性と決定性のバランスを決めます。** 温度0はほぼ決定的、温度1.0は確率に比例したサンプリング、1.5を超えると出力のランダム性が大きく高まり、誤りが起きやすくなります。多くのクラウドモデルは温度指定を受け付けなくなっています。
- **[コンテキストウィンドウ](/ja/prompt-engineering/prompt-engineering-glossary#context-window)はメモリではありません。** GPT-6.3 Astra：105万トークン。Claude Opus 5.5：100万トークン。Gemini 4 Carbon：100万トークン。モデル自体はセッション間で何も保持しません。
- **位置が重要です。** モデルは一般に、長いコンテキストの中央よりも先頭と末尾の情報をうまく使います。重要な指示は最初と最後に置いてください。
- **[RLHF](/ja/prompt-engineering/prompt-engineering-glossary#rlhf)が形作るのは能力ではなく振る舞いです。** 拒否、トーン、有用性は、ベースのアーキテクチャではなく学習後のファインチューニングから生まれます。
- [トークン化](/ja/prompt-engineering/prompt-engineering-glossary#tokenization)：テキストが数字になる方法
- **LLMがテキストを処理するには、まず整数のトークンIDの並びに変換する必要があります。これを[トークン化](/ja/prompt-engineering/prompt-engineering-glossary#tokenization)と呼びます。** OpenAIが公開しているtiktokenトークナイザーはバイトペアエンコーディング（BPE）を使い、テキストをよく現れる部分単語に分割します。他社は独自の方式を使うため、同じ文章でもトークン数は異なることがあります。
- トークン化は言語に依存しています。英語のテキストは平均1トークンあたり0.75単語です。中国語や日本語などの他の言語では比率が異なり、同じ内容でより多くのトークンが必要になることがあります。APIコストとコンテキストウィンドウの使用量に影響するため、使うモデルのトークナイザーで数えてください。下の例はOpenAIのo200k_baseエンコーディングで数えたものです。以前のcl100k_baseでは「ChatGPT」は3トークン、「你好世界」は5トークンになります。これらの比率は大まかな目安で、トークナイザーによって大きく異なります。
- 実務上の重要な影響が「Lost in the Middle」効果です。Liu et al.（2023）は、必要な情報が長いコンテキストの先頭や末尾ではなく中央にあると性能が下がることを示しました。長いプロンプトでは目安として、重要な指示はシステムプロンプトに置き、最も大切な制約はメッセージの最後で繰り返してください。
- 事前トレーニング中、モデルは大量のコーパスを処理します — MetaはLlama 3ファミリーについて約15兆トークンという数値を公表しています。OpenAI、Anthropic、Google DeepMindはクローズドなフロンティアモデルのコーパス規模を公開していないため、GPT-6.3 Astra、Claude Opus 5.5、Gemini 4 Carbonについて挙げられる数値は公表値ではなく推定値です。目標は単純です。次のトークンを予測することです。明示的な知識は保存されません；すべての情報がモデルウェイトの統計的パターンとしてエンコードされます。
- ポストトレーニングアライメント — 通常、人間のフィードバックによる強化学習（RLHF）またはその変種（RLAIF、DPO） — がモデルを有用なアシスタントに形作ります。人間の評価者は、有用性、無害性、誠実さの出力を評価します。報酬モデルはこれらの評価で訓練され、ベースLLMはその後、報酬を最大化するために微調整されます。RLHFは拒否動作、トーン、セキュリティメカニズムを決定します — ベースアーキテクチャではなく。
- **事前学習：** ウェブ規模のデータで次のトークンを教師なしで予測します。言語のパターン、世界知識、推論の近道がモデルの重みに蓄えられます。オープンウェイトモデルは約10億から1兆超のパラメータまであります。Mixture-of-Expertsモデルはトークンごとに稼働する数よりはるかに大きい総数を掲げるため、コストとハードウェアは稼働パラメータで比較してください。
- **教師ありファインチューニング（SFT）：** モデルは、純粋なテキスト予測器ではなくアシスタントとして動作するために、厳選された指示応答ペアで訓練されます。
- **RLHF / DPO：** 人の好みによって、有用で無害かつ誠実な出力へとモデルを導きます。DPO（Direct Preference Optimization）は計算負荷の小さい代替手法で、Llama 3モデルで使われました。
- **Constitutional AI（Anthropic）：** Anthropicは書面の原則（「憲法」）を使ってClaudeを訓練しています。2022年の研究では、その原則に基づくAIフィードバックにより、人間のラベルへの依存を減らしました。
- **推論中、モデルはトークンごとに出力を生成します — 語彙全体にわたって確率分布を計算し、制御するデコーディングパラメータに従ってそこから選択します。** 3つの主なパラメータは[温度](/ja/prompt-engineering/prompt-engineering-glossary#temperature)、[トップp](/ja/prompt-engineering/prompt-engineering-glossary#top-p)（核サンプリング）、最大トークンです。
- 推論には2つの段階があります。prefillではプロンプト全体をまとめて処理し、decodeでは回答を1トークンずつ生成します。KVキャッシュは計算済みのkeyとvalueのベクトルを保持し、新しいトークンのたびに計算し直さないようにします。生成は速くなりますが、使うメモリはコンテキスト長とともに増えます。ローカルAIで長いコンテキストに多くのVRAMが必要な理由の一つです。
- **クラウドの最新モデルの多くは、これらの設定を受け付けなくなっています。** Claude Opus 5.5は温度、top-p、top-kを既定値から変えるとエラーを返します。OpenAIは、推論が有効なGPT-6 Astraでは温度とtop-pを外すよう案内しています。GoogleはGemini 3.6以降が独自の値を無視すると説明しています。そのため下の表が主に当てはまるのは、Ollama、LM Studio、llama.cppで動かすローカルAIモデルと、まだパラメータを受け付けるAPIです。
- ほとんどのタスクは0.9–0.95；非常に制限された出力については0.5
- [コンテキストウィンドウ](/ja/prompt-engineering/prompt-engineering-glossary#context-window)：モデルが見ることができるもの
- **[コンテキストウィンドウ](/ja/prompt-engineering/prompt-engineering-glossary#context-window)は、単一の推論呼び出しでモデルが処理できる最大トークン数です — システムプロンプト、会話履歴、ドキュメント、現在のユーザーメッセージを組み合わせたもの。** モデル自体は呼び出し間で何も保持しません。アプリが履歴を保存して再送する場合があります。
- GPT-6.3 Astra、Gemini 4 Carbon、Llamaの単語数は1トークン約0.75英単語で見積もった値で（Claudeの値はAnthropicによる）、ページ数は目安です。上の数値はモデルの上限です。ローカルAIではより小さく読み込まれることが多く、Ollamaの既定値はVRAMが24 GiB未満で4k、24〜48 GiBで32k、48 GiB以上で256kトークンです。長い文書を送る前に設定を引き上げてください。
- Gemini 4 Carbon（Google DeepMind）
- **重要な指示を最初に置いてください。** システムプロンプトはユーザーのメッセージより前に処理されます。長いプロンプトの中央に埋もれた指示は、「Lost in the Middle」効果で見落とされやすくなります。制約や役割の定義はシステムプロンプトに書きましょう。
- **温度はオンオフスイッチではありません。** モデルが指定を受け付ける場合、コード生成と事実関連タスクには0。コンテンツ生成については0.5〜0.7。1.0を超えると出力の多様性が増し、誤りも起きやすくなります。
- **トークン数はコストと遅延に線形に影響します。** APIの価格設定はトークンごとに行われます（入力と出力）。100人がそれぞれ1日1回リクエストする場合、10,000トークンのシステムプロンプトは、入力だけで100万トークン/日かかります — 指示を容赦なく圧縮します。
- **モデルは彼らが間違っていることを「知らない」。** 幻覚はトークン予測の構造的特性です — モデルは検証された内容ではなく、統計的にもっともらしい内容を出力します。重要なアプリケーションでは、常に事実的な主張を検証します。
- **コンテキストウィンドウ≠注意品質。** 1,000,000トークンのコンテキストウィンドウは、モデルが同じように1,000,000トークンすべてに注意を払っていることを意味しません。非常に長いドキュメントでは、すべてを送るのではなく、分割して関連部分だけを取得する方法（RAG）を検討してください。
- モデル自体は呼び出し間で何も記憶しません。アプリやAPIが履歴を保存しない場合は、自分で含めてください
- 分析タスクには低い温度（0.0–0.3）、創造的なバリエーションには高い温度を使用してください
- PromptQuorumのマルチモデル実行を使うと、1つのプロンプトを複数のモデルに同時に送り、出力を並べて比較できます。温度が効くのは、この設定をまだ受け付けるモデルだけです。
- **LLMのモデル系列は学習データやトークン化の方法が異なり、利用に適用されるルールも市場ごとに異なります。** グローバルモデルを展開するチームにとって、これらの違いを理解することは重要です。
- **QwenはQwen4-35B-A3Bなどのオープンウェイトモデルを公開しています。** モデルカードには1,048,576トークンのネイティブコンテキストと、線形アテンションとスパースアテンションのハイブリッド構成が記載されています。トークナイザーはモデルファミリーごとに異なるため、同じ中国語、日本語、韓国語の文章でもトークン数は変わります。実際に使うモデルのトークナイザーで数えてください。
- **フランスに拠点を置くMistral AIは、Mistral Small 4とMistral Large 4を提供しています。** 公式ドキュメントはLarge 4を、100万トークンのコンテキストと160以上の言語に対応するオープンウェイトのMixture-of-Expertsモデルと説明しています。Mistralはモデルの学習に使った具体的なデータセットを開示しないと述べているため、GDPRやEU AI法への適合は所在地から推測せず、自社の運用ごとに確認してください。
- **DeepSeekはDeepSeek-V4をオープンウェイトで公開しています。** モデルカードによると、V4-Proは総パラメータ1.6兆、稼働490億のMixture-of-Expertsモデル、V4-Flashは総数2,840億、稼働130億で、100万トークンのコンテキストとハイブリッドアテンションを備えます。より新しいV4.1-Flashも公開されています。
- [基礎：プロンプトエンジニアリングとは？](/ja/prompt-engineering/what-is-prompt-engineering) — LLMアーキテクチャの知識を体系的なプロンプト設計に適用する方法
- [基礎：コンテキストウィンドウの説明 — AIが忘れる理由](/ja/prompt-engineering/context-windows-explained-why-ai-forgets) — コンテキストウィンドウの制限と検索戦略への詳しい解説
- [基礎：トークン、コスト＆制限：AIプロンプティングの経済学](/ja/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — トークン価格設定、レート制限、およびGPT-6.3 Astra、Claude、Gemini全体のコスト最適化
- [基礎：AI幻覚が説明 — LLMなぜ物を作る](/ja/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — トークン予測と不足した事実検索がどのように信頼エラーに導くか
- [AIの限界：LLMにできないこと](/ja/prompt-engineering/ai-limitations-what-llms-cant-do) — すべてのLLMに共通する8つの構造的な制約と、それぞれの技術的な回避策
- **トークンから始める：LLMは文字や単語ではなく、トークン（サブワード単位）を見ていることを理解してください。英語では通常1単語あたり1〜2トークンです。** オンラインのトークナイザー（OpenAIのものなど）を使ってサンプルテキストのトークン数を数えてください。「ChatGPT」が「Chat」＋「GPT」になる様子と、それが料金やコンテキストウィンドウにどう影響するかを確認してください。
- **温度とtop-pを実験して、出力がどう変化するかを確認する。** T=0.0（ほぼ決定的）、T=0.7（多様だが一貫性あり）、T=1.5（ランダム）でテキストを生成してください。Tが高いほど変動が大きくなります。top-p（核サンプリング）は起こりにくいトークンを除外し、無意味な出力を減らします。多くのクラウドモデルはこれらの設定を拒否するか無視するため、ローカルAIモデルで試してください。
- **コンテキストウィンドウを理解する：モデルは最近のトークンの固定されたウィンドウしか「見て」いません。** GPT-6.3 Astraの105万トークンウィンドウは約790,000語に相当します。古い情報はウィンドウの外に出るため「忘れられ」ます。これにより、LLMが長い会話の中で以前の情報と矛盾することがある理由が説明できます。
- いいえ。LLMは人間の意味でテキストを理解しません。彼らは、トレーニング中に学習したパターンに基づいて、以前のトークンに基づいて統計的に最も可能性の高い次のトークンを予測します。理解、意図、意識はありません — ボキャブラリーが約100,000〜200,000トークンである加重確率分布のみ。
- トークンはLLMが処理する最小単位です — 英語では約0.75単語です。他の言語では比率が異なります。単語、部分単語、句読点、スペースはすべてトークンです。OpenAIが公開しているtiktokenトークナイザーは、BPE（バイトペアエンコーディング）でテキストをトークンに分割します。1,000語のドキュメントは英語で約1,300トークンを生成します。
- 温度は、モデルが確率分布からサンプリングするときのランダムさを制御します。温度0は最高確率トークンを常に選択します（ほぼ決定的）。温度1.0は分布に比例してサンプル。1.5を超えると出力のランダム性が大きく高まり、誤りが起きやすくなります。0.1〜0.7は出発点としてよく使われる範囲です。Claude Opus 5.5は独自の温度指定を受け付けません。OpenAIは、推論を有効にしたGPT-6 Astraでは指定を外すよう案内しています。ローカルAIの実行環境では指定できます。
- モデルは一般に、長いコンテキストの中央よりも先頭と末尾の情報をうまく使います。Liu et al.（2023）が示した「Lost in the Middle」効果です。長いプロンプトでは最も重要な指示を最初に置き、主な制約を最後に繰り返してください。
- 人間のフィードバックによる強化学習（RLHF）は、人間の評価者がモデル出力を評価し、報酬モデルがこれらの評価で訓練されるポストトレーニングステップです。ベースLLMはその後、報酬を最大化するために微調整されます。RLHFは拒否の挙動、トーン、有用性、安全性を形作ります。そのため、ベンチマーク結果が似ていても、ラボが異なるモデルは同じプロンプトに違う反応をします。
- コンテキストウィンドウは、推論呼び出し中にモデルが見ることができるすべてのテキストをカバーしています — システムプロンプト、履歴、現在のメッセージ。永続的なメモリではありません。会話が終わると、モデルは何も保持しません。GPT-6.3 Astra：1,050,000トークン。Claude Opus 5.5：1,000,000トークン。Gemini 4 Carbon：1,048,576トークン。
- 「Lost in the Middle」効果はLiu et al.（2023）が報告した現象で、必要な情報が長いコンテキストの先頭や末尾ではなく中央にあると性能が下がります。対策は、重要な指示をシステムプロンプトに置き、大切な内容を前半に配置し、主な制約を最後に繰り返すことです。文書量が非常に多い場合は、すべて送るより検索拡張生成（RAG）の方が適していることが多いです。
- RLHFは、人間の評価者がモデル出力を評価し、報酬モデルを訓練して、その報酬を最大化するようにLLMを微調整する事後学習の手法です。2022年にAnthropicが発表したConstitutional AIでは、モデルが書面の原則に照らして自分の回答を批評・修正し、その後AIによる選好判断から学習します。有害性に関する人間のラベルは大幅に少なくて済みます。
- GPT-6.3 Astra、Claude、Geminiはアーキテクチャの面でどう違いますか？
- 3つはすべてトランスフォーマーベースのLLMですが、スケールとポストトレーニングが異なります。GPT-6.3 Astra（OpenAI）：1,050,000トークン。Claude Opus 5.5（Anthropic）：1,000,000トークン、Anthropicは書面の「憲法」が訓練を方向づけるとしています。Gemini 4 Carbon（Google DeepMind）：1,048,576トークン。最上位クラスではコンテキストウィンドウが同程度になったため、重要な違いはポストトレーニング、コスト、遅延、タスクへの適合性です。
- 1,000語のテキストにはいくつのトークンがありますか？
- 英語では、1,000語は約1,300–1,350トークンに相当します。約1トークン= 0.75単語。中国語や日本語などの他の言語では比率が異なるため、使うモデルのトークナイザーで数えてください。トークン数はAPIコストとコンテキストウィンドウ消費に直接影響します。ただし、トークナイザーはベンダーごとに異なります。Anthropicは、現行のトークナイザーでは100万トークンが約555,000語に相当すると説明しており、これは1,000語あたり約1,800トークンです。
- 温度は全体の確率分布を鋭くまたは平坦化します — 温度0 =ほぼ決定的、温度1.0 =標準、温度2.0 =非常にランダム。トップp（核サンプリング）は、累積確率がpに達する最小の トークン集合にサンプリングを制限します。ほとんどのタスクでは温度ではなくトップpを調整することをお勧めします（0.8–0.95）；温度は創造性を制御するのに最適です。Claude Opus 5.5は独自の温度指定を受け付けません。OpenAIは、推論を有効にしたGPT-6 Astraでは指定を外すよう案内しています。ローカルAIの実行環境では指定できます。
- 1億トークンのコンテキストウィンドウとはどういう意味ですか？
- 1回のリクエストで1億トークンを読み込めるという意味です。2024年8月にこの規模の研究モデルLTM-2-miniを発表したMagicは、約1,000万行のコード、または小説約750冊分としています。GPT-6.3 Astra、Claude Opus 5.5、Gemini 4 Carbonは約100万トークンで、およそ100分の1です。ウィンドウの大きさは入る量を示すもので、すべての部分を確実に活用できることは示しません。
- 入力と回答はコンテキストウィンドウを共有し、出力長にもモデルごとの上限があります。GPT-6.3 AstraとClaude Opus 5.5は128,000トークンです。最大トークン数を低く設定すると、回答が文の途中で切れることがあります。入力が長いほど費用がかかり応答も遅くなり、ウィンドウが埋まるにつれて精度が下がることもあるため、すべてではなく必要な内容を送ってください。
- そのままではベクトルではありません。トークンはテキストの断片で、トークナイザーが整数IDを割り当てます。モデル内部では各IDに対応する埋め込み（数値のベクトル）が参照され、Transformer層はそのベクトルを処理します。つまりトークンはベクトルで表現されます。
- [Liu et al.、2023。「Lost in the Middle：言語モデルが長いコンテキストをどのように使用するか」](https://arxiv.org/abs/2307.03172) — 長いコンテキスト内で必要な情報がどこにあるかによって性能が変わることを示した研究
- [OpenAI. tiktoken](https://github.com/openai/tiktoken) — OpenAIのオープンソースBPEトークナイザーライブラリ
- [Magic. 100M Token Context Windows](https://magic.dev/blog/100m-token-context-windows) — 1億トークンの研究モデルに関する開発元の発表
- [Anthropic. Claude Models Overview](https://platform.claude.com/docs/en/models/overview) — Claudeの現行のコンテキストと出力の上限
- [Anthropic. Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) — 現行のClaudeモデルが受け付けないサンプリングパラメータ
- [OpenAI. GPT-6 Astraガイド](https://developers.openai.com/api/docs/guides/latest-model/gpt-6-astra) — 温度とtop-pを外す条件
- [Google. Gemini 3.6の新機能](https://ai.google.dev/gemini-api/docs/whats-new-gemini-3.6) — 非推奨となり無視されるサンプリングパラメータ
- [Mistral. 学習データセット](https://help.mistral.ai/en/articles/347390-does-mistral-ai-communicate-on-the-training-datasets) — Mistralが学習データについて開示している内容
- [OpenAI. GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — GPT-6.3 Astraのコンテキストと出力の上限
- [Google. Gemini 4 Carbon](https://aistudio.google.com/docs/models/gemini-4-carbon) — Gemini 4 Carbonのコンテキストと出力の上限
- [Ollama. Context Length](https://docs.ollama.com/context-length) — ローカルAIの既定コンテキスト長
- **LLM先把文本切分成令牌，用Transformer注意力机制建立令牌之间的联系，再根据概率分布逐个预测下一个令牌。它本身并不查证事实，因此可能语气肯定却仍然出错。**
- LLM工作原理详解：令牌、注意力、上下文与推理机制
- 全面解析大语言模型如何工作：令牌化、注意力机制、上下文窗口、训练与推理，并说明为什么许多云端模型已不再接受温度设置，以及本地AI运行时的默认上下文长度和常见误区。
- 模型本身不会在调用之间保留记忆；如果应用或API不保存历史记录，需要自行附上。在系统提示或对话历史中包含相关的先前上下文。
- 以下幻灯片涵盖：标记化如何将文本转换为标记ID、转换器注意力如何运作、"中间遗失"效果、RLHF与预训练的区别、推理参数参考表（温度0.0-2.0、Top-p、最大标记数）。下载PDF作为LLM架构参考卡。
- 当您输入提示时，模型将您的文本转换为数字令牌ID序列，通过数十个Transformer层传递，并输出整个词汇表（通常100,000至200,000个令牌）的概率分布。它从该分布中选择一个令牌，将其附加到序列中，然后重复此过程，直到生成停止令牌或达到输出限制。
- 这种架构解释了令用户困惑的几种行为：为什么LLM会"[幻觉](/zh/prompt-engineering/prompt-engineering-glossary#hallucination)"（预测可能的文本而非经过验证的事实）、为什么算术可能失败（令牌模式，而非实际计算），以及为什么重新表述提示会改变输出（不同的令牌序列触发不同的概率分布）。
- **1个令牌≈0.75个英语单词。** 1,000词的文档使用约1,300个令牌。其他语言的比例有所不同。
- **[温度](/zh/prompt-engineering/prompt-engineering-glossary#temperature)决定创意与确定性的取舍。** 温度0接近确定性，温度1.0按概率比例采样，超过1.5后输出随机性明显增大，更容易出错。许多云端模型已不再接受该设置。
- **[上下文窗口](/zh/prompt-engineering/prompt-engineering-glossary#context-window)不是记忆。** GPT-6.3 Astra：105万令牌。Claude Opus 5.5：100万令牌。Gemini 4 Carbon：100万令牌。模型本身在会话之间不保留任何内容。
- **位置很重要。** 模型通常更善于利用长上下文开头和结尾的信息，而不是中间部分。请把关键指令放在开头和结尾。
- **[RLHF](/zh/prompt-engineering/prompt-engineering-glossary#rlhf)塑造行为，而非能力。** 拒绝、语气和有用性来自训练后微调——而非基础架构。
- [令牌化](/zh/prompt-engineering/prompt-engineering-glossary#tokenization)：文本如何变为数字
- **LLM处理文本之前，必须先把它转换为整数令牌ID序列，这一过程称为[令牌化](/zh/prompt-engineering/prompt-engineering-glossary#tokenization)。** OpenAI公开的tiktoken分词器使用字节对编码（BPE），把文本切分为常见的子词单元。其他厂商采用各自的方案，因此同一段文本的令牌数可能不同。
- 令牌化取决于语言。英文文本平均每0.75个单词对应1个令牌。中文、日文等其他语言的比例不同，同样的内容可能需要更多令牌，从而影响API成本和上下文窗口使用，因此请用所用模型的分词器计数。下表示例使用OpenAI的o200k_base编码计数。较早的cl100k_base编码会把\"ChatGPT\"切成3个令牌，把\"你好世界\"切成5个。这些比例只是粗略的经验值，不同分词器差别很大。
- 一个重要的实际影响是\"Lost in the Middle\"效应。Liu et al.（2023）发现，当相关信息位于长上下文中间而不是开头或结尾时，模型表现会下降。处理长提示的经验做法是：把关键指令放在系统提示中，并在消息末尾重复最重要的约束。
- 在预训练期间，模型处理大量语料库——Meta 公布 Llama 3 系列的预训练语料约为 15 万亿个令牌。OpenAI、Anthropic 和 Google DeepMind 均未公开其闭源前沿模型的语料规模，因此关于 GPT-6.3 Astra、Claude Opus 5.5 或 Gemini 4 Carbon 的任何数字都是估计值，而非公布数据。目标很简单：预测下一个令牌。不存储显式知识；所有信息都作为统计模式编码在模型权重中。
- **预训练：** 在网络规模数据上进行无监督的下一个令牌预测，把语言模式、世界知识和推理捷径编码进模型权重。开放权重模型的参数量约从10亿到超过1万亿；混合专家（MoE）模型标称的总参数远高于每个令牌实际激活的数量，估算成本和硬件时应比较激活参数。
- **RLHF / DPO：** 人类偏好引导模型给出有用、无害且诚实的输出。DPO（直接偏好优化）是计算开销更低的替代方法，Llama 3系列使用了它。
- **Constitutional AI（Anthropic）：** Anthropic用一套书面原则（"宪法"）训练Claude。其2022年的研究用依据这些原则的AI反馈，减少了对人类标注的依赖。
- **在推理过程中，模型逐令牌生成输出——计算整个词汇表的概率分布，并根据您控制的解码参数从中选择。** 三个主要参数是[温度](/zh/prompt-engineering/prompt-engineering-glossary#temperature)、[Top-p](/zh/prompt-engineering/prompt-engineering-glossary#top-p)（核采样）和最大令牌数。
- 推理分为两个阶段。预填充（prefill）阶段一次处理整个提示；解码（decode）阶段逐个令牌生成回答。KV缓存保存已经算出的key和value向量，避免每生成一个新令牌就重算。它能加快生成，但占用的内存随上下文长度增长，这也是本地AI处理长上下文需要更多显存的原因之一。
- **许多云端前沿模型已不再接受这些设置。** Claude Opus 5.5在温度、top-p或top-k不是默认值时会返回错误。OpenAI要求在启用推理的GPT-6 Astra中去掉温度和top-p。Google表示Gemini 3.6及更新模型会忽略自定义值。因此下表主要适用于在Ollama、LM Studio或llama.cpp中运行的本地AI模型，以及仍接受这些参数的API。
- [上下文窗口](/zh/prompt-engineering/prompt-engineering-glossary#context-window)：模型能看到什么
- **[上下文窗口](/zh/prompt-engineering/prompt-engineering-glossary#context-window)是模型在单次推理调用中能处理的最大令牌数——包括系统提示、对话历史、文档和当前用户消息的组合。** 模型本身在调用之间不保留任何内容；应用可能保存历史记录并再次发送。
- GPT-6.3 Astra、Gemini 4 Carbon 和 Llama 的词数按每个令牌约0.75个英语单词估算（Claude 的数字来自 Anthropic），页数仅为粗略参考。以上数值是模型上限。本地AI实际加载的往往更小：Ollama默认在显存低于24 GiB时使用4k令牌，24至48 GiB时为32k，48 GiB及以上为256k。发送长文档前请调高该设置。
- Gemini 4 Carbon（Google DeepMind）
- **把关键指令放在最前面。** 系统提示在任何用户消息之前处理。由于\"Lost in the Middle\"效应，埋在长提示中间的指令更容易被忽略。请把约束和角色定义写进系统提示。
- **温度不是开关。** 在模型支持该设置时，代码生成和事实性任务用0。内容生成为0.5–0.7。超过1.0后输出更多样，也更容易出错。
- **令牌数量对成本和延迟有线性影响。** API定价按令牌计算（输入和输出）。10,000令牌的系统提示，如果100名用户每人每天发送一次请求，仅输入部分每天就要消耗100万令牌——请尽量精简指令。
- **上下文窗口≠注意力质量。** 1,000,000令牌的上下文窗口并不意味着模型对所有1,000,000个令牌给予同等的注意力。对于很长的文档，可考虑分块并只检索相关部分（RAG），而不是全部发送。
- 模型本身不会在调用之间保留记忆；如果应用或API不保存历史记录，需要自行附上
- 借助PromptQuorum的多模型分发，您可以把同一个提示同时发给多个模型并并排比较输出。温度只对仍接受该设置的模型起作用。
- **不同LLM系列在训练数据和令牌化方式上有所不同，各市场对其使用的规定也不相同。** 对于全球部署模型的团队来说，理解这些差异至关重要。
- **Qwen发布了Qwen4-35B-A3B等开放权重模型。** 其模型卡列出原生1,048,576令牌的上下文，以及线性与稀疏注意力结合的混合设计。不同模型家族的分词器不同，同一段中文、日文或韩文的令牌数可能不一样，请用实际使用的模型的分词器计数。
- **总部位于法国的Mistral AI提供Mistral Small 4和Mistral Large 4。** 其文档将Large 4描述为开放权重的混合专家模型，支持100万令牌上下文和160多种语言。Mistral表示不披露其模型训练所用的具体数据集，因此请针对自己的部署核查是否符合GDPR和欧盟《人工智能法案》，不要仅凭厂商所在地推断。
- **DeepSeek以开放权重发布DeepSeek-V4。** 模型卡称V4-Pro是混合专家模型，总参数1.6万亿、激活490亿；V4-Flash总参数2840亿、激活130亿；支持100万令牌上下文和混合注意力。更新的V4.1-Flash也已发布。
- [基础：什么是提示工程？](/zh/prompt-engineering/what-is-prompt-engineering) — 如何将LLM架构知识应用于系统性提示设计
- [基础：上下文窗口解析——AI为何遗忘](/zh/prompt-engineering/context-windows-explained-why-ai-forgets) — 深入探讨上下文窗口限制和检索策略
- [基础：令牌、成本与限制：AI提示的经济学](/zh/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — 令牌定价、速率限制以及GPT-6.3 Astra、Claude和Gemini的成本优化
- [基础：AI幻觉解析——LLM为何编造内容](/zh/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — 令牌预测和缺乏事实检索如何导致置信度错误
- [AI的局限：LLM做不到什么](/zh/prompt-engineering/ai-limitations-what-llms-cant-do) — 所有LLM共有的八项结构性限制及各自的工程应对方法
- **从令牌开始：理解LLM看到的不是字母或单词，而是令牌（子词单元），英语中通常每个单词对应1-2个令牌。** 使用在线令牌化工具（如OpenAI提供的工具）计算示例文本中的令牌数。观察"ChatGPT"如何变为"Chat" + "GPT"，以及这如何影响定价和上下文窗口。
- **尝试调整温度和top-p，观察输出的变化。** 在T=0.0（接近确定性）、T=0.7（多样但连贯）和T=1.5（随机）下生成文本。观察到T越高变化越大。理解top-p（核采样）会过滤掉不太可能的令牌，减少无意义输出。请用本地AI模型做这项实验，因为许多云端模型会拒绝或忽略这些设置。
- **理解上下文窗口：模型只能"看到"最近令牌的固定窗口。** GPT-6.3 Astra的105万令牌窗口约等于790,000个单词。较旧的信息因落在窗口之外而被"遗忘"。这解释了为什么LLM有时会在长对话中与之前的信息相矛盾。
- 不。LLM不以人类的方式理解文本。它们根据训练期间学习的模式，基于先前的令牌预测统计上最可能的下一个令牌。没有理解、意图或意识——只有在约100,000至200,000个令牌的词汇表上的加权概率分布。
- 令牌是LLM处理的最小单位——英语约0.75个单词，其他语言的比例有所不同。单词、子词、标点符号和空格都是令牌。OpenAI公开的tiktoken分词器使用字节对编码（BPE）将文本分割为令牌。1,000词的文档在英语中产生约1,300个令牌。
- 温度控制模型从其概率分布中采样的随机程度。温度0始终选择概率最高的令牌（接近确定性）。温度1.0按比例从分布中采样。超过1.5后输出随机性明显增大，更容易出错。0.1–0.7是常见的起始范围。Claude Opus 5.5不再接受自定义温度；OpenAI要求在GPT-6 Astra开启推理时移除该参数；本地AI运行时仍可设置。
- 模型通常更善于利用长上下文开头和结尾的信息，这就是Liu et al.（2023）描述的\"Lost in the Middle\"效应。处理长提示时，把最关键的指令放在开头，并在结尾重复主要约束。
- 上下文窗口涵盖模型在推理调用期间能看到的所有文本——系统提示、历史记录和当前消息。它不是持久记忆：对话结束时，模型不保留任何内容。GPT-6.3 Astra：1,050,000令牌。Claude Opus 5.5：1,000,000令牌。Gemini 4 Carbon：1,048,576令牌。
- \"Lost in the Middle\"效应由Liu et al.（2023）描述：当相关信息位于长上下文中间而非开头或结尾时，模型表现下降。缓解方法是把关键指令放进系统提示，把最重要的内容放在前部，并在结尾重复核心约束。文档量非常大时，检索增强生成（RAG）通常比全部发送更合适。
- RLHF是一种训练后技术，人类评估者对模型输出进行评分，训练奖励模型，然后对LLM进行微调以最大化该奖励。Anthropic于2022年提出的Constitutional AI让模型依据书面原则批评并修改自己的回答，再从AI给出的偏好判断中学习，因此在无害性方面需要的人类标注少得多。
- GPT-6.3 Astra、Claude和Gemini在架构上有何不同？
- 三者都是基于Transformer的LLM，但在规模和训练后处理上有所不同。GPT-6.3 Astra（OpenAI）：1,050,000令牌。Claude Opus 5.5（Anthropic）：1,000,000令牌，Anthropic表示其训练受书面"宪法"指导。Gemini 4 Carbon（Google DeepMind）：1,048,576令牌。顶级模型的上下文窗口如今已大致相当，因此真正有意义的差异在于训练后处理、成本、延迟以及对不同任务的适用性。
- 英语中，1,000词约对应1,300–1,350个令牌。约1个令牌=0.75个单词。中文、日文等其他语言的比例不同，请用所用模型的分词器计数。令牌数量直接影响API成本和上下文窗口消耗。分词器因厂商而异：Anthropic 表示，其当前分词器下 100 万令牌约相当于 555,000 个词，即每 1,000 词约 1,800 个令牌。
- 温度锐化或平坦化整个概率分布——温度0=接近确定性，温度1.0=标准，温度2.0=非常随机。Top-p（核采样）将采样限制在累积概率达到p的最小令牌集合上。对于大多数任务，建议调整Top-p（0.8–0.95）而非温度；温度最适合控制创意程度。Claude Opus 5.5不再接受自定义温度；OpenAI要求在GPT-6 Astra开启推理时移除该参数；本地AI运行时仍可设置。
- 意思是模型在一次请求中可以读入1亿个令牌。Magic于2024年8月发布了具备这一窗口的研究模型LTM-2-mini，并称其约相当于1000万行代码或750本小说。GPT-6.3 Astra、Claude Opus 5.5和Gemini 4 Carbon提供约100万令牌，大约是它的百分之一。窗口大小说明能放下多少内容，并不代表模型能可靠地利用每一部分。
- 输入和回答共用上下文窗口，每个模型还限制输出长度：GPT-6.3 Astra和Claude Opus 5.5为128,000令牌。最大令牌数设得太低，回答可能在句子中途被截断。输入越长，费用越高、响应越慢，而且随着窗口被填满准确度可能下降，所以应发送相关内容而不是全部内容。
- 令牌本身不是向量。令牌是一段文本，分词器为它分配一个整数ID。在模型内部，每个ID会对应一个嵌入向量，Transformer各层处理的就是这些向量。也就是说，令牌是用向量来表示的。
- [Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/abs/2307.03172) — 该研究表明模型表现取决于相关信息在长上下文中的位置
- [OpenAI. tiktoken](https://github.com/openai/tiktoken) — OpenAI开源的BPE分词库
- [Magic. 100M Token Context Windows](https://magic.dev/blog/100m-token-context-windows) — 开发方关于1亿令牌研究模型的公告
- [Anthropic. Claude Models Overview](https://platform.claude.com/docs/en/models/overview) — Claude当前的上下文与输出上限
- [Anthropic. Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) — 当前Claude模型拒绝的采样参数
- [OpenAI. GPT-6 Astra指南](https://developers.openai.com/api/docs/guides/latest-model/gpt-6-astra) — 何时移除温度和top-p
- [Google. Gemini 3.6新功能](https://ai.google.dev/gemini-api/docs/whats-new-gemini-3.6) — 已弃用并被忽略的采样参数
- [Mistral. 训练数据集](https://help.mistral.ai/en/articles/347390-does-mistral-ai-communicate-on-the-training-datasets) — Mistral对训练数据的披露情况
- [OpenAI. GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — GPT-6.3 Astra的上下文与输出上限
- [Google. Gemini 4 Carbon](https://aistudio.google.com/docs/models/gemini-4-carbon) — Gemini 4 Carbon的上下文与输出上限
- [Ollama. Context Length](https://docs.ollama.com/context-length) — 本地AI的默认上下文长度
- **Um LLM divide o seu texto em tokens, relaciona-os por meio da atenção do transformer e prevê o próximo token a partir de uma distribuição de probabilidade, um passo de cada vez. Por si só, ele não consulta fatos, por isso pode soar confiante e ainda assim errar.**
- Como os LLMs Funcionam: Tokens, Atenção e Inferência
- Como funcionam os LLMs: tokens, atenção, janela de contexto, treinamento e inferência, e por que muitos modelos em nuvem já não aceitam temperatura.
- O modelo em si não retém nada entre chamadas; se o app ou a API não guardarem o histórico, inclua-o você. Inclua o contexto anterior relevante no system prompt ou no histórico de conversa.
- O deck de slides cobre: como a tokenização converte texto em IDs de token, como funciona o transformer attention, o efeito "lost in the middle", diferenças entre RLHF e pré-treinamento, e tabela de referência de parâmetros de inferência (temperatura 0,0–2,0, top-p, max tokens). Faça o download do PD
- Quando você digita um prompt, o modelo converte seu texto em uma sequência de IDs de token numéricos, passa-os por dezenas de camadas de transformer e produz uma distribuição de probabilidade sobre todo o seu vocabulário (normalmente 100.000–200.000 tokens). Ele seleciona um token dessa distribuição
- Essa arquitetura explica vários comportamentos que confundem os usuários: por que os LLMs "[alucinam](/pt/prompt-engineering/prompt-engineering-glossary#hallucination)" fatos plausíveis, mas falsos (preveem texto provável, não verdade verificada), por que podem falhar em aritmética (padrões de token
- **1 token ≈ 0,75 palavras em inglês.** Um documento de 1.000 palavras usa ~1.300 tokens. Em outros idiomas a proporção é diferente.
- **A [temperatura](/pt/prompt-engineering/prompt-engineering-glossary#temperature) regula criatividade ou determinismo.** Temperatura 0 = quase determinístico. Temperatura 1,0 = amostragem proporcional. Acima de 1,5 a saída fica muito mais aleatória e os erros mais prováveis. Muitos modelos em nuvem 
- **Os [context windows](/pt/prompt-engineering/prompt-engineering-glossary#context-window) não são memória.** GPT-6.3 Astra: 1,05M tokens. Claude Opus 5.5: 1M tokens. Gemini 4 Carbon: 1M tokens. O modelo em si não retém nada entre sessões.
- **A posição importa.** Os modelos costumam aproveitar melhor as informações do início e do fim de um contexto longo do que as do meio. Coloque as instruções críticas no início e no fim.
- **O [RLHF](/pt/prompt-engineering/prompt-engineering-glossary#rlhf) molda o comportamento, não a capacidade.** Recusas, tom e utilidade vêm do fine-tuning pós-treinamento — não da arquitetura base.
- [Tokenização](/pt/prompt-engineering/prompt-engineering-glossary#tokenization): Como o Texto Vira Números
- **Antes de processar qualquer texto, um LLM precisa convertê-lo em uma sequência de IDs de token inteiros, processo chamado [tokenização](/pt/prompt-engineering/prompt-engineering-glossary#tokenization).** Os tokenizadores tiktoken publicados pela OpenAI usam Byte Pair Encoding (BPE), que divide o t
- A tokenização depende do idioma. O texto em inglês tem em média aproximadamente 1 token por 0,75 palavras. Outros idiomas, como chinês e japonês, seguem proporções diferentes e o mesmo conteúdo pode exigir mais tokens, o que afeta o custo da API e o uso do context window, por isso conte com o tokeni
- Uma consequência prática importante é o efeito \"lost in the middle\". Liu et al. (2023) observaram que o desempenho cai quando a informação relevante está no meio de um contexto longo, e não no início ou no fim. Como regra prática em prompts longos, coloque as instruções críticas no system prompt e
- Durante o pré-treinamento, o modelo processa um corpus massivo — a Meta publicou um número de aproximadamente 15 trilhões de tokens para a família Llama 3. OpenAI, Anthropic e Google DeepMind não divulgam o tamanho do corpus dos seus modelos frontier fechados, então qualquer número citado para GPT-6
- **Pré-treinamento:** previsão não supervisionada do próximo token em dados na escala da web. Codifica padrões de linguagem, conhecimento de mundo e atalhos de raciocínio nos pesos. Modelos de pesos abertos vão de cerca de 1 bilhão a mais de 1 trilhão de parâmetros; modelos mixture-of-experts anuncia
- **RLHF / DPO:** as preferências humanas orientam o modelo para respostas úteis, inofensivas e honestas. O DPO (Direct Preference Optimization), que exige menos computação, foi usado nos modelos Llama 3.
- **Constitutional AI (Anthropic):** A Anthropic treina o Claude com um conjunto de princípios escritos (uma "constituição"). Na pesquisa de 2022, o feedback de IA guiado por esses princípios reduziu a dependência de rótulos humanos.
- **Durante a inferência, o modelo gera a saída token a token — calculando uma distribuição de probabilidade sobre todo o vocabulário e fazendo amostragem dela de acordo com os parâmetros de decodificação que você controla.** Os três parâmetros mais importantes são [temperatura](/pt/prompt-engineering
- A inferência tem duas fases. No prefill, o modelo processa todo o seu prompt de uma vez; na decodificação, gera a resposta token a token. Um cache KV guarda os vetores key e value já calculados para não recalculá-los a cada novo token. Ele acelera a geração, mas ocupa memória que cresce com o tamanh
- **Muitos modelos de ponta em nuvem já não aceitam esses ajustes.** O Claude Opus 5.5 retorna erro se temperature, top-p ou top-k forem alterados. A OpenAI orienta remover temperature e top-p no GPT-6 Astra com raciocínio ativo. Segundo o Google, o Gemini 3.6 e posteriores ignoram valores personaliza
- [Context Windows](/pt/prompt-engineering/prompt-engineering-glossary#context-window): O Que o Modelo Pode Ver
- **O [context window](/pt/prompt-engineering/prompt-engineering-glossary#context-window) é o número máximo de tokens que o modelo pode processar em uma única chamada de inferência — combinando o system prompt, o histórico de conversa, documentos e a mensagem atual do usuário.** O modelo em si não ret
- As contagens de palavras de GPT-6.3 Astra, Gemini 4 Carbon e Llama são estimativas com cerca de 0,75 palavra em inglês por token (o número do Claude é da Anthropic) e as páginas são aproximadas. Os valores acima são máximos do modelo. A IA local costuma carregar menos: o Ollama usa por padrão 4k tok
- Gemini 4 Carbon (Google DeepMind)
- **Coloque as instruções críticas primeiro.** O system prompt é processado antes de qualquer mensagem do usuário. Instruções enterradas no meio de prompts longos são ignoradas com mais facilidade por causa do efeito \"lost in the middle\". Coloque restrições e definição de papel no system prompt.
- **A temperatura é um controle gradual, não um interruptor binário.** Se o modelo aceitar, use temperatura 0 para geração de código e tarefas factuais. Use 0,5–0,7 para geração de conteúdo. Acima de 1,0 a saída fica mais variada e os erros mais prováveis.
- **O número de tokens afeta custo e latência de forma linear.** O preço da API é por token (entrada e saída). Um system prompt de 10.000 tokens com 100 usuários que enviam uma requisição por dia custa 1.000.000 tokens/dia só em entrada — comprima as instruções sem piedade.
- **Context window ≠ qualidade de atenção.** Um context window de 1.000.000 tokens não significa que o modelo presta atenção igualmente a todos os 1.000.000 tokens. Em documentos muito longos, considere dividi-los e recuperar apenas os trechos relevantes (RAG) em vez de enviar tudo.
- O modelo em si não retém nada entre chamadas; se o app ou a API não guardarem o histórico, inclua-o você
- Com o envio para vários modelos do PromptQuorum, você executa um prompt em vários modelos ao mesmo tempo e compara as respostas lado a lado. A temperatura só tem efeito nos modelos que ainda aceitam o ajuste.
- **As famílias de LLM diferem nos dados de treinamento e na tokenização, e as regras de uso mudam conforme o mercado.** Compreender essas diferenças é fundamental para equipes que implantam modelos globalmente.
- **A Qwen publica modelos de pesos abertos como o Qwen4-35B-A3B**, cuja ficha indica contexto nativo de 1.048.576 tokens e atenção híbrida linear e esparsa. Os tokenizadores variam entre famílias de modelos, então o mesmo texto em chinês, japonês ou coreano pode gerar contagens diferentes. Conte com 
- **A Mistral AI, sediada na França, oferece o Mistral Small 4 e o Mistral Large 4.** A documentação descreve o Large 4 como um modelo mixture-of-experts de pesos abertos com 1 milhão de tokens de contexto e mais de 160 idiomas. A Mistral declara que não divulga os conjuntos de dados específicos usado
- **A DeepSeek publica o DeepSeek-V4 com pesos abertos.** A ficha descreve o V4-Pro como um modelo mixture-of-experts com 1,6 trilhão de parâmetros no total e 49 bilhões ativados, o V4-Flash com 284 bilhões no total e 13 bilhões ativados, contexto de 1 milhão de tokens e atenção híbrida. Um V4.1-Flash
- [Fundamentos: O Que é Prompt Engineering?](/pt/prompt-engineering/what-is-prompt-engineering) — como aplicar o conhecimento da arquitetura LLM ao design sistemático de prompts
- [Fundamentos: Context Windows Explicados — Por Que a IA Esquece](/pt/prompt-engineering/context-windows-explained-why-ai-forgets) — análise profunda dos limites do context window e estratégias de recuperação
- [Fundamentos: Tokens, Custos e Limites: A Economia do Prompting com IA](/pt/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — preços de tokens, limites de taxa e otimização de custos no GPT-6.3 Astra, Claude e Gemini
- [Fundamentos: Alucinações de IA Explicadas — Por Que LLMs Inventam Coisas](/pt/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — como a previsão de tokens e a falta de recuperação de fatos levam a erros de confiança
- [Limitações de IA: O Que os LLMs Não Podem Fazer](/pt/prompt-engineering/ai-limitations-what-llms-cant-do) — as oito restrições estruturais que todos os LLMs compartilham e a solução de engenharia para cada uma
- **Comece com os tokens: entenda que os LLMs não veem letras ou palavras, mas tokens (unidades de subpalavra), geralmente 1–2 tokens por palavra em inglês.** Use um tokenizador online (por exemplo, o da OpenAI) para contar tokens em texto de exemplo. Veja como "ChatGPT" vira "Chat" + "GPT", e como is
- **Experimente temperatura e top-p para ver como eles alteram a saída.** Gere texto a T=0,0 (quase determinístico), T=0,7 (variado mas coerente) e T=1,5 (aleatório). Veja que T mais alto = mais variação. Entenda que o top-p (nucleus sampling) filtra tokens improváveis, reduzindo o nonsense. Faça isso
- **Entenda os context windows: o modelo "vê" apenas uma janela fixa de tokens recentes.** A janela de 1,05M tokens do GPT-6.3 Astra equivale a ~790.000 palavras. Informações antigas são "esquecidas" porque ficam fora da janela. Isso explica por que os LLMs às vezes contradizem informações anteriores 
- Não. Os LLMs não entendem texto no sentido humano. Eles preveem o próximo token estatisticamente mais provável dado os tokens anteriores, com base em padrões aprendidos durante o treinamento. Não há compreensão, intenção ou consciência — apenas distribuições de probabilidade ponderadas sobre um voca
- Um token é a menor unidade que um LLM processa — aproximadamente 0,75 palavras em inglês; em outros idiomas a proporção é diferente. Palavras, subpalavras, pontuação e espaços se tornam tokens. Os tokenizadores tiktoken publicados pela OpenAI usam BPE (Byte Pair Encoding) para dividir o texto em tok
- A temperatura controla com que aleatoriedade o modelo faz amostragem da sua distribuição de probabilidade. Temperatura 0 sempre escolhe o token de maior probabilidade (quase determinístico). Temperatura 1,0 faz amostragem proporcionalmente à distribuição. Acima de 1,5 a saída fica muito mais aleatór
- Os modelos costumam aproveitar melhor o início e o fim de um contexto longo do que o meio: é o efeito \"lost in the middle\" descrito por Liu et al. (2023). Em prompts longos, coloque a instrução mais crítica no início e repita as restrições principais no fim.
- O context window é todo o texto que o modelo pode ver durante uma única chamada de inferência — system prompt, histórico e mensagem atual. Não é memória persistente: quando a conversa termina, o modelo não retém nada. GPT-6.3 Astra: 1.050.000 tokens. Claude Opus 5.5: 1.000.000 tokens. Gemini 4 Carbo
- O efeito \"lost in the middle\", descrito por Liu et al. (2023), é uma queda de desempenho quando a informação relevante está no meio de um contexto longo, e não no início ou no fim. Para reduzi-lo, coloque instruções críticas no system prompt, o mais importante no começo e repita a restrição princi
- RLHF (Reinforcement Learning from Human Feedback) usa avaliadores humanos para pontuar saídas, treina um modelo de recompensa e ajusta o LLM para maximizar a recompensa. No Constitutional AI, descrito pela Anthropic em 2022, o modelo critica e revisa as próprias respostas com base em princípios escr
- Qual é a diferença arquitetural entre GPT-6.3 Astra, Claude e Gemini?
- Os três são LLMs baseados em transformer mas diferem em escala e pós-treinamento. GPT-6.3 Astra (OpenAI): 1.050.000 tokens. Claude Opus 5.5 (Anthropic): 1.000.000 tokens, segundo a Anthropic, uma "constituição" escrita orienta o treinamento. Gemini 4 Carbon (Google DeepMind): 1.048.576 tokens. Na fa
- Em inglês, 1.000 palavras ≈ 1.300–1.350 tokens. Aproximadamente 1 token = 0,75 palavras. Outros idiomas, como chinês e japonês, têm proporções diferentes, por isso conte com o tokenizador do seu modelo. O número de tokens afeta diretamente o custo da API e o consumo do context window. Os tokenizador
- A temperatura aguça ou achata toda a distribuição de probabilidade — temperatura 0 = quase determinístico, temperatura 1,0 = padrão, temperatura 2,0 = muito aleatório. Top-p (nucleus sampling) restringe a amostragem ao menor conjunto de tokens cuja probabilidade acumulada atinge p — top-p 0,9 signif
- O que significa uma janela de contexto de 100 milhões de tokens?
- Que um modelo poderia ler 100 milhões de tokens em uma única requisição. A Magic, que anunciou em agosto de 2024 um modelo de pesquisa chamado LTM-2-mini com essa janela, estima isso em cerca de 10 milhões de linhas de código ou 750 romances. GPT-6.3 Astra, Claude Opus 5.5 e Gemini 4 Carbon oferecem
- Como os tokens afetam a qualidade e o tamanho das respostas?
- A entrada e a resposta dividem a janela de contexto, e cada modelo ainda limita a saída: 128.000 tokens no GPT-6.3 Astra e no Claude Opus 5.5. Um limite de tokens baixo pode cortar a resposta no meio da frase. Entradas longas custam mais e respondem mais devagar, e a precisão pode cair conforme a ja
- Não por si sós. Um token é um pedaço de texto ao qual o tokenizador atribui um ID inteiro. Dentro do modelo, cada ID vira um embedding, um vetor de números, e as camadas do transformer trabalham com esses vetores. Ou seja, os tokens são representados por vetores.
- [Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/abs/2307.03172) — estudo que mostra que o desempenho depende de onde está a informação relevante em um contexto longo
- [OpenAI. tiktoken](https://github.com/openai/tiktoken) — a biblioteca de tokenização BPE de código aberto da OpenAI
- [Magic. 100M Token Context Windows](https://magic.dev/blog/100m-token-context-windows) — anúncio do desenvolvedor sobre o modelo de pesquisa de 100M de tokens
- [Anthropic. Claude Models Overview](https://platform.claude.com/docs/en/models/overview) — limites atuais de contexto e saída do Claude
- [Anthropic. Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) — parâmetros de amostragem recusados pelos modelos Claude atuais
- [OpenAI. Guia do GPT-6 Astra](https://developers.openai.com/api/docs/guides/latest-model/gpt-6-astra) — quando remover temperature e top-p
- [Google. Novidades do Gemini 3.6](https://ai.google.dev/gemini-api/docs/whats-new-gemini-3.6) — parâmetros de amostragem obsoletos e ignorados
- [Mistral. Dados de treinamento](https://help.mistral.ai/en/articles/347390-does-mistral-ai-communicate-on-the-training-datasets) — o que a Mistral divulga sobre os dados de treinamento
- [OpenAI. GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — limites de contexto e saída do GPT-6.3 Astra
- [Google. Gemini 4 Carbon](https://aistudio.google.com/docs/models/gemini-4-carbon) — limites de contexto e saída do Gemini 4 Carbon
- [Ollama. Context Length](https://docs.ollama.com/context-length) — contexto padrão para IA local
- **LLM은 입력한 텍스트를 토큰으로 나누고, 트랜스포머 어텐션으로 토큰 사이의 관계를 파악한 뒤, 확률 분포에 따라 다음 토큰을 하나씩 예측합니다. 그 자체로는 사실을 따로 찾아 확인하지 않으므로 자신 있게 말해도 틀릴 수 있습니다.**
- LLM 작동 원리: 토큰, 어텐션, 컨텍스트, 추론 방식
- LLM 작동 원리를 정리합니다. 토큰화, 어텐션, 컨텍스트 윈도우, 학습과 추론 단계, KV 캐시를 살펴보고 많은 클라우드 모델이 더 이상 온도 설정을 받지 않는 이유도 함께 설명합니다.
- 모델 자체는 호출 사이에 아무것도 기억하지 않습니다. 앱이나 API가 기록을 저장하지 않으면 직접 포함해야 합니다. 관련 이전 컨텍스트를 시스템 프롬프트 또는 대화 기록에 포함시키십시오.
- 아래 슬라이드 덱은 다음 내용을 다룹니다: 토크나이제이션이 텍스트를 토큰 ID로 변환하는 방법, 트랜스포머 어텐션의 작동 방식, "중간 손실" 효과, RLHF와 사전 학습의 차이, 그리고 추론 매개변수 참조 표(온도 0.0–2.0, top-p, 최대 토큰 수). PDF를 LLM 아키텍처 참조 카드로 다운로드하십시오.
- 프롬프트를 입력하면 모델은 텍스트를 숫자 토큰 ID 시퀀스로 변환하고, 이를 수십 개의 트랜스포머 레이어를 통해 전달한 뒤, 전체 어휘(일반적으로 100,000–200,000개 토큰)에 대한 확률 분포를 출력합니다. 그 분포에서 토큰 하나를 샘플링하여 시퀀스에 추가하고, 정지 토큰이 생성되거나 출력 한계에 도달할 때까지 이 과정을 반복합니다.
- **1 토큰 ≈ 영어 단어 0.75개.** 1,000단어 문서는 약 1,300개의 토큰을 사용합니다. 다른 언어에서는 비율이 다릅니다.
- **[온도](/ko/prompt-engineering/prompt-engineering-glossary#temperature)는 창의성과 결정성의 균형을 조절합니다.** 온도 0은 거의 결정적이고, 1.0은 확률에 비례한 샘플링이며, 1.5를 넘으면 출력의 무작위성이 크게 늘어 오류가 생기기 쉽습니다. 많은 클라우드 모델은 이 설정을 더 이상 받지 않습니다.
- **[컨텍스트 윈도우](/ko/prompt-engineering/prompt-engineering-glossary#context-window)는 메모리가 아닙니다.** GPT-6.3 Astra: 105만 토큰. Claude Opus 5.5: 100만 토큰. Gemini 4 Carbon: 100만 토큰. 모델 자체는 세션 간에 아무것도 유지하지 않습니다.
- **위치가 중요합니다.** 모델은 대체로 긴 컨텍스트의 중간보다 처음과 끝의 정보를 더 잘 활용합니다. 핵심 지시는 처음과 끝에 두십시오.
- **LLM이 텍스트를 처리하려면 먼저 정수 토큰 ID의 나열로 바꿔야 하며, 이 과정을 [토크나이제이션](/ko/prompt-engineering/prompt-engineering-glossary#tokenization)이라고 합니다.** OpenAI가 공개한 tiktoken 토크나이저는 바이트 페어 인코딩(BPE)을 사용해 텍스트를 자주 나오는 하위 단어로 나눕니다. 다른 업체는 자체 방식을 쓰므로 같은 글이라도 토큰 수가 다를 수 있습니다.
- 토크나이제이션은 언어에 따라 다릅니다. 영어 텍스트는 평균적으로 단어 0.75개당 토큰 1개에 해당합니다. 중국어와 일본어를 비롯한 다른 언어는 비율이 다르며 같은 내용에 더 많은 토큰이 필요할 수 있습니다. 이는 API 비용과 컨텍스트 윈도우 사용에 영향을 주므로 사용하는 모델의 토크나이저로 세어 보십시오. 아래 예시는 OpenAI의 o200k_base 인코딩으로 센 것입니다. 이전의 cl100k_base 인코딩은 \"ChatGPT\"를 3개, \"你好世界\"를 5개 토큰으로 나눕니다. 이 비율은 대략적인 경험칙일 뿐이며 토크나이
- 실무에서 중요한 영향은 \"중간 손실(lost in the middle)\" 효과입니다. Liu et al.(2023)은 필요한 정보가 긴 컨텍스트의 처음이나 끝이 아니라 중간에 있을 때 성능이 떨어진다는 것을 확인했습니다. 긴 프롬프트에서는 경험칙으로 핵심 지시를 시스템 프롬프트에 두고 가장 중요한 제약을 메시지 끝에서 한 번 더 반복하십시오.
- 사전 학습 중에 모델은 대규모 코퍼스를 처리합니다 — Meta는 Llama 3 제품군에 대해 약 15조 개의 토큰이라는 수치를 공개했습니다. OpenAI, Anthropic, Google DeepMind는 비공개 최신 모델의 코퍼스 규모를 공개하지 않으므로, GPT-6.3 Astra나 Claude Opus 5.5, Gemini 4 Carbon에 대해 인용되는 수치는 공개된 값이 아니라 추정치입니다. 목표는 단순합니다: 다음 토큰을 예측하는 것입니다. 명시적인 지식은 저장되지 않으며, 모든 정보는 통계적 패턴으로 모델 가중치에 인코딩
- **사전 학습:** 웹 규모의 데이터에서 다음 토큰을 비지도 방식으로 예측합니다. 언어 패턴, 세계 지식, 추론의 지름길이 모델 가중치에 담깁니다. 공개 가중치 모델은 약 10억 개에서 1조 개 이상의 파라미터까지 다양합니다. 전문가 혼합(MoE) 모델은 토큰당 활성화되는 수보다 훨씬 큰 총량을 내세우므로 비용과 하드웨어를 가늠할 때는 활성 파라미터를 비교하십시오.
- **RLHF / DPO:** 사람의 선호가 모델을 유용하고 무해하며 정직한 출력으로 이끕니다. DPO(Direct Preference Optimization)는 연산 부담이 더 적은 대안으로 Llama 3 모델에 사용되었습니다.
- **Constitutional AI (Anthropic):** Anthropic은 서면 원칙("헌법")으로 Claude를 학습시킵니다. 2022년 연구에서는 이 원칙에 따른 AI 피드백으로 사람의 평가에 대한 의존을 줄였습니다.
- 추론은 두 단계로 이루어집니다. 프리필(prefill)에서는 프롬프트 전체를 한 번에 처리하고, 디코드(decode)에서는 답변을 토큰 하나씩 생성합니다. KV 캐시는 이미 계산한 key와 value 벡터를 저장해 새 토큰마다 다시 계산하지 않게 합니다. 생성이 빨라지지만 메모리 사용량이 컨텍스트 길이에 따라 늘어나며, 로컬 AI에서 긴 컨텍스트에 더 많은 VRAM이 필요한 이유 중 하나입니다.
- **클라우드의 최신 모델 상당수는 이제 이 설정을 받지 않습니다.** Claude Opus 5.5는 온도, top-p, top-k를 기본값과 다르게 지정하면 오류를 반환합니다. OpenAI는 추론이 켜진 GPT-6 Astra에서 온도와 top-p를 제거하라고 안내합니다. Google에 따르면 Gemini 3.6 이상 모델은 사용자 지정 값을 무시합니다. 따라서 아래 표는 주로 Ollama, LM Studio, llama.cpp에서 돌리는 로컬 AI 모델과 아직 이 매개변수를 받는 API에 해당합니다.
- **[컨텍스트 윈도우](/ko/prompt-engineering/prompt-engineering-glossary#context-window)는 모델이 단일 추론 호출에서 처리할 수 있는 최대 토큰 수입니다 — 시스템 프롬프트, 대화 기록, 문서, 현재 사용자 메시지를 모두 합한 것입니다.** 모델 자체는 호출 사이에 아무것도 유지하지 않으며, 앱이 기록을 저장해 다시 보낼 수 있습니다.
- GPT-6.3 Astra, Gemini 4 Carbon, Llama의 단어 수는 토큰당 영어 단어 약 0.75개로 추정한 값이며(Claude 수치는 Anthropic 자료), 페이지 수는 대략적인 값입니다. 위 수치는 모델의 최대치입니다. 로컬 AI는 더 작게 불러오는 경우가 많습니다. Ollama의 기본값은 VRAM 24 GiB 미만에서 4k, 24~48 GiB에서 32k, 48 GiB 이상에서 256k 토큰이므로 긴 문서를 보내기 전에 설정을 올리십시오.
- Gemini 4 Carbon (Google DeepMind)
- **핵심 지시를 먼저 배치하십시오.** 시스템 프롬프트는 모든 사용자 메시지보다 먼저 처리됩니다. 긴 프롬프트 중간에 묻힌 지시는 \"중간 손실\" 효과 때문에 놓치기 쉽습니다. 제약과 역할 정의는 시스템 프롬프트에 두십시오.
- **온도는 이진 스위치가 아닌 조절 다이얼입니다.** 모델이 이 설정을 받는다면 코드 생성과 사실 기반 과제에는 온도 0을 사용하십시오. 콘텐츠 생성에는 0.5–0.7을 사용하십시오. 1.0을 넘으면 출력이 더 다양해지고 오류도 생기기 쉽습니다.
- **토큰 수는 비용과 지연 시간에 선형적으로 영향을 미칩니다.** API 가격은 토큰당(입력 및 출력) 책정됩니다. 하루 한 번씩 요청하는 사용자 100명에게 10,000 토큰 시스템 프롬프트는 입력만으로도 하루 100만 토큰의 비용이 발생합니다 — 지시사항을 철저하게 압축하십시오.
- **컨텍스트 윈도우 ≠ 어텐션 품질.** 1,000,000 토큰 컨텍스트 윈도우가 모델이 모든 1,000,000 토큰에 동등하게 주의를 기울인다는 의미는 아닙니다. 매우 긴 문서는 모두 보내기보다 나누어 관련 부분만 검색하는 방식(RAG)을 고려하십시오.
- 모델 자체는 호출 사이에 아무것도 기억하지 않습니다. 앱이나 API가 기록을 저장하지 않으면 직접 포함해야 합니다
- PromptQuorum의 멀티 모델 전송을 사용하면 하나의 프롬프트를 여러 모델에 동시에 실행하고 출력을 나란히 비교할 수 있습니다. 온도는 이 설정을 아직 받는 모델에서만 효과가 있습니다.
- **LLM 계열마다 학습 데이터와 토크나이제이션이 다르며, 사용에 적용되는 규정도 시장마다 다릅니다.** 이러한 차이를 이해하는 것은 모델을 전 세계적으로 배포하는 팀에게 매우 중요합니다.
- **Qwen은 Qwen4-35B-A3B 같은 공개 가중치 모델을 배포합니다.** 모델 카드에는 1,048,576 토큰의 기본 컨텍스트와 선형 어텐션과 희소 어텐션을 결합한 하이브리드 구조가 적혀 있습니다. 모델 계열마다 토크나이저가 달라 같은 중국어, 일본어, 한국어 글도 토큰 수가 다를 수 있으므로 실제로 쓰는 모델의 토크나이저로 세십시오.
- **프랑스에 본사를 둔 Mistral AI는 Mistral Small 4와 Mistral Large 4를 제공합니다.** 공식 문서는 Large 4를 100만 토큰 컨텍스트와 160개 이상의 언어를 지원하는 공개 가중치 전문가 혼합 모델로 설명합니다. Mistral은 모델 학습에 사용한 구체적인 데이터셋을 공개하지 않는다고 밝히고 있으므로, GDPR과 EU AI 법 준수 여부는 업체 소재지로 추정하지 말고 자체 배포 환경에서 확인하십시오.
- **DeepSeek은 DeepSeek-V4를 공개 가중치로 배포합니다.** 모델 카드에 따르면 V4-Pro는 총 1.6조 개, 활성 490억 개 파라미터의 전문가 혼합 모델이고, V4-Flash는 총 2,840억 개, 활성 130억 개이며, 100만 토큰 컨텍스트와 하이브리드 어텐션을 갖춥니다. 더 새로운 V4.1-Flash도 공개되어 있습니다.
- [기초: 토큰, 비용, 한계: AI 프롬프팅의 경제학](/ko/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — 토큰 가격 책정, 요청 한도, GPT-6.3 Astra, Claude, Gemini 전반의 비용 최적화
- **토큰부터 시작하십시오: LLM이 글자나 단어가 아닌 토큰(서브워드 단위)을 보며, 영어에서는 일반적으로 단어당 1–2 토큰임을 이해하십시오.** 온라인 토크나이저(OpenAI 제공 도구 등)를 사용하여 샘플 텍스트의 토큰을 세어 보십시오. "ChatGPT"가 어떻게 "Chat" + "GPT"로 분할되는지, 그리고 이것이 가격 책정과 컨텍스트 윈도우에 어떤 영향을 미치는지 확인하십시오.
- **온도와 top-p를 실험하여 출력이 어떻게 변하는지 확인하십시오.** T=0.0(거의 결정론적), T=0.7(다양하지만 일관성 있음), T=1.5(무작위)에서 텍스트를 생성하십시오. 더 높은 T = 더 많은 변형임을 확인하십시오. top-p(핵 샘플링)이 확률이 낮은 토큰을 필터링하여 의미 없는 출력을 줄인다는 것을 이해하십시오. 많은 클라우드 모델이 이 설정을 거부하거나 무시하므로 로컬 AI 모델로 실험하십시오.
- **컨텍스트 윈도우를 이해하십시오: 모델은 최근 토큰의 고정된 윈도우만 "봅니다".** GPT-6.3 Astra의 105만 토큰 윈도우는 약 790,000단어에 해당합니다. 오래된 정보는 윈도우 밖으로 벗어나기 때문에 "잊혀집니다". 이것이 LLM이 긴 대화에서 이전 정보와 모순되는 발언을 하는 이유를 설명합니다.
- 아닙니다. LLM은 인간적 의미에서 텍스트를 이해하지 않습니다. 학습 중 학습된 패턴을 기반으로 이전 토큰을 고려하여 통계적으로 가장 확률이 높은 다음 토큰을 예측합니다. 이해, 의도, 의식은 없습니다 — 약 100,000–200,000개 토큰의 어휘에 대한 가중된 확률 분포만 있을 뿐입니다.
- 토큰은 LLM이 처리하는 가장 작은 단위입니다 — 영어에서는 약 단어 0.75개에 해당하며, 다른 언어에서는 비율이 다릅니다. 단어, 서브워드, 구두점, 공백이 모두 토큰이 됩니다. OpenAI가 공개한 tiktoken 토크나이저는 BPE(Byte Pair Encoding)로 텍스트를 토큰으로 분할합니다. 1,000단어 문서는 영어로 약 1,300개의 토큰이 됩니다.
- 온도는 모델이 확률 분포에서 얼마나 무작위로 샘플링하는지를 제어합니다. 온도 0은 항상 가장 높은 확률의 다음 토큰을 선택합니다(거의 결정론적). 온도 1.0은 분포에서 비례적으로 샘플링합니다. 1.5를 넘으면 출력의 무작위성이 크게 늘어 오류가 생기기 쉽습니다. 0.1–0.7은 흔히 쓰는 시작 범위입니다. Claude Opus 5.5는 더 이상 사용자 지정 온도를 받지 않으며, OpenAI는 추론을 켠 GPT-6 Astra에서는 이를 제거하라고 안내합니다. 로컬 AI 런타임에서는 설정할 수 있습니다.
- 모델은 대체로 긴 컨텍스트의 중간보다 처음과 끝의 정보를 더 잘 활용합니다. Liu et al.(2023)이 설명한 \"중간 손실\" 효과입니다. 긴 프롬프트에서는 가장 중요한 지시를 처음에 두고 주요 제약을 끝에서 반복하십시오.
- 컨텍스트 윈도우는 단일 추론 호출 중에 모델이 볼 수 있는 모든 텍스트입니다 — 시스템 프롬프트, 기록, 현재 메시지를 포함합니다. 지속적인 메모리가 아닙니다: 대화가 끝나면 모델은 아무것도 유지하지 않습니다. GPT-6.3 Astra: 1,050,000 토큰. Claude Opus 5.5: 1,000,000 토큰. Gemini 4 Carbon: 1,048,576 토큰.
- \"중간 손실\" 효과는 Liu et al.(2023)이 설명한 현상으로, 필요한 정보가 긴 컨텍스트의 처음이나 끝이 아닌 중간에 있을 때 성능이 떨어집니다. 줄이려면 핵심 지시를 시스템 프롬프트에 두고, 중요한 내용을 앞쪽에 배치하며, 핵심 제약을 끝에서 반복하십시오. 문서가 매우 많다면 전부 보내는 것보다 검색 증강 생성(RAG)이 더 나은 경우가 많습니다.
- RLHF(인간 피드백 강화 학습)는 인간 평가자가 출력을 채점하고, 보상 모델을 학습하며, 보상을 최대화하도록 LLM을 파인튜닝하는 학습 후 기법입니다. Anthropic이 2022년에 발표한 Constitutional AI에서는 모델이 서면 원칙에 따라 자신의 답변을 비판하고 수정한 뒤 AI의 선호 판단에서 학습하므로, 유해성에 관한 사람의 평가가 훨씬 적게 필요합니다.
- GPT-6.3 Astra, Claude, Gemini의 아키텍처적 차이는 무엇입니까?
- 세 모델 모두 트랜스포머 기반 LLM이지만 규모와 학습 후 처리에서 차이가 있습니다. GPT-6.3 Astra(OpenAI): 1,050,000 토큰. Claude Opus 5.5(Anthropic): 1,000,000 토큰, Anthropic은 서면 "헌법"이 학습 방향을 정한다고 밝힙니다. Gemini 4 Carbon(Google DeepMind): 1,048,576 토큰. 최상위 모델의 컨텍스트 윈도우가 이제 비슷한 수준이므로, 중요한 차이는 학습 후 처리, 비용, 지연 시간, 과제별 적합성입니다.
- 영어에서 1,000단어 ≈ 1,300–1,350 토큰입니다. 대략 1 토큰 = 0.75단어입니다. 중국어와 일본어를 비롯한 다른 언어는 비율이 다르므로 사용하는 모델의 토크나이저로 세어 보십시오. 토큰 수는 API 비용과 컨텍스트 윈도우 소비에 직접적으로 영향을 미칩니다. 토크나이저는 공급사마다 다릅니다. Anthropic은 현행 토크나이저에서 100만 토큰이 약 555,000단어에 해당한다고 밝히고 있으며, 이는 1,000단어당 약 1,800토큰입니다.
- 온도는 전체 확률 분포를 날카롭게 하거나 평탄하게 합니다 — 온도 0 = 거의 결정론적, 온도 1.0 = 표준, 온도 2.0 = 매우 무작위적. Top-p(핵 샘플링)는 샘플링을 누적 확률이 p에 도달하는 가장 작은 토큰 집합으로 제한합니다 — top-p 0.9는 \"확률 질량의 90%를 구성하는 토큰에서 샘플링\"을 의미합니다. 대부분의 과제에서는 온도가 아닌 top-p(0.8–0.95)를 조정하십시오; 온도는 창의성 제어를 위해 가장 효과적입니다. Claude Opus 5.5는 더 이상 사용자 지정 온도를 받지 않으며, Open
- 한 번의 요청에서 1억 토큰을 읽을 수 있다는 뜻입니다. 2024년 8월 이 크기의 연구 모델 LTM-2-mini를 발표한 Magic은 약 1,000만 줄의 코드 또는 소설 약 750권 분량이라고 설명합니다. GPT-6.3 Astra, Claude Opus 5.5, Gemini 4 Carbon은 약 100만 토큰으로 대략 100분의 1입니다. 윈도우 크기는 얼마나 담을 수 있는지를 말할 뿐, 모든 부분을 안정적으로 활용한다는 뜻은 아닙니다.
- 토큰은 답변의 품질과 길이에 어떤 영향을 주나요?
- 입력과 답변은 컨텍스트 윈도우를 함께 쓰며, 모델마다 출력 길이 상한도 있습니다. GPT-6.3 Astra와 Claude Opus 5.5는 128,000 토큰입니다. 최대 토큰 수를 낮게 잡으면 답변이 문장 중간에서 끊길 수 있습니다. 입력이 길수록 비용이 늘고 응답이 느려지며 윈도우가 찰수록 정확도가 떨어질 수 있으므로, 전부가 아니라 관련 있는 내용을 보내십시오.
- 그 자체로는 아닙니다. 토큰은 텍스트 조각이며 토크나이저가 정수 ID를 부여합니다. 모델 안에서는 각 ID에 해당하는 임베딩, 즉 숫자 벡터를 찾아 트랜스포머 층이 그 벡터를 처리합니다. 다시 말해 토큰은 벡터로 표현됩니다.
- [Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/abs/2307.03172) — 긴 컨텍스트에서 필요한 정보의 위치에 따라 성능이 달라짐을 보인 연구
- [OpenAI. tiktoken](https://github.com/openai/tiktoken) — OpenAI의 오픈 소스 BPE 토크나이저 라이브러리
- [Magic. 100M Token Context Windows](https://magic.dev/blog/100m-token-context-windows) — 1억 토큰 연구 모델에 대한 개발사 발표
- [Anthropic. Claude Models Overview](https://platform.claude.com/docs/en/models/overview) — Claude의 현재 컨텍스트 및 출력 한도
- [Anthropic. Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) — 현재 Claude 모델이 거부하는 샘플링 매개변수
- [OpenAI. GPT-6 Astra 가이드](https://developers.openai.com/api/docs/guides/latest-model/gpt-6-astra) — 온도와 top-p를 제거해야 하는 경우
- [Google. Gemini 3.6의 새로운 기능](https://ai.google.dev/gemini-api/docs/whats-new-gemini-3.6) — 지원 중단되어 무시되는 샘플링 매개변수
- [Mistral. 학습 데이터셋](https://help.mistral.ai/en/articles/347390-does-mistral-ai-communicate-on-the-training-datasets) — Mistral이 학습 데이터에 대해 공개하는 내용
- [OpenAI. GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — GPT-6.3 Astra의 컨텍스트 및 출력 한도
- [Google. Gemini 4 Carbon](https://aistudio.google.com/docs/models/gemini-4-carbon) — Gemini 4 Carbon의 컨텍스트 및 출력 한도
- [Ollama. Context Length](https://docs.ollama.com/context-length) — 로컬 AI의 기본 컨텍스트 길이

## Slide deck: removed or replaced lines (how-llms-actually-work-static.html)

### legacy ?lang= link replaced by locale path (8)

- `content: "https://www.promptquorum.com/prompt-engineering/how-llms-actually-work?lang=" attr(data-lang);`
- `link: 'https://www.promptquorum.com/prompt-engineering/how-llms-actually-work?lang=de'`
- `link: 'https://www.promptquorum.com/prompt-engineering/how-llms-actually-work?lang=fr'`
- `link: 'https://www.promptquorum.com/prompt-engineering/how-llms-actually-work?lang=ja'`
- `link: 'https://www.promptquorum.com/prompt-engineering/how-llms-actually-work?lang=zh'`
- `const articleUrl = 'https://www.promptquorum.com/prompt-engineering/how-llms-actually-work?lang=' + lang;`
- `const footerLink = '<p style="position: absolute; bottom: 16px; right: 16px; font-size: 11px; color: #999;"><a`
- `backLink.href += '?lang=${lang}';`

### unsupported or wrong tokenization figure (13)

- `'<strong>No understanding or retrieval</strong> — they process token sequences and output probability distribu`
- `{ 'Input text': '中文 (Chinese)', Tokens: 'subword units', 'Token count': '2–4 per model' }`
- `'<strong>1 token ≈ 0.75 words</strong> in English (50% denser in Chinese/Japanese)',`
- `{ Eingabetext: '中文 (Chinesisch)', Tokens: 'Unterword-Einheiten', 'Anzahl Tokens': '2–4 pro Modell' }`
- `'<strong>1 Token ≈ 0,75 Wörter</strong> Englisch (50% dichter in Chinesisch/Japanisch)',`
- `{ 'Texte d entree': '中文 (Chinois)', Tokens: 'unités de sous-mots', 'Nombre de tokens': '2–4 par modèle' }`
- `'<strong>1 token ≈ 0,75 mots</strong> anglais (50% plus dense chinois/japonais)',`
- `'<strong>理解または取得なし</strong> — トークンシーケンスを処理し、約50,000–100,000トークン上の確率分布を出力。',`
- `{ '入力テキスト': '中文 (中国語)', 'トークン': 'サブワード単位', 'トークン数': 'モデルごと2–4' }`
- `'<strong>1トークン≈0.75語</strong>英語（中国語/日本語50%密）',`
- `'<strong>无理解或检索</strong> — 处理令牌序列，输出约50,000–100,000令牌概率分布。',`
- `{ '输入文本': '中文 (汉语)', '令牌': '子词单位', '令牌数量': '每模型2–4' }`
- `'<strong>1令牌≈0.75词</strong>英文（中文/日文密度高50%）',`

### outdated model, context size or token example (45)

- `{ 'Input text': '"GPT-5.5"', Tokens: '"G", "PT", "-", "4", "o"', 'Token count': '5' },`
- `{ Model: 'GPT-5.5', 'Context window': '128k tokens', '~Word equiv.': '96k words', 'Doc limit': '~200 pages' },`
- `{ Model: 'Claude Opus 4.8', 'Context window': '200k tokens', '~Word equiv.': '150k words', 'Doc limit': '~300 `
- `{ Model: 'Gemini 3.1 Pro', 'Context window': '2M tokens', '~Word equiv.': '1.5M words', 'Doc limit': '~3000 pa`
- `{ Model: 'LLaMA 3.1 70B', 'Context window': '128k tokens', '~Word equiv.': '96k words', 'Doc limit': '~200 pag`
- `'<strong>Context window ≠ quality</strong> — 200k tokens doesn\'t mean equal attention to all 200k'`
- `'<strong>Know context window limits</strong> — GPT-5.5 sees 128k tokens; old info gets forgotten'`
- `{ q: 'What is a token?', a: 'The smallest unit an LLM processes. ~0.75 words in English, ~0.5 words in Chinese`
- `'<strong>Context windows aren\'t memory</strong> — GPT-5.5: 128k, Claude: 200k, Gemini: 2M tokens',`
- `{ Eingabetext: '"GPT-5.5"', Tokens: '"G", "PT", "-", "4", "o"', 'Anzahl Tokens': '5' },`
- `{ Modell: 'GPT-5.5', Kontextfenster: '128k Tokens', 'Wortäquiv.': '96k Wörter', 'Doku-Limit': '~200 Seiten' },`
- `{ Modell: 'Claude Opus 4.8', Kontextfenster: '200k Tokens', 'Wortäquiv.': '150k Wörter', 'Doku-Limit': '~300 S`
- `{ Modell: 'Gemini 3.1 Pro', Kontextfenster: '2M Tokens', 'Wortäquiv.': '1,5M Wörter', 'Doku-Limit': '~3000 Sei`
- `{ Modell: 'LLaMA 3.1 70B', Kontextfenster: '128k Tokens', 'Wortäquiv.': '96k Wörter', 'Doku-Limit': '~200 Seit`
- `'<strong>Kontextfenster ≠ Qualität</strong> — 200k Tokens bedeutet nicht gleiche Aufmerksamkeit für alle'`
- `'<strong>Kennen Sie Kontextfenster-Grenzen</strong> — GPT-5.5 sieht 128k Tokens; alte Info wird vergessen'`
- `{ q: 'Was ist ein Token?', a: '~0,75 Wörter Englisch, ~0,5 Wörter Chinesisch/Japanisch. GPT-5.5 nutzt Byte Pai`
- `'<strong>Kontextfenster sind keine Erinnerung</strong> — GPT-5.5: 128k, Claude: 200k, Gemini: 2M Tokens',`
- `{ 'Texte d entree': '"GPT-5.5"', Tokens: '"G", "PT", "-", "4", "o"', 'Nombre de tokens': '5' },`
- `{ Modele: 'GPT-5.5', 'Fenetre contexte': '128k tokens', 'Equiv. mots': '96k mots', 'Limite docs': '~200 pages'`
- `{ Modele: 'Claude Opus 4.8', 'Fenetre contexte': '200k tokens', 'Equiv. mots': '150k mots', 'Limite docs': '~3`
- `{ Modele: 'Gemini 3.1 Pro', 'Fenetre contexte': '2M tokens', 'Equiv. mots': '1,5M mots', 'Limite docs': '~3000`
- `{ Modele: 'LLaMA 3.1 70B', 'Fenetre contexte': '128k tokens', 'Equiv. mots': '96k mots', 'Limite docs': '~200 `
- `'<strong>Fenetre contexte ≠ qualité</strong> — 200k tokens ne signifie pas attention égale sur tous 200k'`
- `'<strong>Connaissez limites contexte</strong> — GPT-5.5 voit 128k; info ancienne oubliée'`
- `{ q: 'Qu\'est-ce qu\'un token?', a: '~0,75 mots anglais, ~0,5 mots chinois/japonais. GPT-5.5 utilise Byte Pair`
- `'<strong>Fenetres contexte ne sont pas mémoire</strong> — GPT-5.5: 128k, Claude: 200k, Gemini: 2M tokens',`
- `{ '入力テキスト': '"GPT-5.5"', 'トークン': '"G", "PT", "-", "4", "o"', 'トークン数': '5' },`
- `{ 'モデル': 'GPT-5.5', 'コンテキスト': '128kトークン', '単語相当': '96k語', '文書制限': '~200ページ' },`
- `{ 'モデル': 'Claude Opus 4.8', 'コンテキスト': '200kトークン', '単語相当': '150k語', '文書制限': '~300ページ' },`
- `{ 'モデル': 'Gemini 3.1 Pro', 'コンテキスト': '2Mトークン', '単語相当': '1.5M語', '文書制限': '~3000ページ' },`
- `{ 'モデル': 'LLaMA 3.1 70B', 'コンテキスト': '128kトークン', '単語相当': '96k語', '文書制限': '~200ページ' }`
- `'<strong>コンテキストウィンドウ≠品質</strong> — 200kトークンは全200k均等注意を意味しない'`
- `'<strong>コンテキストウィンドウ制限知る</strong> — GPT-5.5 128kみえる；古情報忘れ'`
- `{ q: 'トークンとは?', a: '英語~0.75語、中国語/日本語~0.5語。GPT-5.5はByte Pair Encodingを使用。' },`
- `'<strong>コンテキストウィンドウはメモリではない</strong> — GPT-5.5: 128k、Claude: 200k、Gemini: 2M',`
- `{ '输入文本': '"GPT-5.5"', '令牌': '"G", "PT", "-", "4", "o"', '令牌数量': '5' },`
- `{ '模型': 'GPT-5.5', '上下文': '128k令牌', '单词约当': '96k词', '文档限制': '~200页' },`
- `{ '模型': 'Claude Opus 4.8', '上下文': '200k令牌', '单词约当': '150k词', '文档限制': '~300页' },`
- `{ '模型': 'Gemini 3.1 Pro', '上下文': '2M令牌', '单词约当': '150万词', '文档限制': '~3000页' },`
- `{ '模型': 'LLaMA 3.1 70B', '上下文': '128k令牌', '单词约当': '96k词', '文档限制': '~200页' }`
- `'<strong>上下文窗口≠质量</strong> — 200k令牌不等于对所有200k等同注意'`
- `'<strong>知道上下文窗口限制</strong> — GPT-5.5看128k；旧信息被遗忘'`
- `{ q: '什么是令牌?', a: '英语约0.75个词，中文/日文约0.5个词。GPT-5.5使用字节对编码。' },`
- `'<strong>上下文窗口非记忆</strong> — GPT-5.5: 128k, Claude: 200k, Gemini: 2M',`

### unsupported mechanism claim about attention or position (19)

- `'<strong>Multi-head attention</strong> — runs attention in parallel across 96+ heads, each learning different `
- `'<strong>"Lost in the Middle" effect</strong> — transformer attention weighs context beginning/end more than m`
- `{ q: 'Why does position in prompts matter?', a: 'Transformer attention weighs beginning and end tokens more he`
- `'<strong>Position is critical</strong> — transformers weight start/end more than middle (lost in the middle)',`
- `'<strong>Multi-Head Attention</strong> — läuft parallel über 96+ Köpfe, jeder lernt andere Muster (Syntax, Sem`
- `'<strong>"Lost in the Middle"-Effekt</strong> — Transformer gewichtet Kontextanfang/Ende stärker als Mitte. Kr`
- `{ q: 'Warum ist Position in Prompts wichtig?', a: 'Transformer gewichtet Anfang/Ende stärker als Mitte (lost i`
- `'<strong>Position ist kritisch</strong> — Transformer gewichten Anfang/Ende mehr als Mitte',`
- `'<strong>Attention multi-tête</strong> — exécute en parallèle sur 96+ têtes, chacune apprend des motifs différ`
- `'<strong>Effet « lost in the middle »</strong> — l\'attention pèse début/fin plus que le milieu. Placez instru`
- `{ q: 'Pourquoi position importante dans prompts?', a: 'Attention pèse début/fin plus lourd que milieu (lost in`
- `'<strong>Position critique</strong> — transformers pèsent début/fin plus que milieu',`
- `'<strong>マルチヘッド注意</strong> — 96+ヘッド並列実行、各々異なるパターン学習（構文、意味論、照応）。',`
- `'<strong>「Lost in the Middle」効果</strong> — トランスフォーマー注意は開始/終了をより重くウェイト。重要な指示を最初と最後に。'`
- `{ q: 'なぜプロンプト位置重要?', a: '注意は開始/終了をより重くウェイト（lost in middle）。重要指示開始/終了に。' }`
- `'<strong>多头注意力</strong> — 并行运行96+头，各学不同模式（句法、语义、指代）。',`
- `'<strong>"Lost in the Middle"效应</strong> — 注意力权重开始/结束比中间重。关键指令放开始和结尾。'`
- `{ q: '为什么提示中位置重要?', a: '注意力权重开始/结尾比中间重（lost in middle）。关键指令放开始/结尾。' }`
- `'<strong>位置关键</strong> — Transformer权重开始/结尾比中间',`

### language, accent, number-format or wording error corrected (same statement kept) (65)

- `'Pretraining: unsupervised next-token prediction on billions of tokens (web scale)',`
- `h2: 'Inference Parameters',`
- `body: 'Apply LLM architecture understanding to your prompts. Use PromptQuorum to test temperature, top-p, and `
- `'<strong>Kein Verständnis oder Abruf</strong> — sie verarbeiten Tokensequenzen und geben Wahrscheinlichkeitsve`
- `'Vortraining: unüberwachte Vorhersage des nächsten Tokens auf Milliarden von Tokens',`
- `h2: 'Inferenzparameter',`
- `columns: ['Parameter', 'Bereich', 'Wirkung', 'Empfohlen fur'],`
- `{ Parameter: 'Temperatur', Bereich: '0,0–2,0', Wirkung: 'Schärft (niedrig) oder verflacht (hoch) Wahrscheinlic`
- `{ Parameter: 'Top-p', Bereich: '0,0–1,0', Wirkung: 'Sampelt nur Tokens bis kumulatives p', 'Empfohlen fur': '0`
- `{ Parameter: 'Top-k', Bereich: '1 bis Vokabel', Wirkung: 'Begrenzt Sampling auf k wahrscheinlichste', 'Empfohl`
- `{ Parameter: 'Max Tokens', Bereich: '1 bis Limit', Wirkung: 'Harter Stopp für Ausgangslänge', 'Empfohlen fur':`
- `{ Parameter: 'Häufigkeitsstrafe', Bereich: '-2,0–2,0', Wirkung: 'Reduziert Wiederholung von Tokens', 'Empfohle`
- `h2: 'Bedeutung fur das Prompting',`
- `columns: ['Missverständnis', 'Was tatsächlich passiert', 'Bedeutung fur Prompts'],`
- `{ Missverständnis: '"Modell liest mein Dokument"', 'Was tatsächlich passiert': 'Verarbeitet Tokensequenzen, sa`
- `{ Missverständnis: '"Modell kennt heutiges Datum"', 'Was tatsächlich passiert': 'Hat Trainings-Cutoff; kennt D`
- `{ Missverständnis: '"Höhere Temperatur = klüger"', 'Was tatsächlich passiert': 'Temperatur steuert Sampling-Zu`
- `{ Missverständnis: '"Modell zählt Zeichen zuverlässig"', 'Was tatsächlich passiert': 'Token-Grenzen sind Unter`
- `body: 'Wenden Sie LLM-Architektur-Verständnis auf Ihre Prompts an. Nutzen Sie PromptQuorum, um Temperatur und `
- `'<strong>Pas de compréhension ou récupération</strong> — ils traitent des séquences de tokens et produisent de`
- `columns: ['Propriete', 'LLM', 'Logiciel classique'],`
- `{ Propriete: 'Fonctionnement', LLM: 'Prédit token via probabilité', 'Logiciel classique': 'Exécute instruction`
- `{ Propriete: 'Sortie', LLM: 'Probabiliste — varie par exécution', 'Logiciel classique': 'Déterministe — même s`
- `{ Propriete: 'Source de connaissance', LLM: 'Motifs dans poids du modèle (entraîné)', 'Logiciel classique': 'B`
- `{ Propriete: 'Méthode de mise à jour', LLM: 'Réentraîner ou affinage', 'Logiciel classique': 'Changement code `
- `columns: ['Texte d entree', 'Tokens', 'Nombre de tokens'],`
- `{ 'Texte d entree': '"Hello, world!"', Tokens: '"Hello", ",", " world", "!"', 'Nombre de tokens': '4' },`
- `{ 'Texte d entree': '"Tokenization"', Tokens: '"Token", "ization"', 'Nombre de tokens': '2' },`
- `h2: 'Phases d\'entrainement des LLMs',`
- `'Pré-entraînement : prédiction non supervisée du prochain token sur milliards de tokens',`
- `h2: 'Parametres d\'inference',`
- `columns: ['Parametre', 'Plage', 'Effet', 'Recommande pour'],`
- `{ Parametre: 'Température', Plage: '0,0–2,0', Effet: 'Aiguise (bas) ou aplatit (haut) probabilité', 'Recommand`
- `{ Parametre: 'Top-p', Plage: '0,0–1,0', Effet: 'Échantillonne tokens jusqu\'à p cumulatif', 'Recommande pour':`
- `{ Parametre: 'Top-k', Plage: '1 vocab', Effet: 'Limite à k tokens probables', 'Recommande pour': 'Rarement; to`
- `{ Parametre: 'Max tokens', Plage: '1 limite', Effet: 'Arrêt ferme longueur sortie', 'Recommande pour': 'Réglez`
- `{ Parametre: 'Penalite fréquence', Plage: '-2,0–2,0', Effet: 'Réduit répétition', 'Recommande pour': '0,1–0,3 `
- `h2: 'Fenetres de contexte par modele',`
- `columns: ['Modele', 'Fenetre contexte', 'Equiv. mots', 'Limite docs'],`
- `h2: 'Idees recues courantes',`
- `columns: ['Idee recue', 'Ce qui se passe', 'Implication pour prompt'],`
- `{ 'Idee recue': '"Modèle lit mon document"', 'Ce qui se passe': 'Traite séquences tokens, prédit continuations`
- `{ 'Idee recue': '"Modèle connaît date"', 'Ce qui se passe': 'Cutoff entraînement; ne connaît pas sauf si dit',`
- `{ 'Idee recue': '"Température haute = plus intelligent"', 'Ce qui se passe': 'Température contrôle aléatoire, `
- `{ 'Idee recue': '"Modèle compte caractères"', 'Ce qui se passe': 'Limites tokens sous-mots; pas skill natif', `
- `h2: 'Questions frequentes',`
- `h2: 'Points cles',`
- `h2: 'Commencez a prompter plus intelligemment',`
- `body: 'Appliquez compréhension architecture LLM à vos prompts. Utilisez PromptQuorum tester température, top-p`
- `'事前訓練：数十億トークン上の教師なし次トークン予測',`
- `'教師あり微調整（SFT）：キュートされた指示応答ペアで訓練',`
- `h2: '推論パラメータ',`
- `{ 'パラメータ': 'Top-p', '範囲': '0.0–1.0', '効果': '累積pまでのトークンサンプル', '推奨される用途': 'ほぼ0.9–0.95；制限0.5' },`
- `{ 'パラメータ': 'Top-k', '範囲': '1語彙', '効果': 'k最確トークンへサンプル制限', '推奨される用途': 'まれに使用；top-p推奨' },`
- `{ 'パラメータ': '最大トークン', '範囲': '1制限', '効果': '出力長ハードストップ', '推奨される用途': '予想長の2×に設定' },`
- `{ '誤解': '"モデルが日付知る"', '実際に何が起こるか': 'トレーニング日截断；告げられなければ知らない', 'プロンプトへの影響': '日付敏感用に日付注入' },`
- `{ '誤解': '"モデル文字数信頼できる"', '実際に何が起こるか': 'トークン境界サブワード；ネイティブ技能ではない', 'プロンプトへの影響': '正確単語数を信頼しない' }`
- `'<strong>位置は重要</strong> — トランスフォーマーは開始/終了をより重くウェイト',`
- `body: 'LLMアーキテクチャ理解をプロンプトに適用。PromptQuorumで温度、top-pをモデル並べ比較テスト。',`
- `'预训练：数十亿令牌上无监督下一令牌预测',`
- `h2: '推理参数',`
- `{ '参数': 'Top-k', '范围': '1词汇表', '效果': '限制至k最可能令牌', '推荐用途': '很少用；top-p优先' },`
- `{ '参数': '最大令牌', '范围': '1限制', '效果': '输出长度硬停', '推荐用途': '设为预期长2倍' },`
- `columns: ['模型', '上下文', '单词约当', '文档限制'],`
- `body: '将LLM架构理解应用于提示。使用PromptQuorum并排测试温度、top-p和模型。',`

### risk fix: overstated temperature, memory or method claim (29)

- `'Constitutional AI: further refinement using principle-based guidelines'`
- `'<strong>Temperature is a dial</strong> — 0 for code, 0.5–0.7 for content, >1.0 increases hallucination',`
- `{ Misconception: '"Model remembers our chat"', 'What actually happens': 'Each API call is stateless; history m`
- `{ q: 'What does temperature do?', a: 'Controls sampling randomness. Temperature 0 = deterministic. 1.0 = stand`
- `'<strong>Temperature controls creativity vs. determinism</strong> — 0 for facts, 0.7 for balanced, >1.5 for hi`
- `'Constitutional AI: weitere Verbesserung mit Prinzip-basierten Richtlinien'`
- `'<strong>Temperatur ist ein Regler</strong> — 0 für Code, 0,5–0,7 für Inhalt, >1,0 erhöht Halluzination',`
- `{ Missverständnis: '"Modell erinnert sich an unser Chat"', 'Was tatsächlich passiert': 'Jeder API-Aufruf ist z`
- `{ q: 'Was macht Temperatur?', a: 'Steuert Sampling-Zufälligkeit. 0 = deterministisch. 1,0 = Standard. >1,5 = a`
- `'<strong>Temperatur steuert Kreativität vs. Determinismus</strong> — 0 für Fakten, 0,7 für balanciert, >1,5 fü`
- `{ Propriete: 'Type d\'erreur', LLM: 'Confiant mais faux (hallucination)', 'Logiciel classique': 'Crash ou code`
- `'Constitutional AI : affinement supplémentaire avec directives basées sur principes'`
- `'<strong>Température est un curseur</strong> — 0 code, 0,5–0,7 contenu, >1,0 augmente hallucination',`
- `{ 'Idee recue': '"Modèle se souvient chat"', 'Ce qui se passe': 'Chaque appel sans état; historique doit être `
- `{ q: 'Que fait la température?', a: 'Contrôle aléatoire sampling. 0 = déterministe. 1,0 = standard. >1,5 = dis`
- `'<strong>Température contrôle créativité vs déterminisme</strong> — 0 faits, 0,7 équilibré, >1,5 hallucination`
- `'Constitutional AI：原則ベースの指針でさらに洗練'`
- `'<strong>温度はダイヤル</strong> — コード0、コンテンツ0.5–0.7、>1.0は幻覚増加',`
- `{ '誤解': '"モデルがチャット記憶"', '実際に何が起こるか': '各API呼び出しステートレス；履歴はコンテキスト必要', 'プロンプトへの影響': '先前コンテキスト含める' },`
- `{ '誤解': '"高温度 = より賢い"', '実際に何が起こるか': '温度サンプリング随意性制御、能力ではなく', 'プロンプトへの影響': '分析低、変動高使用' },`
- `'<strong>幻覚なぜが理解</strong> — 可能性トークン予測、正事実ではなく',`
- `{ q: '温度は何をする?', a: 'サンプリング随意性制御。0=決定的。1.0=標準。>1.5=平坦化と高幻覚。' },`
- `'<strong>温度は創造対決定性制御</strong> — 0事実、0.7バランス、>1.5高幻覚',`
- `'Constitutional AI：用原则引导进一步优化'`
- `'<strong>温度是一个拨盘</strong> — 代码0，内容0.5–0.7，>1.0增加幻觉',`
- `'<strong>模型设计上幻觉</strong> — 关键应用总是验证事实',`
- `{ '误解': '"模型记得对话"', '实际发生的情况': '每个API调用无状态；历史需在上下文', '对提示的影响': '包含先前上下文在提示' },`
- `{ q: '温度做什么?', a: '控制采样随机性。0=确定性。1.0=标准。>1.5=平坦化和高幻觉。' },`
- `'<strong>温度控制创意对确定性</strong> — 0事实，0.7平衡，>1.5高幻觉',`

### unsupported free claim removed (5)

- `cta: 'Try PromptQuorum Free',`
- `cta: 'PromptQuorum kostenlos testen',`
- `cta: 'Essayez PromptQuorum Gratuit',`
- `cta: 'PromptQuorum無料試用',`
- `cta: '试用PromptQuorum免费',`

## 2026-12-18 (vs origin/main)
- LLMの推論（inference）とは何ですか？学習や「推論モデル」とはどう違いますか？
- 推論（inference）とは、学習済みのモデルが新しい入力を受け取り、出力を生成する実行段階のことです。学習では予測の正誤に応じてモデルの重みを調整し、推論ではそうしてできたモデルを使います。日本語の「推論」はreasoningを指すこともあります。OpenAIのガイドによると、推論モデル（reasoning model）は回答の前に内部の推論トークンを使います。このトークンはAPIからは見えませんが、コンテキストウィンドウを消費し、出力トークンとして課金されます。
- [NVIDIA. Deep Learning Training vs. Inference](https://blogs.nvidia.com/blog/difference-deep-learning-training-inference-ai/) — 学習と推論（inference）の違い
- [OpenAI. Reasoning models](https://developers.openai.com/api/docs/guides/reasoning) — 推論トークンがコンテキストウィンドウと料金に与える影響
- LLM 추론(inference)이란 무엇이며, 학습이나 '추론 모델'과 어떻게 다른가요?
- 추론(inference)은 학습을 마친 모델이 새 입력을 받아 출력을 생성하는 실행 단계입니다. 학습 단계에서는 예측이 맞는지에 따라 모델의 가중치를 조정하고, 추론 단계에서는 그렇게 만든 모델을 사용합니다. 우리말의 '추론'은 reasoning을 뜻할 때도 있습니다. OpenAI의 안내에 따르면 추론 모델(reasoning model)은 답하기 전에 내부 추론 토큰을 사용하며, 이 토큰은 API에서 보이지 않아도 컨텍스트 윈도우를 차지하고 출력 토큰으로 과금됩니다.
- [NVIDIA. Deep Learning Training vs. Inference](https://blogs.nvidia.com/blog/difference-deep-learning-training-inference-ai/) — 학습과 추론(inference)의 차이
- [OpenAI. Reasoning models](https://developers.openai.com/api/docs/guides/reasoning) — 추론 토큰이 컨텍스트 윈도우와 요금에 미치는 영향
