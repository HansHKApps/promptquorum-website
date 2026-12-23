import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/best-structured-json-output-local-llm-overview-hero-en.webp',
    title: 'Reliable Structured JSON Output from a Local LLM: What the Docs Say',
    seoTitle: 'Structured JSON Output from Local LLMs 2026 | Prompt Bites',
    metaDescription:
      'Reliable JSON from a local LLM: schema-constrained decoding in Ollama, llama.cpp, LM Studio and vLLM, documented limits, and when prompting is enough.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Developers who need reliable machine-readable output from a local model for downstream parsing',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'best-local-llm-for-sql-data-analysis', 'best-local-llm-customer-support-chatbot'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Ollama, llama.cpp, LM Studio and vLLM document JSON-schema-constrained decoding as their way to enforce structured output from a local LLM.</strong> A preprint testing 22 models through Ollama found the fewest parsing failures when it was combined with the schema in the prompt.',
    toc: [
      { label: 'Documented Approach: Constrained Decoding', anchor: '#best-approach' },
      { label: 'Why Constrained Decoding Matters', anchor: '#constrained-decoding' },
      { label: 'When Prompting Alone Is Enough', anchor: '#when-prompting-is-enough' },
      { label: 'How to Turn On Constrained Decoding', anchor: '#how-to-enable' },
      { label: 'Does the Model Matter?', anchor: '#model-choice' },
      { label: 'Where It Still Fails', anchor: '#limits' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    quickAnswerTop: {
      en: {
        question: 'How do I get reliable JSON output from a local LLM?',
        answer:
          'Use the JSON-schema setting of your serving tool and also describe the fields in the prompt. The Ollama, LM Studio and vLLM documentation describe settings that enforce a response format from a JSON schema, and the llama.cpp README converts a subset of JSON Schema into a grammar. These settings constrain structure only: PromptQuorum recommends validating values in code, and the documentation lists limits such as partial schema support, token limits and model size.',
        bullets: [
          'Prompting alone can still return unparseable output: in an Ollama-based preprint (arXiv, February 2026), the prompt-only setting with schema and example had 1,597 failed generations, which the authors attribute mainly to the Phi3 family.',
          'Ollama, llama.cpp, LM Studio and vLLM each document a JSON-schema setting that constrains generation.',
          'The same preprint counted 18 complete failures when a schema in `format` was combined with a schema and example in the prompt.',
          'Documented limits: llama.cpp supports a subset of JSON Schema, LM Studio cautions about models below 7B parameters, and valid structure can still hold wrong values.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama, llama.cpp, LM Studio and vLLM each document JSON-schema-constrained generation as their way to enforce structured output',
          'One Ollama-based preprint found the fewest parsing failures when a schema in `format` was combined with a schema and example in the prompt',
          'Constrained decoding constrains structure, not meaning, so values still need validation in code',
          'Documented limits: partial JSON Schema support in llama.cpp, LM Studio\'s caution about models below 7B parameters, token limits and reasoning-model caveats in vLLM',
          'PromptQuorum tested no models and ranks none: test candidates on your own schema in the runtime you will deploy',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama, llama.cpp, LM Studio and vLLM document JSON-schema-constrained generation as their way to enforce structured output from a local LLM, and a schema in the prompt plus validation in code still apply.' },
          { type: 'plain-terms', text: 'In plain terms: the serving tool can restrict the model to valid JSON, but PromptQuorum read no source showing that this alone makes the values correct.' },
        ],
      },
      bestApproach: {
        id: 'best-approach',
        title: 'Documented Approach: Constrained Decoding',
        content: [
          '<strong>When downstream code parses the output automatically, use the schema-constrained setting of your serving tool and also describe the fields in the prompt.</strong> The Ollama, LM Studio and vLLM documentation describe settings that enforce a response format from a JSON schema, and the llama.cpp README describes converting a subset of JSON Schema into a grammar. Whether a tool supports every schema feature you use is a separate question (see the limits below).',
          'One preprint tested this through Ollama (LLMStructBench, arXiv, submitted 16 February 2026; 22 models; five settings). The combination of a full JSON schema in `format` with a schema and example object in the prompt had the fewest complete parsing failures (18). Prompting with schema and example but no `format` parameter had 1,597, which the authors attribute mainly to the Phi3 family. Under the authors\' scoring, the prompt-only setting scored highest for 11 of the 22 models and the combination for 8, so the evidence read does not show constrained decoding replacing a clear prompt. PromptQuorum ran no tests of its own.',
          'For production pipelines, PromptQuorum suggests schema-constrained generation plus a validation step that checks values, not only syntax. For quick scripts and prototypes, a schema and an example in the prompt plus an occasional retry is a common starting point.',
        ],
      },
      constrainedDecoding: {
        id: 'constrained-decoding',
        title: 'Why Constrained Decoding Matters',
        content: [
          'Prompting a model to answer only in JSON does not remove malformed output, because the model still chooses each token itself: a stray comma, an unescaped quote or a missing closing brace breaks parsing. Constrained decoding changes the sampling step. The llama.cpp README describes grammars that "constrain model outputs", and the LM Studio documentation says that giving the endpoint a JSON schema "will cause the LLM to respond in valid JSON conforming to the schema provided". These are the tool makers\' statements; they depend on the tool supporting the schema features you use and on generation finishing before a token limit.',
          'Constrained decoding constrains structure, not meaning: the model can still put a wrong value in a correctly formatted field. The LLMStructBench abstract says that choosing the right prompting strategy especially helps smaller or less reliable models produce structurally valid output, but increases the number of semantic errors. Validate that field values make sense for your use case, not only that the JSON parses.',
        ],
      },
      whenPromptingIsEnough: {
        id: 'when-prompting-is-enough',
        title: 'When Prompting Alone Is Enough',
        content: [
          'Prompting alone can be enough when a human reviews every output before use, because a malformed response is noticed and can be regenerated, or for a throwaway script on a serving stack without a schema setting. Even then, include a schema and an example in the prompt: in the preprint above, the prompt-only setting with schema and example scored highest for 11 of 22 models.',
          'Switch to schema-constrained generation if malformed output causes pipeline failures, or if the output feeds an automated system with no human in the loop to catch parsing errors.',
        ],
      },
      howToEnable: {
        id: 'how-to-enable',
        title: 'How to Turn On Constrained Decoding in Ollama, llama.cpp, LM Studio and vLLM',
        content: [
          '<strong>Ollama, llama.cpp, LM Studio and vLLM each document a JSON-schema parameter for constrained generation, so a hand-written grammar is rarely needed.</strong> PromptQuorum read the documentation pages named under Sources on 23 December 2026. Pass the schema in the request, describe the expected fields in the prompt as well, and validate the parsed result in your own code.',
        ],
        items: [
          '**Ollama:** set the `format` field of the API request to a JSON schema (or `"json"` for generic JSON). The Ollama documentation says it is ideal to also pass the schema as a string in the prompt, lists lowering the temperature (for example to 0) among its tips, and says structured outputs work through the OpenAI-compatible API via `response_format`. It also states that Ollama\'s cloud currently does not support structured outputs.',
          '**llama.cpp:** the grammar README describes `-j` / `--json` with a schema on the command line (or `--grammar` / `--grammar-file` for a hand-written GBNF grammar); `llama-server` takes `json_schema` on completion endpoints and `response_format` on `/chat/completions`. The README says the schema only constrains the output and is not injected into the prompt (tool calling excepted), so describe the structure in the prompt too. It supports a subset of JSON Schema and says unsupported features are skipped silently, so inspect the generated grammar. A separate llama.cpp document describes an optional LLGuidance build in which, per that document, unsupported schemas produce an error message and no keywords are silently ignored (the same document says errors are printed to stderr and generation continues).',
          '**LM Studio:** send `response_format` with `type` set to `json_schema` and a `json_schema` object (with `name` and `schema`) to the OpenAI-compatible `/v1/chat/completions` endpoint. The documentation says GGUF models use llama.cpp grammar-based sampling and MLX models use Outlines, and that "Not all models are capable of structured output, particularly LLMs below 7B parameters". It advises checking the model card README.',
          '**vLLM:** its documentation (developer-preview docs) says vLLM generates structured outputs with xgrammar or guidance as backends. On the OpenAI-compatible server, pass `response_format` with `json_schema`, or the `structured_outputs` extra parameter (`json`, `regex`, `choice`, `grammar` or `structural_tag`). The docs say the older `guided_json` family of fields was removed in v0.12.0, and that, while not strictly necessary, it is normally better to indicate the JSON schema and how fields should be populated in the prompt.',
        ],
        codeBlock: 'curl http://localhost:11434/api/chat -d \'{\n  "model": "<model-name>",\n  "messages": [{ "role": "user", "content": "Describe Canada as JSON." }],\n  "stream": false,\n  "format": {\n    "type": "object",\n    "properties": {\n      "name": { "type": "string" },\n      "capital": { "type": "string" },\n      "languages": { "type": "array", "items": { "type": "string" } }\n    },\n    "required": ["name", "capital", "languages"]\n  },\n  "options": { "temperature": 0 }\n}\'',
        codeLanguage: 'bash',
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Does the Model Matter?',
        content: [
          '<strong>The documentation puts the constraint in the serving tool, but model choice still matters, and PromptQuorum has tested and ranked no model for this task.</strong> What the sources read say:',
        ],
        items: [
          'LM Studio\'s documentation says "Not all models are capable of structured output, particularly LLMs below 7B parameters" and points to the model card README.',
          'The LLMStructBench preprint (arXiv, submitted 16 February 2026; 22 open-weight models from 0.6B to 70B parameters, run through Ollama) says in its abstract that the choice of prompting strategy matters more than usual attributes such as model size. Its scoring favoured different settings for different models: prompt-only with schema and example for 11 models, schema in `format` plus prompt for 8, and `"json"` mode plus prompt for 3.',
          'The JSONSchemaBench paper (arXiv, version 3 of 27 February 2025) compared six constrained-decoding frameworks (Guidance, Outlines, Llamacpp, XGrammar, OpenAI, Gemini) on 10,000 real-world schemas and reports differences in speed, schema-feature coverage and output quality between them. Its code is released under the guidance-ai GitHub organisation, and Guidance is one of the six frameworks tested, so treat its ranking as coming from an interested party. The llama.cpp runs used Llama-3.1-8B-Instruct.',
          'Third-party guides name specific models for structured output. PromptQuorum did not test them and names none here: test two or three candidate models on your own schema in the runtime you will deploy.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Where Constrained Decoding Still Fails',
        content: [
          '<strong>Constrained decoding constrains structure, not completeness or correctness.</strong> Limits stated in the sources read:',
        ],
        items: [
          '**Token limit:** generation that stops at a token limit can end mid-structure. A developer write-up on DEV Community shows a schema-constrained Ollama reply cut off mid-object and advises raising `num_predict`; set a generous output limit and check that the reply parses completely.',
          '**Partial JSON Schema support:** the llama.cpp README lists nested `$ref` and `prefixItems` as broken, no `patternProperties`, `minimum` and `maximum` only for integers, patterns that must start with `^` and end with `$`, and no `uri` or `email` string formats. It also says `additionalProperties` defaults to `false`, unlike the JSON Schema specification, and that unsupported features are skipped silently. Test your schema on the tool you deploy.',
          '**Small or unsuited models:** LM Studio cautions about models below 7B parameters. Validate values in code and keep a retry path.',
          '**Reasoning models:** the vLLM documentation says that with Qwen3 Coder models and reasoning enabled, structured outputs might become disabled if the reasoning content is not parsed into the separate `reasoning` field (v0.11.2 and later), and names `--structured-outputs-config.enable_in_reasoning=True` to use both. It adds that custom grammars containing reasoning or tool-call boundary tokens may need token-level elements, while JSON schemas that constrain only the final answer are not affected.',
          '**Wrong values:** in the LLMStructBench Table III, even the setting with the fewest parsing failures (18) recorded 20,652 mistakes (value deviations or extra keys) across all tests, counted separately from missing keys or values (1,169) and parsing failures. Parsing is not the same as correct.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does constrained decoding slow down generation?',
            a: 'It can. The llama.cpp README says grammars "currently have performance gotchas" and warns that writing an optional repetition as `x? x? x?` may be extremely slow, recommending `x{0,N}`. In the JSONSchemaBench paper (Llama-3.1-8B-Instruct, llama.cpp backend), the authors report that Outlines and Llamacpp showed substantially lower throughput than generation without constraints. The size of the effect depends on the tool, the grammar and the hardware; PromptQuorum measured none of it.',
          },
          {
            q: 'Does constrained decoding guarantee the JSON values are correct, not just valid syntax?',
            a: 'No source read says so. The documentation describes enforcing a response format, and the LLMStructBench counts show wrong values and missing keys even in the setting with the fewest parsing failures. Add a separate validation step for value correctness.',
          },
          {
            q: 'Do I need a specific model to use constrained decoding, or does it work with any local model?',
            a: 'The serving tool applies the constraint, but support varies by model: LM Studio says not all models are capable of structured output, particularly below 7B parameters, and the LLMStructBench authors found that the best-scoring setting differed by model. PromptQuorum read no source that ranks models for this task and names none.',
          },
          {
            q: 'Can I define a nested or complex schema for constrained generation?',
            a: 'Often yes, with limits. The llama.cpp README converts an example schema with an array of objects, string length limits and integer bounds into a grammar, and lists unsupported or broken features: nested `$ref`, `prefixItems`, `patternProperties`, `uniqueItems`, `contains`, `not` and conditionals. Test deeply nested or conditional schemas on the tool you deploy and simplify them if needed.',
          },
          {
            q: 'How do I request JSON-schema output in Ollama?',
            a: 'Set the `format` field of the chat or generate request to your JSON schema (or to `"json"` for any valid JSON), also describe the fields in the prompt, and consider a low temperature such as 0. Parse and validate the reply in your own code, for example with a Pydantic or Zod schema as the Ollama docs show.',
          },
          {
            q: 'Does the same schema work in Ollama, llama.cpp, LM Studio and vLLM?',
            a: 'Not always. llama.cpp supports a subset of JSON Schema and skips unsupported features silently, while its optional LLGuidance build prints an error message instead, per the llama.cpp document read. vLLM lets you choose a backend (xgrammar or guidance) and documents Rust-style regex syntax for its backends. The JSONSchemaBench paper reports coverage differences between frameworks. Keep schemas simple (flat objects, arrays, enums, typed fields) and test them on the tool you deploy.',
          },
          {
            q: 'Does it work with reasoning models?',
            a: 'The vLLM documentation describes using structured outputs with reasoning models through a reasoning parser, and warns that with Qwen3 Coder models and reasoning enabled, structured outputs might become disabled unless the reasoning content is parsed into its own field. PromptQuorum read no equivalent statement for Ollama, llama.cpp or LM Studio, so test your model with thinking on and off.',
          },
          {
            q: 'What is the difference between "json" and a JSON schema in Ollama?',
            a: 'The Ollama documentation shows two settings: `"json"` for any valid JSON and a JSON schema for a specific shape. With `"json"` the request names no fields, so the prompt is the only guidance for field names; the schema setting also tells the tool which fields and types to allow.',
          },
          {
            q: 'Which runtime should I choose?',
            a: 'PromptQuorum read no source that ranks Ollama, llama.cpp, LM Studio and vLLM for structured-output reliability, and measured none. All four document a JSON-schema setting, so start with the runtime you already deploy and test your own schema, model and token limit there.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Ollama: Structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — `format`, schema examples, tips, cloud note (read on 23 December 2026)',
          '[llama.cpp: Grammars and JSON schemas](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md) — GBNF, `-j`, supported JSON Schema subset, known gaps, performance note (read on 23 December 2026)',
          '[llama.cpp: LLGuidance support](https://github.com/ggml-org/llama.cpp/blob/master/docs/llguidance.md) — optional backend, schema error behaviour (read on 23 December 2026)',
          '[LM Studio: Structured output](https://lmstudio.ai/docs/developer/openai-compat/structured-output) — `response_format`, GGUF and MLX engines, model caveat (read on 23 December 2026)',
          '[vLLM: Structured outputs](https://docs.vllm.ai/en/latest/features/structured_outputs.html) — backends, `structured_outputs`, reasoning models (developer-preview docs, read on 23 December 2026)',
          '[JSONSchemaBench (arXiv 2501.10868)](https://arxiv.org/abs/2501.10868) — six constrained-decoding frameworks on 10,000 schemas (version 3, read on 23 December 2026)',
          '[LLMStructBench (arXiv 2602.14743)](https://arxiv.org/abs/2602.14743) — 22 models, five prompting settings through Ollama (preprint, read on 23 December 2026)',
          '[DEV Community: Structured output from local LLMs (Ollama + Zod)](https://dev.to/pavelespitia/structured-output-from-local-llms-json-that-never-breaks-ollama-zod-5d09) — truncated reply example (read on 23 December 2026)',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/best-structured-json-output-local-llm-overview-hero-de.webp',
    title: 'So erhalten Sie zuverlässige strukturierte JSON-Ausgabe von einem lokalen LLM',
    seoTitle: 'Lokales LLM für strukturiertes JSON 2026 | Prompt Bites',
    metaDescription:
      'Zuverlässiges JSON aus lokalem LLM: schemabeschränktes Dekodieren in Ollama, llama.cpp, LM Studio und vLLM, dokumentierte Grenzen, wann Prompting reicht.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Entwickler, die für nachgelagertes Parsing zuverlässige maschinenlesbare Ausgaben von einem lokalen Modell benötigen',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'best-local-llm-for-sql-data-analysis', 'best-local-llm-customer-support-chatbot'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Ollama, llama.cpp, LM Studio und vLLM dokumentieren schemabeschränktes Dekodieren als ihren Weg, strukturierte Ausgabe eines lokalen LLM durchzusetzen.</strong> Eine Preprint-Studie mit 22 Modellen über Ollama fand die wenigsten Parsing-Fehler, wenn dies mit dem Schema im Prompt kombiniert wurde.',
    toc: [
      { label: 'Dokumentierter Ansatz: Beschränktes Dekodieren', anchor: '#best-approach' },
      { label: 'Warum beschränktes Dekodieren wichtig ist', anchor: '#constrained-decoding' },
      { label: 'Wann Prompting allein ausreicht', anchor: '#when-prompting-is-enough' },
      { label: 'So aktivieren Sie beschränktes Dekodieren', anchor: '#how-to-enable' },
      { label: 'Spielt das Modell eine Rolle?', anchor: '#model-choice' },
      { label: 'Wo es weiterhin scheitert', anchor: '#limits' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    quickAnswerTop: {
      de: {
        question: 'Wie erhalte ich zuverlässige JSON-Ausgabe von einem lokalen LLM?',
        answer:
          'Nutzen Sie die JSON-Schema-Einstellung Ihres Serving-Tools und beschreiben Sie die Felder zusätzlich im Prompt. Die Dokumentation von Ollama, LM Studio und vLLM beschreibt Einstellungen, die ein Antwortformat aus einem JSON-Schema durchsetzen; die llama.cpp-README wandelt eine Teilmenge von JSON Schema in eine Grammatik um. Diese Einstellungen beschränken nur die Struktur: PromptQuorum empfiehlt, Werte im Code zu validieren, und die Dokumentation nennt Grenzen wie teilweise Schema-Unterstützung, Token-Limits und Modellgröße.',
        bullets: [
          'Prompting allein kann weiterhin unparsbare Ausgaben liefern: In einem Ollama-basierten Preprint (arXiv, Februar 2026) hatte die reine Prompt-Einstellung mit Schema und Beispiel 1.597 fehlgeschlagene Generierungen, die die Autoren hauptsächlich der Phi3-Familie zuschreiben.',
          'Ollama, llama.cpp, LM Studio und vLLM dokumentieren jeweils eine JSON-Schema-Einstellung, die die Generierung beschränkt.',
          'Derselbe Preprint zählte 18 vollständige Fehlschläge, wenn ein Schema in `format` mit Schema und Beispiel im Prompt kombiniert wurde.',
          'Dokumentierte Grenzen: llama.cpp unterstützt nur eine Teilmenge von JSON Schema, LM Studio warnt vor Modellen unter 7B Parametern, und gültige Struktur kann dennoch falsche Werte enthalten.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama, llama.cpp, LM Studio und vLLM dokumentieren jeweils schemabeschränkte Generierung als ihren Weg, strukturierte Ausgabe durchzusetzen',
          'Ein Ollama-basierter Preprint fand die wenigsten Parsing-Fehler, wenn ein Schema in `format` mit Schema und Beispiel im Prompt kombiniert wurde',
          'Beschränktes Dekodieren beschränkt die Struktur, nicht die Bedeutung, daher müssen Werte weiterhin im Code validiert werden',
          'Dokumentierte Grenzen: teilweise JSON-Schema-Unterstützung in llama.cpp, die Warnung von LM Studio vor Modellen unter 7B Parametern, Token-Limits und Hinweise zu Reasoning-Modellen bei vLLM',
          'PromptQuorum hat keine Modelle getestet und reiht keines ein: Testen Sie Kandidaten mit Ihrem eigenen Schema in der Laufzeitumgebung, die Sie einsetzen',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama, llama.cpp, LM Studio und vLLM dokumentieren schemabeschränkte Generierung als ihren Weg, strukturierte Ausgabe eines lokalen LLM durchzusetzen; ein Schema im Prompt und Validierung im Code bleiben dennoch sinnvoll.' },
          { type: 'plain-terms', text: 'Einfach ausgedrückt: Das Serving-Tool kann das Modell auf gültiges JSON beschränken, aber PromptQuorum hat keine Quelle gelesen, die zeigt, dass dies allein die Werte korrekt macht.' },
        ],
      },
      bestApproach: {
        id: 'best-approach',
        title: 'Dokumentierter Ansatz: Beschränktes Dekodieren',
        content: [
          '<strong>Wenn nachgelagerter Code die Ausgabe automatisch parst, nutzen Sie die schemabeschränkte Einstellung Ihres Serving-Tools und beschreiben Sie die Felder zusätzlich im Prompt.</strong> Die Dokumentation von Ollama, LM Studio und vLLM beschreibt Einstellungen, die ein Antwortformat aus einem JSON-Schema durchsetzen, und die llama.cpp-README beschreibt die Umwandlung einer Teilmenge von JSON Schema in eine Grammatik. Ob ein Tool jede von Ihnen genutzte Schema-Funktion unterstützt, ist eine eigene Frage (siehe die Grenzen weiter unten).',
          'Ein Preprint hat dies über Ollama getestet (LLMStructBench, arXiv, eingereicht am 16. Februar 2026; 22 Modelle; fünf Einstellungen). Die Kombination aus einem vollständigen JSON-Schema in `format` und einem Schema mit Beispielobjekt im Prompt hatte die wenigsten vollständigen Parsing-Fehler (18). Prompting mit Schema und Beispiel, aber ohne `format`-Parameter, kam auf 1.597, was die Autoren hauptsächlich der Phi3-Familie zuschreiben. Nach der Bewertung der Autoren erzielte die reine Prompt-Einstellung für 11 der 22 Modelle den höchsten Wert und die Kombination für 8; die gelesene Evidenz zeigt also nicht, dass beschränktes Dekodieren einen klaren Prompt ersetzt. PromptQuorum hat keine eigenen Tests durchgeführt.',
          'Für Produktionspipelines schlägt PromptQuorum schemabeschränkte Generierung plus einen Validierungsschritt vor, der Werte prüft, nicht nur die Syntax. Für schnelle Skripte und Prototypen ist ein Schema mit Beispiel im Prompt plus gelegentliche Wiederholung ein üblicher Ausgangspunkt.',
        ],
      },
      constrainedDecoding: {
        id: 'constrained-decoding',
        title: 'Warum beschränktes Dekodieren wichtig ist',
        content: [
          'Ein Modell zu bitten, nur in JSON zu antworten, beseitigt fehlerhafte Ausgaben nicht, denn das Modell wählt jedes Token weiterhin selbst: ein überzähliges Komma, ein nicht maskiertes Anführungszeichen oder eine fehlende schließende Klammer unterbricht das Parsing. Beschränktes Dekodieren ändert den Sampling-Schritt. Die llama.cpp-README beschreibt Grammatiken, die Modellausgaben beschränken, und die LM-Studio-Dokumentation sagt, ein an den Endpunkt übergebenes JSON-Schema veranlasse das LLM, mit gültigem JSON gemäß dem Schema zu antworten. Das sind Aussagen der Tool-Hersteller; sie setzen voraus, dass das Tool die genutzten Schema-Funktionen unterstützt und die Generierung vor einem Token-Limit endet.',
          'Beschränktes Dekodieren beschränkt die Struktur, nicht die Bedeutung: Das Modell kann weiterhin einen falschen Wert in ein korrekt formatiertes Feld setzen. Laut Abstract von LLMStructBench hilft die Wahl der richtigen Prompting-Strategie vor allem kleineren oder weniger zuverlässigen Modellen, strukturell gültige Ausgaben zu erzeugen, erhöht aber die Zahl semantischer Fehler. Prüfen Sie, ob die Feldwerte für Ihren Anwendungsfall sinnvoll sind, nicht nur, ob das JSON geparst werden kann.',
        ],
      },
      whenPromptingIsEnough: {
        id: 'when-prompting-is-enough',
        title: 'Wann Prompting allein ausreicht',
        content: [
          'Prompting allein kann ausreichen, wenn ein Mensch jede Ausgabe vor der Verwendung prüft, weil eine fehlerhafte Antwort auffällt und neu generiert werden kann, oder bei einem Wegwerf-Skript auf einem Serving-Stack ohne Schema-Einstellung. Nehmen Sie auch dann ein Schema und ein Beispiel in den Prompt auf: Im genannten Preprint erzielte die reine Prompt-Einstellung mit Schema und Beispiel für 11 von 22 Modellen den höchsten Wert.',
          'Wechseln Sie zu schemabeschränkter Generierung, wenn fehlerhafte Ausgaben Pipeline-Ausfälle verursachen oder wenn die Ausgabe ohne menschliche Kontrolle in ein automatisiertes System fließt, das Parsing-Fehler abfangen müsste.',
        ],
      },
      howToEnable: {
        id: 'how-to-enable',
        title: 'So aktivieren Sie beschränktes Dekodieren in Ollama, llama.cpp, LM Studio und vLLM',
        content: [
          '<strong>Ollama, llama.cpp, LM Studio und vLLM dokumentieren jeweils einen JSON-Schema-Parameter für beschränkte Generierung, sodass Sie selten eine Grammatik von Hand schreiben müssen.</strong> PromptQuorum hat die unter Quellen genannten Dokumentationsseiten am 23. Dezember 2026 gelesen. Übergeben Sie das Schema in der Anfrage, beschreiben Sie die erwarteten Felder zusätzlich im Prompt und validieren Sie das geparste Ergebnis in Ihrem eigenen Code.',
        ],
        items: [
          '**Ollama:** Setzen Sie das Feld `format` der API-Anfrage auf ein JSON-Schema (oder auf `"json"` für beliebiges JSON). Die Ollama-Dokumentation nennt es ideal, das Schema zusätzlich als Zeichenkette im Prompt zu übergeben, führt unter ihren Tipps eine niedrigere Temperatur (etwa 0) auf und sagt, strukturierte Ausgaben funktionierten auch über die OpenAI-kompatible API mit `response_format`. Außerdem steht dort, dass Ollamas Cloud strukturierte Ausgaben derzeit nicht unterstützt.',
          '**llama.cpp:** Die Grammatik-README beschreibt `-j` / `--json` mit einem Schema auf der Kommandozeile (oder `--grammar` bzw. `--grammar-file` für eine selbst geschriebene GBNF-Grammatik); `llama-server` nimmt `json_schema` an den Completion-Endpunkten und `response_format` bei `/chat/completions` entgegen. Laut README beschränkt das Schema nur die Ausgabe und wird nicht in den Prompt eingefügt (Tool-Aufrufe ausgenommen); beschreiben Sie die Struktur daher auch im Prompt. Unterstützt wird eine Teilmenge von JSON Schema, nicht unterstützte Funktionen werden laut README stillschweigend übersprungen; prüfen Sie daher die erzeugte Grammatik. Ein separates llama.cpp-Dokument beschreibt einen optionalen LLGuidance-Build, bei dem laut diesem Dokument nicht unterstützte Schemas eine Fehlermeldung erzeugen und keine Schlüsselwörter stillschweigend ignoriert werden (dasselbe Dokument sagt, dass Fehler auf stderr ausgegeben werden und die Generierung fortgesetzt wird).',
          '**LM Studio:** Senden Sie `response_format` mit `type` gleich `json_schema` und einem `json_schema`-Objekt (mit `name` und `schema`) an den OpenAI-kompatiblen Endpunkt `/v1/chat/completions`. Laut Dokumentation nutzen GGUF-Modelle das grammatikbasierte Sampling von llama.cpp und MLX-Modelle Outlines; nicht alle Modelle beherrschten strukturierte Ausgaben, insbesondere Modelle unter 7B Parametern. Die Dokumentation rät, die README der Modellkarte zu prüfen.',
          '**vLLM:** Laut Dokumentation (Entwickler-Vorschau) erzeugt vLLM strukturierte Ausgaben mit xgrammar oder guidance als Backend. Auf dem OpenAI-kompatiblen Server übergeben Sie `response_format` mit `json_schema` oder den Zusatzparameter `structured_outputs` (`json`, `regex`, `choice`, `grammar` oder `structural_tag`). Die Dokumentation nennt die älteren `guided_json`-Felder als in v0.12.0 entfernt und sagt, es sei zwar nicht zwingend nötig, aber meist besser, das JSON-Schema und die Befüllung der Felder im Prompt anzugeben.',
        ],
        codeBlock: 'curl http://localhost:11434/api/chat -d \'{\n  "model": "<model-name>",\n  "messages": [{ "role": "user", "content": "Describe Canada as JSON." }],\n  "stream": false,\n  "format": {\n    "type": "object",\n    "properties": {\n      "name": { "type": "string" },\n      "capital": { "type": "string" },\n      "languages": { "type": "array", "items": { "type": "string" } }\n    },\n    "required": ["name", "capital", "languages"]\n  },\n  "options": { "temperature": 0 }\n}\'',
        codeLanguage: 'bash',
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Spielt das Modell eine Rolle?',
        content: [
          '<strong>Die Dokumentation legt die Beschränkung in das Serving-Tool, doch die Modellwahl bleibt relevant, und PromptQuorum hat für diese Aufgabe kein Modell getestet oder eingereiht.</strong> Was die gelesenen Quellen sagen:',
        ],
        items: [
          'Die LM-Studio-Dokumentation sagt, nicht alle Modelle könnten strukturierte Ausgaben erzeugen, insbesondere Modelle unter 7B Parametern, und verweist auf die README der Modellkarte.',
          'Der LLMStructBench-Preprint (arXiv, eingereicht am 16. Februar 2026; 22 Open-Weight-Modelle von 0,6B bis 70B Parametern, über Ollama betrieben) schreibt im Abstract, die Wahl der richtigen Prompting-Strategie sei wichtiger als übliche Merkmale wie die Modellgröße. Die Bewertung bevorzugte je nach Modell unterschiedliche Einstellungen: nur Prompt mit Schema und Beispiel bei 11 Modellen, Schema in `format` plus Prompt bei 8 und `"json"`-Modus plus Prompt bei 3.',
          'Das JSONSchemaBench-Paper (arXiv, Version 3 vom 27. Februar 2025) verglich sechs Frameworks für beschränktes Dekodieren (Guidance, Outlines, Llamacpp, XGrammar, OpenAI, Gemini) an 10.000 realen Schemas und berichtet Unterschiede bei Geschwindigkeit, Abdeckung von Schema-Funktionen und Ausgabequalität. Der Code liegt in der GitHub-Organisation guidance-ai, und Guidance ist eines der sechs getesteten Frameworks; das dortige Ranking stammt also von einer interessierten Partei. Die llama.cpp-Läufe nutzten Llama-3.1-8B-Instruct.',
          'Drittanbieter-Leitfäden nennen konkrete Modelle für strukturierte Ausgabe. PromptQuorum hat sie nicht getestet und nennt hier keines: Testen Sie zwei oder drei Kandidaten mit Ihrem eigenen Schema in der Laufzeitumgebung, die Sie einsetzen.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Wo beschränktes Dekodieren weiterhin scheitert',
        content: [
          '<strong>Beschränktes Dekodieren beschränkt die Struktur, nicht Vollständigkeit oder Korrektheit.</strong> Grenzen, die in den gelesenen Quellen genannt werden:',
        ],
        items: [
          '**Token-Limit:** Eine Generierung, die an einem Token-Limit stoppt, kann mitten in der Struktur enden. Ein Entwicklerbeitrag auf DEV Community zeigt eine schemabeschränkte Ollama-Antwort, die mitten im Objekt abbricht, und rät, `num_predict` zu erhöhen; setzen Sie ein großzügiges Ausgabelimit und prüfen Sie, ob sich die Antwort vollständig parsen lässt.',
          '**Teilweise JSON-Schema-Unterstützung:** Die llama.cpp-README führt verschachtelte `$ref` und `prefixItems` als defekt auf, kennt kein `patternProperties`, `minimum` und `maximum` nur für Ganzzahlen, Muster müssen mit `^` beginnen und mit `$` enden, und die String-Formate `uri` und `email` fehlen. Außerdem steht dort, dass `additionalProperties` standardmäßig `false` ist (anders als in der JSON-Schema-Spezifikation) und dass nicht unterstützte Funktionen stillschweigend übersprungen werden. Testen Sie Ihr Schema mit dem Tool, das Sie einsetzen.',
          '**Kleine oder ungeeignete Modelle:** LM Studio warnt vor Modellen unter 7B Parametern. Validieren Sie Werte im Code und halten Sie einen Wiederholungspfad bereit.',
          '**Reasoning-Modelle:** Laut vLLM-Dokumentation können strukturierte Ausgaben bei Qwen3-Coder-Modellen mit aktiviertem Reasoning deaktiviert werden, wenn der Reasoning-Inhalt nicht in das separate Feld `reasoning` geparst wird (ab v0.11.2); für beides zusammen nennt sie `--structured-outputs-config.enable_in_reasoning=True`. Eigene Grammatiken mit Reasoning- oder Tool-Call-Grenztoken könnten Elemente auf Token-Ebene brauchen, JSON-Schemas, die nur die endgültige Antwort beschränken, seien nicht betroffen.',
          '**Falsche Werte:** In Tabelle III von LLMStructBench verzeichnete selbst die Einstellung mit den wenigsten Parsing-Fehlern (18) über alle Tests 20.652 Fehler (abweichende Werte oder zusätzliche Schlüssel), getrennt gezählt von fehlenden Schlüsseln oder Werten (1.169) und Parsing-Fehlern. Parsbar ist nicht dasselbe wie korrekt.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Verlangsamt beschränktes Dekodieren die Generierung?',
            a: 'Es kann. Die llama.cpp-README sagt, Grammatiken hätten derzeit Performance-Fallstricke, und warnt, eine optionale Wiederholung als `x? x? x?` zu schreiben könne extrem langsam sein; empfohlen wird `x{0,N}`. Im JSONSchemaBench-Paper (Llama-3.1-8B-Instruct, llama.cpp-Backend) berichten die Autoren, dass Outlines und Llamacpp einen deutlich geringeren Durchsatz als die Generierung ohne Beschränkung zeigten. Wie groß der Effekt ist, hängt von Tool, Grammatik und Hardware ab; PromptQuorum hat nichts davon gemessen.',
          },
          {
            q: 'Garantiert beschränktes Dekodieren, dass die JSON-Werte korrekt sind, nicht nur syntaktisch gültig?',
            a: 'Keine gelesene Quelle sagt das. Die Dokumentation beschreibt das Durchsetzen eines Antwortformats, und die Zahlen von LLMStructBench zeigen falsche Werte und fehlende Schlüssel selbst bei der Einstellung mit den wenigsten Parsing-Fehlern. Fügen Sie einen separaten Validierungsschritt für die Wertkorrektheit hinzu.',
          },
          {
            q: 'Benötige ich ein bestimmtes Modell für beschränktes Dekodieren, oder funktioniert es mit jedem lokalen Modell?',
            a: 'Das Serving-Tool wendet die Beschränkung an, doch die Unterstützung variiert je nach Modell: LM Studio sagt, nicht alle Modelle beherrschten strukturierte Ausgaben, insbesondere unter 7B Parametern, und die LLMStructBench-Autoren fanden, dass die am besten bewertete Einstellung je nach Modell abwich. PromptQuorum hat keine Quelle gelesen, die Modelle für diese Aufgabe einreiht, und nennt keines.',
          },
          {
            q: 'Kann ich ein verschachteltes oder komplexes Schema für beschränkte Generierung definieren?',
            a: 'Oft ja, mit Grenzen. Die llama.cpp-README wandelt ein Beispielschema mit einem Array von Objekten, String-Längenlimits und Ganzzahl-Grenzen in eine Grammatik um und nennt nicht unterstützte oder defekte Funktionen: verschachtelte `$ref`, `prefixItems`, `patternProperties`, `uniqueItems`, `contains`, `not` und Bedingungen. Testen Sie tief verschachtelte oder bedingte Schemas mit dem Tool, das Sie einsetzen, und vereinfachen Sie sie bei Bedarf.',
          },
          {
            q: 'Wie fordere ich in Ollama eine JSON-Schema-Ausgabe an?',
            a: 'Setzen Sie das Feld `format` der Chat- oder Generate-Anfrage auf Ihr JSON-Schema (oder auf `"json"` für beliebiges gültiges JSON), beschreiben Sie die Felder zusätzlich im Prompt und erwägen Sie eine niedrige Temperatur wie 0. Parsen und validieren Sie die Antwort in Ihrem eigenen Code, etwa mit einem Pydantic- oder Zod-Schema, wie es die Ollama-Dokumentation zeigt.',
          },
          {
            q: 'Funktioniert dasselbe Schema in Ollama, llama.cpp, LM Studio und vLLM?',
            a: 'Nicht immer. llama.cpp unterstützt eine Teilmenge von JSON Schema und überspringt nicht unterstützte Funktionen stillschweigend, während der optionale LLGuidance-Build laut dem gelesenen llama.cpp-Dokument stattdessen eine Fehlermeldung ausgibt. Bei vLLM wählen Sie ein Backend (xgrammar oder guidance), und die Dokumentation nennt für diese Backends eine Regex-Syntax im Rust-Stil. Das JSONSchemaBench-Paper berichtet Unterschiede in der Abdeckung zwischen Frameworks. Halten Sie Schemas einfach (flache Objekte, Arrays, Aufzählungen, typisierte Felder) und testen Sie sie mit dem Tool, das Sie einsetzen.',
          },
          {
            q: 'Funktioniert es mit Reasoning-Modellen?',
            a: 'Die vLLM-Dokumentation beschreibt die Nutzung strukturierter Ausgaben mit Reasoning-Modellen über einen Reasoning-Parser und warnt, dass bei Qwen3-Coder-Modellen mit aktiviertem Reasoning strukturierte Ausgaben deaktiviert werden können, sofern der Reasoning-Inhalt nicht in ein eigenes Feld geparst wird. Für Ollama, llama.cpp und LM Studio hat PromptQuorum keine entsprechende Aussage gelesen; testen Sie Ihr Modell daher mit und ohne Denkmodus.',
          },
          {
            q: 'Was ist der Unterschied zwischen "json" und einem JSON-Schema in Ollama?',
            a: 'Die Ollama-Dokumentation zeigt zwei Einstellungen: `"json"` für beliebiges gültiges JSON und ein JSON-Schema für eine bestimmte Form. Bei `"json"` nennt die Anfrage keine Felder, sodass allein der Prompt die Feldnamen vorgibt; die Schema-Einstellung teilt dem Tool zusätzlich mit, welche Felder und Typen erlaubt sind.',
          },
          {
            q: 'Welche Laufzeitumgebung soll ich wählen?',
            a: 'PromptQuorum hat keine Quelle gelesen, die Ollama, llama.cpp, LM Studio und vLLM nach Zuverlässigkeit strukturierter Ausgabe einreiht, und nichts davon gemessen. Alle vier dokumentieren eine JSON-Schema-Einstellung; beginnen Sie daher mit der Laufzeitumgebung, die Sie ohnehin einsetzen, und testen Sie dort Ihr eigenes Schema, Ihr Modell und Ihr Token-Limit.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Ollama: Strukturierte Ausgaben](https://docs.ollama.com/capabilities/structured-outputs) — `format`, Schema-Beispiele, Tipps, Hinweis zur Cloud (gelesen am 23. Dezember 2026)',
          '[llama.cpp: Grammatiken und JSON-Schemas](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md) — GBNF, `-j`, unterstützte JSON-Schema-Teilmenge, bekannte Lücken, Performance-Hinweis (gelesen am 23. Dezember 2026)',
          '[llama.cpp: LLGuidance-Unterstützung](https://github.com/ggml-org/llama.cpp/blob/master/docs/llguidance.md) — optionales Backend, Fehlerverhalten bei Schemas (gelesen am 23. Dezember 2026)',
          '[LM Studio: Strukturierte Ausgabe](https://lmstudio.ai/docs/developer/openai-compat/structured-output) — `response_format`, GGUF- und MLX-Engines, Modellhinweis (gelesen am 23. Dezember 2026)',
          '[vLLM: Strukturierte Ausgaben](https://docs.vllm.ai/en/latest/features/structured_outputs.html) — Backends, `structured_outputs`, Reasoning-Modelle (Entwickler-Vorschau der Dokumentation, gelesen am 23. Dezember 2026)',
          '[JSONSchemaBench (arXiv 2501.10868)](https://arxiv.org/abs/2501.10868) — sechs Frameworks für beschränktes Dekodieren an 10.000 Schemas (Version 3, gelesen am 23. Dezember 2026)',
          '[LLMStructBench (arXiv 2602.14743)](https://arxiv.org/abs/2602.14743) — 22 Modelle, fünf Prompting-Einstellungen über Ollama (Preprint, gelesen am 23. Dezember 2026)',
          '[DEV Community: Structured output from local LLMs (Ollama + Zod)](https://dev.to/pavelespitia/structured-output-from-local-llms-json-that-never-breaks-ollama-zod-5d09) — Beispiel einer abgeschnittenen Antwort (gelesen am 23. Dezember 2026)',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/best-structured-json-output-local-llm-overview-hero-fr.webp',
    title: 'Comment obtenir une sortie JSON structurée fiable avec un LLM local ?',
    seoTitle: 'LLM local et sortie JSON structurée 2026 | Prompt Bites',
    metaDescription:
      'JSON fiable avec un LLM local : décodage contraint par schéma dans Ollama, llama.cpp, LM Studio et vLLM, limites documentées et cas où le prompting suffit.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Développeurs ayant besoin d\'une sortie lisible par machine fiable d\'un modèle local pour un traitement en aval',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'best-local-llm-for-sql-data-analysis', 'best-local-llm-customer-support-chatbot'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Ollama, llama.cpp, LM Studio et vLLM documentent le décodage contraint par schéma JSON comme leur moyen d\'imposer une sortie structurée à un LLM local.</strong> Un preprint testant 22 modèles via Ollama a relevé le moins d\'échecs d\'analyse lorsqu\'il était combiné au schéma dans le prompt.',
    toc: [
      { label: 'Approche documentée : le décodage contraint', anchor: '#best-approach' },
      { label: 'Pourquoi le décodage contraint compte', anchor: '#constrained-decoding' },
      { label: 'Quand le prompting seul suffit', anchor: '#when-prompting-is-enough' },
      { label: 'Comment activer le décodage contraint', anchor: '#how-to-enable' },
      { label: 'Le modèle compte-t-il ?', anchor: '#model-choice' },
      { label: 'Où il échoue encore', anchor: '#limits' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    quickAnswerTop: {
      fr: {
        question: 'Comment obtenir une sortie JSON fiable d\'un LLM local ?',
        answer:
          'Utilisez le paramètre de schéma JSON de votre outil de service et décrivez aussi les champs dans le prompt. La documentation d\'Ollama, de LM Studio et de vLLM décrit des paramètres qui imposent un format de réponse à partir d\'un schéma JSON, et le README de llama.cpp convertit un sous-ensemble de JSON Schema en grammaire. Ces paramètres ne contraignent que la structure : PromptQuorum recommande de valider les valeurs dans le code, et la documentation signale des limites comme la prise en charge partielle des schémas, les limites de tokens et la taille du modèle.',
        bullets: [
          'Le prompting seul peut encore produire une sortie inanalysable : dans un preprint basé sur Ollama (arXiv, février 2026), le réglage avec prompt seul, schéma et exemple a produit 1 597 générations échouées, que les auteurs attribuent surtout à la famille Phi3.',
          'Ollama, llama.cpp, LM Studio et vLLM documentent chacun un paramètre de schéma JSON qui contraint la génération.',
          'Le même preprint a compté 18 échecs complets lorsqu\'un schéma dans `format` était combiné à un schéma et un exemple dans le prompt.',
          'Limites documentées : llama.cpp ne prend en charge qu\'un sous-ensemble de JSON Schema, LM Studio met en garde contre les modèles de moins de 7B paramètres, et une structure valide peut contenir des valeurs fausses.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama, llama.cpp, LM Studio et vLLM documentent chacun la génération contrainte par schéma JSON comme leur moyen d\'imposer une sortie structurée',
          'Un preprint basé sur Ollama a relevé le moins d\'échecs d\'analyse lorsqu\'un schéma dans `format` était combiné à un schéma et un exemple dans le prompt',
          'Le décodage contraint contraint la structure, pas le sens : les valeurs doivent toujours être validées dans le code',
          'Limites documentées : prise en charge partielle de JSON Schema dans llama.cpp, mise en garde de LM Studio sur les modèles de moins de 7B paramètres, limites de tokens et réserves sur les modèles de raisonnement dans vLLM',
          'PromptQuorum n\'a testé aucun modèle et n\'en classe aucun : testez des candidats sur votre propre schéma dans l\'environnement que vous déploierez',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama, llama.cpp, LM Studio et vLLM documentent la génération contrainte par schéma JSON comme leur moyen d\'imposer une sortie structurée à un LLM local ; un schéma dans le prompt et une validation dans le code restent utiles.' },
          { type: 'plain-terms', text: 'En termes simples : l\'outil de service peut limiter le modèle à du JSON valide, mais PromptQuorum n\'a lu aucune source montrant que cela suffit à rendre les valeurs correctes.' },
        ],
      },
      bestApproach: {
        id: 'best-approach',
        title: 'Approche documentée : le décodage contraint',
        content: [
          '<strong>Lorsqu\'un code en aval analyse automatiquement la sortie, utilisez le paramètre contraint par schéma de votre outil de service et décrivez aussi les champs dans le prompt.</strong> La documentation d\'Ollama, de LM Studio et de vLLM décrit des paramètres qui imposent un format de réponse à partir d\'un schéma JSON, et le README de llama.cpp décrit la conversion d\'un sous-ensemble de JSON Schema en grammaire. Savoir si un outil prend en charge toutes les fonctions de schéma que vous utilisez est une autre question (voir les limites plus bas).',
          'Un preprint a testé cela via Ollama (LLMStructBench, arXiv, soumis le 16 février 2026 ; 22 modèles ; cinq réglages). La combinaison d\'un schéma JSON complet dans `format` et d\'un schéma avec objet d\'exemple dans le prompt a eu le moins d\'échecs d\'analyse complets (18). Le prompting avec schéma et exemple mais sans paramètre `format` en a eu 1 597, que les auteurs attribuent surtout à la famille Phi3. Selon la notation des auteurs, le réglage avec prompt seul a obtenu le meilleur score pour 11 des 22 modèles et la combinaison pour 8 : les éléments lus ne montrent donc pas que le décodage contraint remplace un prompt clair. PromptQuorum n\'a mené aucun test propre.',
          'Pour les pipelines de production, PromptQuorum suggère une génération contrainte par schéma associée à une étape de validation qui vérifie les valeurs, pas seulement la syntaxe. Pour les scripts rapides et les prototypes, un schéma et un exemple dans le prompt, avec une relance occasionnelle, sont un point de départ courant.',
        ],
      },
      constrainedDecoding: {
        id: 'constrained-decoding',
        title: 'Pourquoi le décodage contraint compte',
        content: [
          'Demander à un modèle de répondre uniquement en JSON n\'élimine pas les sorties mal formées, car le modèle choisit toujours lui-même chaque token : une virgule superflue, un guillemet non échappé ou une accolade fermante manquante interrompt l\'analyse. Le décodage contraint modifie l\'étape d\'échantillonnage. Le README de llama.cpp décrit des grammaires qui contraignent les sorties du modèle, et la documentation de LM Studio indique que fournir un schéma JSON au point d\'accès amène le LLM à répondre en JSON valide conforme au schéma. Ce sont des déclarations des éditeurs des outils ; elles supposent que l\'outil prenne en charge les fonctions de schéma utilisées et que la génération se termine avant une limite de tokens.',
          'Le décodage contraint contraint la structure, pas le sens : le modèle peut toujours placer une valeur erronée dans un champ correctement formaté. Selon le résumé de LLMStructBench, le choix de la bonne stratégie de prompting aide surtout les modèles plus petits ou moins fiables à produire une sortie structurellement valide, mais augmente le nombre d\'erreurs sémantiques. Vérifiez que les valeurs des champs ont du sens pour votre cas d\'usage, pas seulement que le JSON s\'analyse.',
        ],
      },
      whenPromptingIsEnough: {
        id: 'when-prompting-is-enough',
        title: 'Quand le prompting seul suffit',
        content: [
          'Le prompting seul peut suffire lorsqu\'un humain relit chaque sortie avant utilisation, car une réponse mal formée est remarquée et peut être régénérée, ou pour un script jetable sur une pile de service sans paramètre de schéma. Même dans ce cas, ajoutez un schéma et un exemple au prompt : dans le preprint ci-dessus, le réglage avec prompt seul, schéma et exemple a obtenu le meilleur score pour 11 des 22 modèles.',
          'Passez à la génération contrainte par schéma si les sorties mal formées provoquent des échecs de pipeline, ou si la sortie alimente un système automatisé sans humain pour détecter les erreurs d\'analyse.',
        ],
      },
      howToEnable: {
        id: 'how-to-enable',
        title: 'Comment activer le décodage contraint dans Ollama, llama.cpp, LM Studio et vLLM',
        content: [
          '<strong>Ollama, llama.cpp, LM Studio et vLLM documentent chacun un paramètre de schéma JSON pour la génération contrainte, de sorte que vous avez rarement besoin d\'écrire une grammaire à la main.</strong> PromptQuorum a lu les pages de documentation citées dans les Sources le 23 décembre 2026. Transmettez le schéma dans la requête, décrivez aussi les champs attendus dans le prompt et validez le résultat analysé dans votre propre code.',
        ],
        items: [
          '**Ollama :** définissez le champ `format` de la requête d\'API sur un schéma JSON (ou sur `"json"` pour un JSON quelconque). La documentation d\'Ollama juge idéal de transmettre aussi le schéma sous forme de chaîne dans le prompt, range une température plus basse (par exemple 0) parmi ses conseils et indique que les sorties structurées fonctionnent aussi via l\'API compatible OpenAI avec `response_format`. Elle précise également que le cloud d\'Ollama ne prend actuellement pas en charge les sorties structurées.',
          '**llama.cpp :** le README sur les grammaires décrit `-j` / `--json` avec un schéma en ligne de commande (ou `--grammar` / `--grammar-file` pour une grammaire GBNF écrite à la main) ; `llama-server` accepte `json_schema` sur les points d\'accès de complétion et `response_format` sur `/chat/completions`. Selon le README, le schéma ne fait que contraindre la sortie et n\'est pas injecté dans le prompt (hors appel d\'outils) : décrivez donc aussi la structure dans le prompt. Un sous-ensemble de JSON Schema est pris en charge et, selon le README, les fonctions non prises en charge sont ignorées silencieusement ; inspectez donc la grammaire générée. Un document distinct de llama.cpp décrit une compilation LLGuidance facultative dans laquelle, selon ce document, les schémas non pris en charge produisent un message d\'erreur et aucun mot-clé n\'est ignoré silencieusement (le même document indique que les erreurs sont affichées sur stderr et que la génération se poursuit).',
          '**LM Studio :** envoyez `response_format` avec `type` défini sur `json_schema` et un objet `json_schema` (avec `name` et `schema`) au point d\'accès compatible OpenAI `/v1/chat/completions`. Selon la documentation, les modèles GGUF utilisent l\'échantillonnage par grammaire de llama.cpp et les modèles MLX utilisent Outlines ; tous les modèles ne gèrent pas la sortie structurée, en particulier ceux de moins de 7B paramètres. La documentation conseille de consulter le README de la fiche du modèle.',
          '**vLLM :** selon sa documentation (documentation en préversion développeur), vLLM génère des sorties structurées avec xgrammar ou guidance comme backends. Sur le serveur compatible OpenAI, transmettez `response_format` avec `json_schema`, ou le paramètre supplémentaire `structured_outputs` (`json`, `regex`, `choice`, `grammar` ou `structural_tag`). La documentation indique que les anciens champs de la famille `guided_json` ont été supprimés dans la v0.12.0 et que, sans que ce soit strictement nécessaire, il est normalement préférable d\'indiquer dans le prompt le schéma JSON et la manière de remplir les champs.',
        ],
        codeBlock: 'curl http://localhost:11434/api/chat -d \'{\n  "model": "<model-name>",\n  "messages": [{ "role": "user", "content": "Describe Canada as JSON." }],\n  "stream": false,\n  "format": {\n    "type": "object",\n    "properties": {\n      "name": { "type": "string" },\n      "capital": { "type": "string" },\n      "languages": { "type": "array", "items": { "type": "string" } }\n    },\n    "required": ["name", "capital", "languages"]\n  },\n  "options": { "temperature": 0 }\n}\'',
        codeLanguage: 'bash',
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Le modèle compte-t-il ?',
        content: [
          '<strong>La documentation place la contrainte dans l\'outil de service, mais le choix du modèle compte encore, et PromptQuorum n\'a testé ni classé aucun modèle pour cette tâche.</strong> Ce que disent les sources lues :',
        ],
        items: [
          'La documentation de LM Studio indique que tous les modèles ne gèrent pas la sortie structurée, en particulier ceux de moins de 7B paramètres, et renvoie au README de la fiche du modèle.',
          'Le preprint LLMStructBench (arXiv, soumis le 16 février 2026 ; 22 modèles à poids ouverts de 0,6B à 70B paramètres, exécutés via Ollama) écrit dans son résumé que le choix de la bonne stratégie de prompting compte plus que les attributs habituels comme la taille du modèle. Sa notation a favorisé des réglages différents selon les modèles : prompt seul avec schéma et exemple pour 11 modèles, schéma dans `format` plus prompt pour 8 et mode `"json"` plus prompt pour 3.',
          'L\'article JSONSchemaBench (arXiv, version 3 du 27 février 2025) a comparé six cadres de décodage contraint (Guidance, Outlines, Llamacpp, XGrammar, OpenAI, Gemini) sur 10 000 schémas réels et signale des différences de vitesse, de couverture des fonctions de schéma et de qualité de sortie. Son code est publié dans l\'organisation GitHub guidance-ai, et Guidance est l\'un des six cadres testés : ce classement vient donc d\'une partie intéressée. Les essais avec llama.cpp utilisaient Llama-3.1-8B-Instruct.',
          'Des guides tiers citent des modèles précis pour la sortie structurée. PromptQuorum ne les a pas testés et n\'en nomme aucun ici : testez deux ou trois modèles candidats sur votre propre schéma dans l\'environnement que vous déploierez.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Où le décodage contraint échoue encore',
        content: [
          '<strong>Le décodage contraint contraint la structure, pas l\'exhaustivité ni la justesse.</strong> Limites mentionnées dans les sources lues :',
        ],
        items: [
          '**Limite de tokens :** une génération qui s\'arrête à une limite de tokens peut se terminer en plein milieu de la structure. Un article de développeur sur DEV Community montre une réponse Ollama contrainte par schéma coupée en plein objet et conseille d\'augmenter `num_predict` ; fixez une limite de sortie généreuse et vérifiez que la réponse s\'analyse en entier.',
          '**Prise en charge partielle de JSON Schema :** le README de llama.cpp indique que les `$ref` imbriqués et `prefixItems` sont défectueux, qu\'il n\'y a pas de `patternProperties`, que `minimum` et `maximum` ne valent que pour les entiers, que les motifs doivent commencer par `^` et finir par `$`, et que les formats de chaîne `uri` et `email` manquent. Il précise aussi que `additionalProperties` vaut `false` par défaut, contrairement à la spécification JSON Schema, et que les fonctions non prises en charge sont ignorées silencieusement. Testez votre schéma sur l\'outil que vous déployez.',
          '**Petits modèles ou modèles inadaptés :** LM Studio met en garde contre les modèles de moins de 7B paramètres. Validez les valeurs dans le code et prévoyez une relance.',
          '**Modèles de raisonnement :** selon la documentation de vLLM, avec les modèles Qwen3 Coder et le raisonnement activé, les sorties structurées peuvent être désactivées si le contenu de raisonnement n\'est pas analysé dans le champ séparé `reasoning` (v0.11.2 et suivantes) ; elle cite `--structured-outputs-config.enable_in_reasoning=True` pour utiliser les deux. Des grammaires personnalisées contenant des jetons de frontière de raisonnement ou d\'appel d\'outil peuvent exiger des éléments au niveau des tokens, tandis que les schémas JSON qui ne contraignent que la réponse finale ne sont pas concernés.',
          '**Valeurs fausses :** dans le tableau III de LLMStructBench, même le réglage avec le moins d\'échecs d\'analyse (18) a enregistré 20 652 erreurs (valeurs divergentes ou clés en trop) sur l\'ensemble des tests, comptées séparément des clés ou valeurs manquantes (1 169) et des échecs d\'analyse. Analysable ne veut pas dire correct.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Le décodage contraint ralentit-il la génération ?',
            a: 'Il peut le faire. Le README de llama.cpp indique que les grammaires ont actuellement des pièges de performance et avertit qu\'écrire une répétition optionnelle sous la forme `x? x? x?` peut être extrêmement lent, en recommandant `x{0,N}`. Dans l\'article JSONSchemaBench (Llama-3.1-8B-Instruct, backend llama.cpp), les auteurs rapportent qu\'Outlines et Llamacpp affichaient un débit nettement inférieur à la génération sans contrainte. L\'ampleur de l\'effet dépend de l\'outil, de la grammaire et du matériel ; PromptQuorum n\'a rien mesuré.',
          },
          {
            q: 'Le décodage contraint garantit-il que les valeurs JSON sont correctes, pas seulement syntaxiquement valides ?',
            a: 'Aucune source lue ne l\'affirme. La documentation décrit l\'application d\'un format de réponse, et les chiffres de LLMStructBench montrent des valeurs fausses et des clés manquantes même avec le réglage ayant le moins d\'échecs d\'analyse. Ajoutez une étape de validation distincte pour la justesse des valeurs.',
          },
          {
            q: 'Ai-je besoin d\'un modèle spécifique pour utiliser le décodage contraint, ou fonctionne-t-il avec n\'importe quel modèle local ?',
            a: 'L\'outil de service applique la contrainte, mais la prise en charge varie selon les modèles : LM Studio indique que tous les modèles ne gèrent pas la sortie structurée, en particulier ceux de moins de 7B paramètres, et les auteurs de LLMStructBench ont constaté que le réglage le mieux noté différait selon le modèle. PromptQuorum n\'a lu aucune source classant les modèles pour cette tâche et n\'en nomme aucun.',
          },
          {
            q: 'Puis-je définir un schéma imbriqué ou complexe pour la génération contrainte ?',
            a: 'Souvent oui, avec des limites. Le README de llama.cpp convertit en grammaire un schéma d\'exemple avec un tableau d\'objets, des longueurs de chaîne limitées et des bornes entières, et énumère des fonctions non prises en charge ou défectueuses : `$ref` imbriqués, `prefixItems`, `patternProperties`, `uniqueItems`, `contains`, `not` et conditions. Testez les schémas très imbriqués ou conditionnels sur l\'outil que vous déployez et simplifiez-les si nécessaire.',
          },
          {
            q: 'Comment demander une sortie conforme à un schéma JSON dans Ollama ?',
            a: 'Définissez le champ `format` de la requête chat ou generate sur votre schéma JSON (ou sur `"json"` pour tout JSON valide), décrivez aussi les champs dans le prompt et envisagez une température basse, par exemple 0. Analysez et validez la réponse dans votre propre code, par exemple avec un schéma Pydantic ou Zod comme dans la documentation d\'Ollama.',
          },
          {
            q: 'Le même schéma fonctionne-t-il dans Ollama, llama.cpp, LM Studio et vLLM ?',
            a: 'Pas toujours. llama.cpp prend en charge un sous-ensemble de JSON Schema et ignore silencieusement les fonctions non prises en charge, alors que sa compilation LLGuidance facultative affiche plutôt un message d\'erreur, selon le document llama.cpp lu. Avec vLLM, vous choisissez un backend (xgrammar ou guidance) et la documentation indique une syntaxe d\'expressions régulières de type Rust pour ses backends. L\'article JSONSchemaBench signale des différences de couverture entre cadres. Gardez des schémas simples (objets plats, tableaux, énumérations, champs typés) et testez-les sur l\'outil que vous déployez.',
          },
          {
            q: 'Cela fonctionne-t-il avec les modèles de raisonnement ?',
            a: 'La documentation de vLLM décrit l\'utilisation des sorties structurées avec des modèles de raisonnement via un analyseur de raisonnement, et avertit qu\'avec les modèles Qwen3 Coder et le raisonnement activé, les sorties structurées peuvent être désactivées si le contenu de raisonnement n\'est pas analysé dans son propre champ. PromptQuorum n\'a lu aucune déclaration équivalente pour Ollama, llama.cpp ou LM Studio : testez donc votre modèle avec et sans mode réflexion.',
          },
          {
            q: 'Quelle est la différence entre "json" et un schéma JSON dans Ollama ?',
            a: 'La documentation d\'Ollama présente deux réglages : `"json"` pour tout JSON valide et un schéma JSON pour une forme précise. Avec `"json"`, la requête ne nomme aucun champ : seul le prompt guide les noms de champs ; le réglage par schéma indique en plus à l\'outil quels champs et types autoriser.',
          },
          {
            q: 'Quel environnement d\'exécution choisir ?',
            a: 'PromptQuorum n\'a lu aucune source qui classe Ollama, llama.cpp, LM Studio et vLLM selon la fiabilité de la sortie structurée, et n\'a rien mesuré. Les quatre documentent un paramètre de schéma JSON : commencez donc par l\'environnement que vous déployez déjà et testez-y votre propre schéma, votre modèle et votre limite de tokens.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Ollama : sorties structurées](https://docs.ollama.com/capabilities/structured-outputs) — `format`, exemples de schémas, conseils, note sur le cloud (lu le 23 décembre 2026)',
          '[llama.cpp : grammaires et schémas JSON](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md) — GBNF, `-j`, sous-ensemble de JSON Schema pris en charge, lacunes connues, note de performance (lu le 23 décembre 2026)',
          '[llama.cpp : prise en charge de LLGuidance](https://github.com/ggml-org/llama.cpp/blob/master/docs/llguidance.md) — backend facultatif, comportement en cas d\'erreur de schéma (lu le 23 décembre 2026)',
          '[LM Studio : sortie structurée](https://lmstudio.ai/docs/developer/openai-compat/structured-output) — `response_format`, moteurs GGUF et MLX, précaution sur les modèles (lu le 23 décembre 2026)',
          '[vLLM : sorties structurées](https://docs.vllm.ai/en/latest/features/structured_outputs.html) — backends, `structured_outputs`, modèles de raisonnement (documentation en préversion développeur, lu le 23 décembre 2026)',
          '[JSONSchemaBench (arXiv 2501.10868)](https://arxiv.org/abs/2501.10868) — six cadres de décodage contraint sur 10 000 schémas (version 3, lu le 23 décembre 2026)',
          '[LLMStructBench (arXiv 2602.14743)](https://arxiv.org/abs/2602.14743) — 22 modèles, cinq réglages de prompting via Ollama (preprint, lu le 23 décembre 2026)',
          '[DEV Community : Structured output from local LLMs (Ollama + Zod)](https://dev.to/pavelespitia/structured-output-from-local-llms-json-that-never-breaks-ollama-zod-5d09) — exemple de réponse tronquée (lu le 23 décembre 2026)',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/best-structured-json-output-local-llm-overview-hero-ja.webp',
    title: 'ローカルLLMで安定したJSON出力を得るには？',
    seoTitle: 'ローカルLLMでJSON出力を安定させる方法 2026',
    metaDescription:
      'ローカルLLMから安定したJSONを得る方法。Ollama・llama.cpp・LM Studio・vLLMのスキーマ制約付きデコーディング、文書化された制限、プロンプトで足りる場合を解説。',
    publishDate: '2026-07-14',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: '後段の処理で機械可読な出力をローカルモデルから安定して得たい開発者',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'best-local-llm-for-sql-data-analysis', 'best-local-llm-customer-support-chatbot'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Ollama、llama.cpp、LM Studio、vLLMは、ローカルLLMに構造化出力を守らせる手段として、JSONスキーマによる制約付きデコーディングを文書化しています。</strong>Ollama経由で22モデルを試したプレプリントでは、プロンプト内のスキーマと併用した設定で解析失敗が最も少なくなりました。',
    toc: [
      { label: '文書化されている方法：制約付きデコーディング', anchor: '#best-approach' },
      { label: '制約付きデコーディングが重要な理由', anchor: '#constrained-decoding' },
      { label: 'プロンプトだけで足りる場合', anchor: '#when-prompting-is-enough' },
      { label: '制約付きデコーディングを有効にする方法', anchor: '#how-to-enable' },
      { label: 'モデルの選択は重要か', anchor: '#model-choice' },
      { label: 'それでも失敗する場面', anchor: '#limits' },
      { label: 'よくある質問', anchor: '#faq' },
    ],
    quickAnswerTop: {
      ja: {
        question: 'ローカルLLMから安定したJSON出力を得るには？',
        answer:
          '使用しているサービング用ツールのJSONスキーマ設定を使い、プロンプトにもフィールドの説明を書いてください。Ollama、LM Studio、vLLMのドキュメントにはJSONスキーマから応答形式を強制する設定があり、llama.cppのREADMEにはJSON Schemaの一部を文法に変換する仕組みが載っています。これらが制約するのは構造だけです。PromptQuorumは値をコードで検証することを勧めており、ドキュメントにはスキーマの部分対応、トークン上限、モデルサイズといった制限が記載されています。',
        bullets: [
          'プロンプトだけでは解析できない出力が残ることがあります。Ollamaを使ったプレプリント（arXiv、2026年2月）では、スキーマと例を入れたプロンプトのみの設定で1,597件の生成失敗があり、著者はこれを主にPhi3ファミリーによるものとしています。',
          'Ollama、llama.cpp、LM Studio、vLLMはいずれも、生成を制約するJSONスキーマ設定を文書化しています。',
          '同じプレプリントでは、`format`のスキーマとプロンプト内のスキーマ・例を併用した設定での完全な失敗は18件でした。',
          '文書化されている制限:llama.cppはJSON Schemaの一部のみ対応、LM Studioは7Bパラメータ未満のモデルに注意を促しており、構造が正しくても値が間違うことがあります。',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama、llama.cpp、LM Studio、vLLMはいずれも、構造化出力を守らせる手段としてJSONスキーマによる制約付き生成を文書化している',
          'Ollamaを使ったあるプレプリントでは、`format`のスキーマとプロンプト内のスキーマ・例を併用した設定で解析失敗が最も少なかった',
          '制約付きデコーディングが制約するのは構造であって意味ではないため、値はコードで検証する必要がある',
          '文書化されている制限:llama.cppのJSON Schema部分対応、LM Studioの7B未満モデルへの注意、トークン上限、vLLMの推論モデルに関する注意',
          'PromptQuorumはモデルを試しておらず、順位も付けていない。実際に使う実行環境で、自分のスキーマを使って候補を試すこと',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama、llama.cpp、LM Studio、vLLMは、ローカルLLMに構造化出力を守らせる手段としてJSONスキーマによる制約付き生成を文書化しており、プロンプト内のスキーマとコードでの検証は引き続き必要です。' },
          { type: 'plain-terms', text: '平たく言うと、サービング用ツールはモデルを有効なJSONに限定できますが、それだけで値が正しくなると示す情報源をPromptQuorumは読んでいません。' },
        ],
      },
      bestApproach: {
        id: 'best-approach',
        title: '文書化されている方法：制約付きデコーディング',
        content: [
          '<strong>後段のコードが出力を自動で解析する場合は、サービング用ツールのスキーマ制約付き設定を使い、プロンプトにもフィールドを説明してください。</strong>Ollama、LM Studio、vLLMのドキュメントにはJSONスキーマから応答形式を強制する設定があり、llama.cppのREADMEにはJSON Schemaの一部を文法に変換する方法が記載されています。使っているスキーマ機能をすべてツールが扱えるかどうかは別の問題です（後述の制限を参照）。',
          'あるプレプリントがOllama経由でこれを試しています（LLMStructBench、arXiv、2026年2月16日投稿、22モデル、5つの設定）。`format`に完全なJSONスキーマを指定し、プロンプトにもスキーマと例のオブジェクトを入れた組み合わせで、完全な解析失敗が最も少なくなりました（18件）。`format`パラメータなしでスキーマと例をプロンプトに入れた設定では1,597件で、著者はこれを主にPhi3ファミリーによるものとしています。著者の採点では、プロンプトのみの設定が22モデル中11モデルで最高点、組み合わせ設定が8モデルで最高点でした。したがって、読んだ範囲の根拠は、制約付きデコーディングが明確なプロンプトの代わりになることを示してはいません。PromptQuorum自身は試験を行っていません。',
          '本番のパイプラインでは、スキーマ制約付き生成に加えて、構文だけでなく値も確認する検証ステップを置くことをPromptQuorumは提案します。簡単なスクリプトや試作では、プロンプトにスキーマと例を入れ、必要に応じて再試行する方法が一般的な出発点です。',
        ],
      },
      constrainedDecoding: {
        id: 'constrained-decoding',
        title: '制約付きデコーディングが重要な理由',
        content: [
          'モデルにJSONだけで答えるよう指示しても、各トークンを選ぶのはモデル自身なので、不正な出力はなくなりません。余分なカンマ、エスケープされていない引用符、閉じ括弧の欠落があれば解析は失敗します。制約付きデコーディングはサンプリングの段階を変えます。llama.cppのREADMEは、モデル出力を制約する文法について説明しており、LM Studioのドキュメントは、エンドポイントにJSONスキーマを渡すと、LLMはスキーマに従った有効なJSONで応答するようになると述べています。これらはツール開発元の記述であり、使うスキーマ機能にツールが対応していること、生成がトークン上限の前に終わることが前提です。',
          '制約付きデコーディングが制約するのは構造であって意味ではなく、正しい形式のフィールドに誤った値が入ることはあり得ます。LLMStructBenchの要旨は、適切なプロンプト戦略を選ぶことが、特に小さいモデルや信頼性の低いモデルで構造的に有効な出力を得る助けになる一方、意味的な誤りの数が増えると述べています。JSONが解析できるかだけでなく、各フィールドの値が用途に照らして妥当かも確認してください。',
        ],
      },
      whenPromptingIsEnough: {
        id: 'when-prompting-is-enough',
        title: 'プロンプトだけで足りる場合',
        content: [
          '人間がすべての出力を使う前に確認する場合は、不正な応答に気づいて再生成できるため、プロンプトだけで足りることがあります。スキーマ設定のないサービング環境での使い捨てスクリプトも同様です。その場合でも、プロンプトにスキーマと例を入れてください。前述のプレプリントでは、スキーマと例を入れたプロンプトのみの設定が22モデル中11モデルで最高点でした。',
          '不正な出力がパイプラインの失敗を引き起こす場合や、解析エラーに気づく人がいない自動システムに出力を渡す場合は、スキーマ制約付き生成に切り替えてください。',
        ],
      },
      howToEnable: {
        id: 'how-to-enable',
        title: 'Ollama・llama.cpp・LM Studio・vLLMで制約付きデコーディングを有効にする方法',
        content: [
          '<strong>Ollama、llama.cpp、LM Studio、vLLMはいずれも制約付き生成用のJSONスキーマパラメータを文書化しているため、文法を手書きする必要はほとんどありません。</strong>PromptQuorumは、出典欄に挙げたドキュメントのページを2026年12月23日に読み取りました。リクエストにスキーマを渡し、プロンプトにも期待するフィールドを書き、解析結果は自分のコードで検証してください。',
        ],
        items: [
          '**Ollama:**APIリクエストの`format`フィールドにJSONスキーマ（任意のJSONでよければ`"json"`）を指定します。Ollamaのドキュメントは、スキーマを文字列としてプロンプトにも渡すのが望ましいとし、温度を下げる（例えば0にする）ことをヒントに挙げ、構造化出力はOpenAI互換APIの`response_format`でも使えると述べています。また、Ollamaのクラウドは現時点で構造化出力に対応していないとも記しています。',
          '**llama.cpp:**文法のREADMEには、コマンドラインでスキーマを渡す`-j` / `--json`（手書きのGBNF文法なら`--grammar` / `--grammar-file`）が載っており、`llama-server`は補完エンドポイントでは`json_schema`、`/chat/completions`では`response_format`を受け付けます。READMEによれば、スキーマは出力を制約するだけでプロンプトには挿入されない（ツール呼び出しを除く）ため、プロンプトにも構造を書いてください。JSON Schemaの一部のみ対応し、非対応の機能は黙って無視されると記されているので、生成された文法を確認してください。READMEには、文法の終端記号はUnicodeの全範囲に対応すると書かれており、例として`hiragana ::= [ぁ-ゟ]`が挙げられています。また、READMEのスキーマ変換例で生成される文字列用のルール`char`は、`"`、`\\`、DEL、制御文字以外の任意の文字を許可するため、日本語の文字列値も文法上は排除されません。PromptQuorumは日本語の出力を自分では試していません。別のllama.cppドキュメントには、任意でビルドできるLLGuidance版が載っており、そこでは非対応のスキーマはエラーメッセージが出力され、キーワードが黙って無視されることはないとされています（同じドキュメントには、エラーはstderrに出力され、生成は続行されるとも書かれています）。',
          '**LM Studio:**OpenAI互換の`/v1/chat/completions`エンドポイントに、`type`を`json_schema`とした`response_format`と、`json_schema`オブジェクト（`name`と`schema`を含む）を送ります。ドキュメントによれば、GGUFモデルはllama.cppの文法ベースのサンプリング、MLXモデルはOutlinesを使います。また、特に7Bパラメータ未満のLLMなど、すべてのモデルが構造化出力に対応しているわけではないとされ、モデルカードのREADMEの確認を勧めています。',
          '**vLLM:**ドキュメント（開発者プレビュー版）によれば、vLLMはxgrammarまたはguidanceをバックエンドとして構造化出力を生成します。OpenAI互換サーバーでは、`json_schema`を指定した`response_format`か、追加パラメータ`structured_outputs`（`json`、`regex`、`choice`、`grammar`、`structural_tag`）を渡します。ドキュメントには、従来の`guided_json`系のフィールドはv0.12.0で削除されたこと、厳密には必須ではないが、JSONスキーマとフィールドの埋め方をプロンプトにも示すほうが通常は良いことが書かれています。',
        ],
        codeBlock: 'curl http://localhost:11434/api/chat -d \'{\n  "model": "<model-name>",\n  "messages": [{ "role": "user", "content": "Describe Canada as JSON." }],\n  "stream": false,\n  "format": {\n    "type": "object",\n    "properties": {\n      "name": { "type": "string" },\n      "capital": { "type": "string" },\n      "languages": { "type": "array", "items": { "type": "string" } }\n    },\n    "required": ["name", "capital", "languages"]\n  },\n  "options": { "temperature": 0 }\n}\'',
        codeLanguage: 'bash',
      },
      modelChoice: {
        id: 'model-choice',
        title: 'モデルの選択は重要か',
        content: [
          '<strong>ドキュメントは制約をサービング用ツール側に置いていますが、モデルの選択は依然として重要です。PromptQuorumはこの用途でモデルを試しておらず、順位も付けていません。</strong>読んだ情報源の内容は次のとおりです。',
        ],
        items: [
          'LM Studioのドキュメントは、特に7Bパラメータ未満のLLMなど、すべてのモデルが構造化出力に対応しているわけではないと述べ、モデルカードのREADMEを参照するよう促しています。',
          'LLMStructBenchのプレプリント（arXiv、2026年2月16日投稿、0.6Bから70Bパラメータの22のオープンウェイトモデルをOllama経由で実行）は、要旨で、適切なプロンプト戦略を選ぶことはモデルサイズなどの標準的な属性より重要だと述べています。採点で優位だった設定はモデルごとに異なり、スキーマと例を入れたプロンプトのみが11モデル、`format`のスキーマとプロンプトの併用が8モデル、`"json"`モードとプロンプトの併用が3モデルでした。',
          'JSONSchemaBenchの論文（arXiv、2025年2月27日のバージョン3）は、6つの制約付きデコーディングフレームワーク（Guidance、Outlines、Llamacpp、XGrammar、OpenAI、Gemini）を実世界の1万件のスキーマで比較し、速度、スキーマ機能の対応範囲、出力品質に差があると報告しています。コードはguidance-aiのGitHub組織で公開されており、Guidanceは試験対象の6つのうちの1つなので、その順位は利害関係のある当事者によるものとして扱ってください。llama.cppの実行にはLlama-3.1-8B-Instructが使われました。',
          '第三者のガイドには、構造化出力向けの具体的なモデル名を挙げているものがあります。PromptQuorumはそれらを試しておらず、ここでは特定のモデルを挙げません。実際に使う実行環境で、自分のスキーマを使って候補を2〜3個試してください。',
        ],
      },
      limits: {
        id: 'limits',
        title: '制約付きデコーディングがそれでも失敗する場面',
        content: [
          '<strong>制約付きデコーディングが制約するのは構造であって、網羅性や正しさではありません。</strong>読んだ情報源に記載されている制限は次のとおりです。',
        ],
        items: [
          '**トークン上限：**トークン上限で止まった生成は、構造の途中で終わることがあります。DEV Communityの開発者の記事には、スキーマ制約付きのOllamaの応答がオブジェクトの途中で切れた例があり、`num_predict`を増やすよう勧めています。出力上限を十分に大きく設定し、応答が最後まで解析できることを確認してください。',
          '**JSON Schemaの部分対応：**llama.cppのREADMEには、入れ子の`$ref`と`prefixItems`は動作しない、`patternProperties`はない、`minimum`と`maximum`は整数のみ、パターンは`^`で始まり`$`で終わる必要がある、文字列フォーマットの`uri`と`email`はない、と記載されています。また、`additionalProperties`はJSON Schemaの仕様とは異なり既定で`false`であること、非対応の機能は黙って無視されることも記されています。実際に使うツールで自分のスキーマを試してください。',
          '**小さいモデルや不向きなモデル：**LM Studioは7Bパラメータ未満のモデルに注意を促しています。値はコードで検証し、再試行の経路を残してください。',
          '**推論モデル：**vLLMのドキュメントによれば、Qwen3 Coder系のモデルで推論を有効にした場合、推論内容が別の`reasoning`フィールドに解析されないと構造化出力が無効になることがあります（v0.11.2以降）。両方を使うには`--structured-outputs-config.enable_in_reasoning=True`を使うとされています。さらに、推論やツール呼び出しの境界トークンを含むカスタム文法ではトークンレベルの要素が必要になる場合があり、最終回答だけを制約するJSONスキーマは影響を受けないと書かれています。',
          '**誤った値：**LLMStructBenchの表IIIでは、解析失敗が最も少なかった設定（18件）でも、全テストで20,652件の誤り（値のずれや余分なキー）が記録されており、欠落キーまたは欠落値（1,169件）や解析失敗とは別に数えられています。解析できることは、正しいことと同じではありません。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '制約付きデコーディングは生成を遅くしますか？',
            a: '遅くなることがあります。llama.cppのREADMEは、文法には現時点で性能上の落とし穴があるとし、省略可能な繰り返しを`x? x? x?`と書くと極端に遅くなる場合があるので`x{0,N}`を使うよう勧めています。JSONSchemaBenchの論文（Llama-3.1-8B-Instruct、llama.cppバックエンド）では、OutlinesとLlamacppは制約なしの生成より大幅にスループットが低かったと著者は報告しています。影響の大きさはツール、文法、ハードウェアによって異なり、PromptQuorumは何も計測していません。',
          },
          {
            q: '制約付きデコーディングは、構文が有効なだけでなくJSONの値も正しいことを保証しますか？',
            a: '読んだ情報源にそう述べているものはありません。ドキュメントは応答形式の強制を説明しており、LLMStructBenchの件数は、解析失敗が最も少ない設定でも誤った値や欠落キーがあることを示しています。値の正しさには別の検証ステップを追加してください。',
          },
          {
            q: '制約付きデコーディングには特定のモデルが必要ですか、それともどのローカルモデルでも使えますか？',
            a: '制約を適用するのはサービング用ツールですが、対応はモデルによって異なります。LM Studioは、特に7B未満のモデルなど、すべてのモデルが構造化出力に対応しているわけではないと述べており、LLMStructBenchの著者は、最高点の設定がモデルごとに違うことを確認しています。この用途でモデルに順位を付けている情報源をPromptQuorumは読んでおらず、特定のモデルは挙げません。',
          },
          {
            q: '入れ子の複雑なスキーマを制約付き生成に使えますか？',
            a: '多くの場合は使えますが、制限があります。llama.cppのREADMEは、オブジェクトの配列、文字列長の制限、整数の範囲を含むスキーマの例を文法に変換しており、非対応または動作しない機能として、入れ子の`$ref`、`prefixItems`、`patternProperties`、`uniqueItems`、`contains`、`not`、条件分岐を挙げています。深く入れ子になったスキーマや条件付きスキーマは、使うツールで試し、必要なら単純化してください。',
          },
          {
            q: 'Ollamaでスキーマ指定のJSON出力を要求するには？',
            a: 'chatまたはgenerateリクエストの`format`フィールドにJSONスキーマ（有効なJSONなら何でもよい場合は`"json"`）を指定し、プロンプトにもフィールドを書き、0などの低い温度を検討してください。応答は、Ollamaのドキュメントが示すPydanticやZodのスキーマなどを使って、自分のコードで解析・検証します。',
          },
          {
            q: '同じスキーマがOllama、llama.cpp、LM Studio、vLLMで動きますか？',
            a: '必ずしもそうではありません。読んだllama.cppのドキュメントによれば、llama.cppはJSON Schemaの一部に対応し、非対応の機能は黙って無視しますが、任意のLLGuidance版は代わりにエラーメッセージを出力します。vLLMではバックエンド（xgrammarまたはguidance）を選べ、ドキュメントにはバックエンド向けのRust風正規表現の構文が記載されています。JSONSchemaBenchの論文は、フレームワーク間で対応範囲に差があると報告しています。スキーマは単純に（フラットなオブジェクト、配列、列挙、型付きフィールド）保ち、使うツールで試してください。',
          },
          {
            q: '推論モデルでも使えますか？',
            a: 'vLLMのドキュメントは、推論パーサーを使って推論モデルで構造化出力を使う方法を説明しており、Qwen3 Coder系のモデルで推論を有効にした場合、推論内容が専用のフィールドに解析されないと構造化出力が無効になることがあると注意しています。Ollama、llama.cpp、LM Studioについて同様の記述はPromptQuorumは読んでいないため、思考モードのオンとオフの両方でモデルを試してください。',
          },
          {
            q: 'Ollamaの"json"とJSONスキーマの違いは何ですか？',
            a: 'Ollamaのドキュメントには2つの設定が示されています。有効なJSONなら何でもよい`"json"`と、特定の形を指定するJSONスキーマです。`"json"`ではリクエストにフィールド名がなく、フィールド名の手がかりはプロンプトだけです。スキーマ設定では、許可するフィールドと型もツールに伝わります。',
          },
          {
            q: 'どの実行環境を選べばよいですか？',
            a: 'Ollama、llama.cpp、LM Studio、vLLMを構造化出力の安定性で順位付けしている情報源をPromptQuorumは読んでおらず、計測もしていません。4つとも文書化されたJSONスキーマ設定を備えているので、すでに使っている実行環境から始め、そこで自分のスキーマ、モデル、トークン上限を試してください。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Ollama: Structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — `format`、スキーマの例、ヒント、クラウドに関する注記（2026年12月23日に読み取った）',
          '[llama.cpp: Grammars and JSON schemas](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md) — GBNF、`-j`、対応するJSON Schemaの一部、既知の不足、性能に関する注記（2026年12月23日に読み取った）',
          '[llama.cpp: LLGuidance support](https://github.com/ggml-org/llama.cpp/blob/master/docs/llguidance.md) — 任意のバックエンド、スキーマエラー時の動作（2026年12月23日に読み取った）',
          '[LM Studio: Structured output](https://lmstudio.ai/docs/developer/openai-compat/structured-output) — `response_format`、GGUFとMLXのエンジン、モデルに関する注意（2026年12月23日に読み取った）',
          '[vLLM: Structured outputs](https://docs.vllm.ai/en/latest/features/structured_outputs.html) — バックエンド、`structured_outputs`、推論モデル（開発者プレビュー版のドキュメント、2026年12月23日に読み取った）',
          '[JSONSchemaBench （arXiv 2501.10868）](https://arxiv.org/abs/2501.10868) — 1万件のスキーマでの6つの制約付きデコーディングフレームワーク（バージョン3、2026年12月23日に読み取った）',
          '[LLMStructBench （arXiv 2602.14743）](https://arxiv.org/abs/2602.14743) — Ollama経由での22モデル、5つのプロンプト設定（プレプリント、2026年12月23日に読み取った）',
          '[DEV Community: Structured output from local LLMs （Ollama + Zod）](https://dev.to/pavelespitia/structured-output-from-local-llms-json-that-never-breaks-ollama-zod-5d09) — 切り詰められた応答の例（2026年12月23日に読み取った）',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/best-structured-json-output-local-llm-overview-hero-zh.webp',
    title: '本地LLM如何输出稳定的结构化JSON？',
    seoTitle: '本地LLM稳定输出结构化JSON的方法指南 2026',
    metaDescription:
      '如何从本地LLM获得稳定的JSON：Ollama、llama.cpp、LM Studio和vLLM的JSON Schema约束解码、文档记载的限制，以及仅靠提示词何时够用。',
    publishDate: '2026-07-14',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: '需要从本地模型获得稳定、可供下游程序解析的输出的开发者',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'best-local-llm-for-sql-data-analysis', 'best-local-llm-customer-support-chatbot'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Ollama、llama.cpp、LM Studio和vLLM都把基于JSON Schema的约束解码记载为让本地LLM遵守结构化输出的方式。</strong>一篇通过Ollama测试22个模型的预印本发现，与提示词中的Schema结合使用时，解析失败最少。',
    toc: [
      { label: '文档记载的方法：约束解码', anchor: '#best-approach' },
      { label: '约束解码为何重要', anchor: '#constrained-decoding' },
      { label: '仅靠提示词何时够用', anchor: '#when-prompting-is-enough' },
      { label: '如何开启约束解码', anchor: '#how-to-enable' },
      { label: '模型选择重要吗', anchor: '#model-choice' },
      { label: '它仍会在哪些地方失败', anchor: '#limits' },
      { label: '常见问题', anchor: '#faq' },
    ],
    quickAnswerTop: {
      zh: {
        question: '如何从本地LLM获得稳定的JSON输出？',
        answer:
          '使用所用服务工具的JSON Schema设置，并在提示词中同时描述各字段。Ollama、LM Studio和vLLM的文档描述了根据JSON Schema强制响应格式的设置，llama.cpp的README则把JSON Schema的一个子集转换为语法。这些设置只约束结构：PromptQuorum建议在代码中校验取值，文档也列出了Schema部分支持、token上限和模型规模等限制。',
        bullets: [
          '仅靠提示词仍可能得到无法解析的输出：在一篇基于Ollama的预印本（arXiv，2026年2月）中，仅提示词（含Schema和示例）的设置出现了1,597次生成失败，作者主要归因于Phi3系列。',
          'Ollama、llama.cpp、LM Studio和vLLM都记载了用于约束生成的JSON Schema设置。',
          '同一篇预印本统计到，将`format`中的Schema与提示词中的Schema和示例结合使用时，完全失败为18次。',
          '文档记载的限制：llama.cpp只支持JSON Schema的子集，LM Studio提醒7B参数以下的模型要谨慎，结构有效的输出里仍可能有错误的值。',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama、llama.cpp、LM Studio和vLLM都把基于JSON Schema的约束生成记载为强制结构化输出的方式',
          '一篇基于Ollama的预印本发现，将`format`中的Schema与提示词中的Schema和示例结合使用时，解析失败最少',
          '约束解码约束的是结构而不是含义，因此取值仍需在代码中校验',
          '文档记载的限制：llama.cpp对JSON Schema只部分支持，LM Studio对7B以下模型的提醒，token上限，以及vLLM中与推理模型有关的注意事项',
          'PromptQuorum没有测试任何模型，也不给模型排名：请在实际部署的运行环境中，用自己的Schema测试候选模型',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama、llama.cpp、LM Studio和vLLM把基于JSON Schema的约束生成记载为让本地LLM遵守结构化输出的方式，提示词中的Schema和代码中的校验仍然需要。' },
          { type: 'plain-terms', text: '通俗地说：服务工具可以把模型限制在有效的JSON内，但PromptQuorum没有读到任何资料表明仅凭这一点就能让取值正确。' },
        ],
      },
      bestApproach: {
        id: 'best-approach',
        title: '文档记载的方法：约束解码',
        content: [
          '<strong>当下游代码自动解析输出时，请使用服务工具的Schema约束设置，并在提示词中同时描述各字段。</strong>Ollama、LM Studio和vLLM的文档描述了根据JSON Schema强制响应格式的设置，llama.cpp的README则描述了把JSON Schema的一个子集转换为语法的做法。工具是否支持你用到的每一项Schema功能是另一个问题（见下文的限制）。',
          '一篇预印本通过Ollama测试了这一点（LLMStructBench，arXiv，2026年2月16日提交；22个模型；5种设置）。在`format`中给出完整JSON Schema，并在提示词中同时给出Schema和示例对象的组合，完全解析失败最少（18次）。在提示词中给出Schema和示例、但不使用`format`参数的设置有1,597次，作者主要归因于Phi3系列。按作者的评分，仅提示词的设置在22个模型中的11个上得分最高，组合设置在8个上得分最高，因此所读到的证据并未表明约束解码可以取代清晰的提示词。PromptQuorum没有自己做过任何测试。',
          '对于生产流水线，PromptQuorum建议采用Schema约束生成，再加上不仅检查语法、还检查取值的校验步骤。对于快速脚本和原型，在提示词中给出Schema和示例，并在需要时重试，是常见的起点。',
        ],
      },
      constrainedDecoding: {
        id: 'constrained-decoding',
        title: '约束解码为何重要',
        content: [
          '让模型只用JSON回答并不能消除格式错误的输出，因为每个token仍由模型自己选择：多余的逗号、未转义的引号或缺失的右花括号都会导致解析失败。约束解码改变的是采样这一步。llama.cpp的README描述了约束模型输出的语法，LM Studio的文档则说，向端点提供JSON Schema会让LLM以符合该Schema的有效JSON作答。这些是工具开发方的说法，前提是工具支持你用到的Schema功能，并且生成在达到token上限之前结束。',
          '约束解码约束的是结构，而不是含义：模型仍可能在格式正确的字段中写入错误的值。LLMStructBench的摘要称，选择合适的提示策略尤其有助于较小或不够可靠的模型得到结构有效的输出，但会增加语义错误的数量。请检查字段取值在你的用例中是否合理，而不只是JSON能否解析。',
        ],
      },
      whenPromptingIsEnough: {
        id: 'when-prompting-is-enough',
        title: '仅靠提示词何时够用',
        content: [
          '如果每条输出在使用前都由人工审阅，仅靠提示词也可能够用，因为格式错误的响应会被发现并可重新生成；在没有Schema设置的服务环境里运行的一次性脚本也是如此。即便如此，也请在提示词中加入Schema和示例：在上述预印本中，仅提示词（含Schema和示例）的设置在22个模型中的11个上得分最高。',
          '如果格式错误的输出会导致流水线失败，或者输出直接进入没有人来发现解析错误的自动化系统，请改用Schema约束生成。',
        ],
      },
      howToEnable: {
        id: 'how-to-enable',
        title: '如何在Ollama、llama.cpp、LM Studio和vLLM中开启约束解码',
        content: [
          '<strong>Ollama、llama.cpp、LM Studio和vLLM都记载了用于约束生成的JSON Schema参数，因此很少需要手写语法。</strong>PromptQuorum于2026年12月23日读取了“来源”中列出的文档页面。请在请求中传入Schema，在提示词中同时描述预期字段，并在自己的代码中校验解析结果。',
        ],
        items: [
          '**Ollama：**把API请求的`format`字段设为JSON Schema（若接受任意JSON，则设为`"json"`）。Ollama的文档称，最好同时把Schema作为字符串放进提示词，在其建议中列出降低温度（例如设为0），并说明结构化输出也可通过OpenAI兼容API的`response_format`使用。文档还写明，Ollama的云服务目前不支持结构化输出。',
          '**llama.cpp：**语法README描述了在命令行传入Schema的`-j` / `--json`（手写GBNF语法则用`--grammar` / `--grammar-file`）；`llama-server`在补全端点接受`json_schema`，在`/chat/completions`上接受`response_format`。README称，Schema只约束输出，不会注入提示词（工具调用除外），因此请在提示词中同时描述结构。它只支持JSON Schema的子集，并称不支持的功能会被静默跳过，所以请检查生成的语法。llama.cpp另有一份文档描述了可选的LLGuidance构建，据该文档所述，不支持的Schema会产生错误信息，不会有关键字被静默忽略（同一文档还写明，错误会输出到stderr，生成继续进行）。',
          '**LM Studio：**向OpenAI兼容的`/v1/chat/completions`端点发送`response_format`，其中`type`为`json_schema`，并带有`json_schema`对象（含`name`和`schema`）。文档称，GGUF模型使用llama.cpp基于语法的采样，MLX模型使用Outlines，并指出并非所有模型都支持结构化输出，尤其是7B参数以下的LLM。文档建议查看模型卡的README。',
          '**vLLM：**其文档（开发者预览版文档）称，vLLM以xgrammar或guidance为后端生成结构化输出。在OpenAI兼容服务器上，可传入带`json_schema`的`response_format`，或额外参数`structured_outputs`（`json`、`regex`、`choice`、`grammar`或`structural_tag`）。文档称，旧的`guided_json`系列字段已在v0.12.0中移除，并且虽非严格必需，通常最好在提示词中同时说明JSON Schema以及各字段应如何填写。',
        ],
        codeBlock: 'curl http://localhost:11434/api/chat -d \'{\n  "model": "<model-name>",\n  "messages": [{ "role": "user", "content": "Describe Canada as JSON." }],\n  "stream": false,\n  "format": {\n    "type": "object",\n    "properties": {\n      "name": { "type": "string" },\n      "capital": { "type": "string" },\n      "languages": { "type": "array", "items": { "type": "string" } }\n    },\n    "required": ["name", "capital", "languages"]\n  },\n  "options": { "temperature": 0 }\n}\'',
        codeLanguage: 'bash',
      },
      modelChoice: {
        id: 'model-choice',
        title: '模型选择重要吗',
        content: [
          '<strong>文档把约束放在服务工具一侧，但模型的选择仍然重要，而且PromptQuorum没有为这项任务测试或排名任何模型。</strong>所读来源的说法如下：',
        ],
        items: [
          'LM Studio的文档称，并非所有模型都支持结构化输出，尤其是7B参数以下的LLM，并建议查看模型卡的README。',
          'LLMStructBench预印本（arXiv，2026年2月16日提交；22个参数量从0.6B到70B的开放权重模型，通过Ollama运行）在摘要中称，选择合适的提示策略比模型规模等标准属性更重要。其评分对不同模型偏向不同设置：仅提示词（含Schema和示例）有11个模型，`format`中的Schema加提示词有8个，`"json"`模式加提示词有3个。',
          'JSONSchemaBench论文（arXiv，2025年2月27日的第3版）在1万个真实世界Schema上比较了6个约束解码框架（Guidance、Outlines、Llamacpp、XGrammar、OpenAI、Gemini），并报告了它们在速度、Schema功能覆盖和输出质量上的差异。其代码发布在guidance-ai的GitHub组织下，而Guidance是被测的6个框架之一，因此请把它的排名视为来自利益相关方。llama.cpp的运行使用了Llama-3.1-8B-Instruct。',
          '第三方指南点名了适合结构化输出的具体模型。PromptQuorum没有测试它们，这里也不点名：请在实际部署的运行环境中，用自己的Schema测试两三个候选模型。',
        ],
      },
      limits: {
        id: 'limits',
        title: '约束解码仍会失败的地方',
        content: [
          '<strong>约束解码约束的是结构，而不是完整性或正确性。</strong>所读来源中提到的限制：',
        ],
        items: [
          '**token上限：**在token上限处停止的生成可能在结构中间结束。DEV Community上的一篇开发者文章展示了一个受Schema约束的Ollama回复在对象中间被截断，并建议提高`num_predict`；请设置足够大的输出上限，并检查回复能否完整解析。',
          '**JSON Schema只部分支持：**llama.cpp的README列出：嵌套的`$ref`和`prefixItems`有问题，没有`patternProperties`，`minimum`和`maximum`只适用于整数，模式必须以`^`开头、以`$`结尾，没有`uri`和`email`字符串格式。它还称，与JSON Schema规范不同，`additionalProperties`默认为`false`，并且不支持的功能会被静默跳过。请在你部署的工具上测试自己的Schema。',
          '**小模型或不合适的模型：**LM Studio提醒7B参数以下的模型要谨慎。请在代码中校验取值，并保留重试路径。',
          '**推理模型：**vLLM文档称，对Qwen3 Coder系列模型启用推理时，如果推理内容没有被解析到单独的`reasoning`字段，结构化输出可能被禁用（v0.11.2及更高版本），并给出`--structured-outputs-config.enable_in_reasoning=True`以同时使用两者。文档还补充说，包含推理或工具调用边界token的自定义语法可能需要token级元素，而只约束最终回答的JSON Schema不受影响。',
          '**错误的取值：**在LLMStructBench的表III中，即便是解析失败最少的设置（18次），在全部测试中也记录了20,652次错误（取值偏差或多余的键），这与缺失的键或值（1,169次）和解析失败是分开统计的。能解析并不等于正确。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '约束解码会拖慢生成吗？',
            a: '可能会。llama.cpp的README称，语法目前存在性能陷阱，并警告把可选重复写成`x? x? x?`可能极其缓慢，建议改用`x{0,N}`。在JSONSchemaBench论文（Llama-3.1-8B-Instruct，llama.cpp后端）中，作者报告Outlines和Llamacpp的吞吐量明显低于不加约束的生成。影响有多大取决于工具、语法和硬件；PromptQuorum没有测量任何数据。',
          },
          {
            q: '约束解码能保证JSON的取值正确，而不只是语法有效吗？',
            a: '所读来源都没有这样说。文档描述的是强制响应格式，而LLMStructBench的统计显示，即使在解析失败最少的设置中，也有错误的取值和缺失的键。请为取值正确性另加一个校验步骤。',
          },
          {
            q: '使用约束解码需要特定模型，还是任何本地模型都行？',
            a: '约束由服务工具施加，但各模型的支持程度不同：LM Studio称并非所有模型都支持结构化输出，尤其是7B以下的模型，LLMStructBench的作者也发现得分最高的设置因模型而异。PromptQuorum没有读到为这项任务给模型排名的来源，也不点名任何模型。',
          },
          {
            q: '我能为约束生成定义嵌套的或复杂的Schema吗？',
            a: '通常可以，但有限制。llama.cpp的README把一个包含对象数组、字符串长度限制和整数范围的示例Schema转换为语法，并列出了不支持或有问题的功能：嵌套的`$ref`、`prefixItems`、`patternProperties`、`uniqueItems`、`contains`、`not`和条件。请在你部署的工具上测试深度嵌套或带条件的Schema，必要时加以简化。',
          },
          {
            q: '如何在Ollama中请求按JSON Schema输出？',
            a: '把chat或generate请求的`format`字段设为你的JSON Schema（若接受任意有效JSON，则设为`"json"`），同时在提示词中描述各字段，并考虑使用0之类的低温度。请在自己的代码中解析并校验回复，例如像Ollama文档所示那样使用Pydantic或Zod的Schema。',
          },
          {
            q: '同一个Schema能在Ollama、llama.cpp、LM Studio和vLLM中通用吗？',
            a: '不一定。据所读的llama.cpp文档，llama.cpp支持JSON Schema的子集并静默跳过不支持的功能，而它可选的LLGuidance构建则会改为输出错误信息。vLLM允许选择后端（xgrammar或guidance），并记载了其后端使用的Rust风格正则语法。JSONSchemaBench论文报告了各框架之间覆盖范围的差异。请保持Schema简单（扁平对象、数组、枚举、带类型字段），并在你部署的工具上测试。',
          },
          {
            q: '它适用于推理模型吗？',
            a: 'vLLM文档描述了通过推理解析器在推理模型上使用结构化输出，并警告说，对Qwen3 Coder系列模型启用推理时，如果推理内容没有被解析到专门的字段，结构化输出可能被禁用。PromptQuorum没有读到Ollama、llama.cpp或LM Studio的类似说明，因此请在开启和关闭思考模式两种情况下分别测试你的模型。',
          },
          {
            q: 'Ollama中的"json"与JSON Schema有什么区别？',
            a: 'Ollama文档给出两种设置：任何有效JSON都可以的`"json"`，以及指定具体形状的JSON Schema。使用`"json"`时请求中没有任何字段名，字段名只能靠提示词引导；Schema设置还会告诉工具允许哪些字段和类型。',
          },
          {
            q: '应该选择哪个运行环境？',
            a: 'PromptQuorum没有读到按结构化输出稳定性给Ollama、llama.cpp、LM Studio和vLLM排名的来源，也没有测量过。四者都记载了JSON Schema设置，所以请从你已在部署的运行环境开始，并在其中测试自己的Schema、模型和token上限。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Ollama: Structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — `format`、Schema示例、提示、云服务说明（2026年12月23日读取）',
          '[llama.cpp: Grammars and JSON schemas](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md) — GBNF、`-j`、支持的JSON Schema子集、已知缺口、性能说明（2026年12月23日读取）',
          '[llama.cpp: LLGuidance support](https://github.com/ggml-org/llama.cpp/blob/master/docs/llguidance.md) — 可选后端、Schema错误时的行为（2026年12月23日读取）',
          '[LM Studio: Structured output](https://lmstudio.ai/docs/developer/openai-compat/structured-output) — `response_format`、GGUF和MLX引擎、模型注意事项（2026年12月23日读取）',
          '[vLLM: Structured outputs](https://docs.vllm.ai/en/latest/features/structured_outputs.html) — 后端、`structured_outputs`、推理模型（开发者预览版文档，2026年12月23日读取）',
          '[JSONSchemaBench (arXiv 2501.10868)](https://arxiv.org/abs/2501.10868) — 1万个Schema上的6个约束解码框架（第3版，2026年12月23日读取）',
          '[LLMStructBench (arXiv 2602.14743)](https://arxiv.org/abs/2602.14743) — 通过Ollama测试的22个模型、5种提示设置（预印本，2026年12月23日读取）',
          '[DEV Community: Structured output from local LLMs (Ollama + Zod)](https://dev.to/pavelespitia/structured-output-from-local-llms-json-that-never-breaks-ollama-zod-5d09) — 回复被截断的示例（2026年12月23日读取）',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/best-structured-json-output-local-llm-overview-hero-es.webp',
    title: '¿Cómo conseguir una salida JSON estructurada fiable con un LLM local?',
    seoTitle: 'LLM local para JSON estructurado 2026 | Prompt Bites',
    metaDescription:
      'JSON fiable con un LLM local: decodificación restringida por esquema en Ollama, llama.cpp, LM Studio y vLLM, límites documentados y cuándo basta el prompt.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Desarrolladores que necesitan una salida legible por máquina fiable de un modelo local para procesarla después',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'best-local-llm-for-sql-data-analysis', 'best-local-llm-customer-support-chatbot'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Ollama, llama.cpp, LM Studio y vLLM documentan la decodificación restringida por esquema JSON como su forma de imponer una salida estructurada a un LLM local.</strong> Un preprint que probó 22 modelos con Ollama halló menos fallos de análisis al combinarla con el esquema en el prompt.',
    toc: [
      { label: 'Enfoque documentado: decodificación restringida', anchor: '#best-approach' },
      { label: 'Por qué importa la decodificación restringida', anchor: '#constrained-decoding' },
      { label: 'Cuándo basta con el prompt', anchor: '#when-prompting-is-enough' },
      { label: 'Cómo activar la decodificación restringida', anchor: '#how-to-enable' },
      { label: '¿Importa el modelo?', anchor: '#model-choice' },
      { label: 'Dónde sigue fallando', anchor: '#limits' },
      { label: 'Preguntas frecuentes', anchor: '#faq' },
    ],
    quickAnswerTop: {
      es: {
        question: '¿Cómo consigo una salida JSON fiable de un LLM local?',
        answer:
          'Usa el ajuste de esquema JSON de tu herramienta de servicio y describe también los campos en el prompt. La documentación de Ollama, LM Studio y vLLM describe ajustes que imponen un formato de respuesta a partir de un esquema JSON, y el README de llama.cpp convierte un subconjunto de JSON Schema en una gramática. Estos ajustes solo restringen la estructura: PromptQuorum recomienda validar los valores en el código, y la documentación enumera límites como la compatibilidad parcial con esquemas, los límites de tokens y el tamaño del modelo.',
        bullets: [
          'El prompt por sí solo aún puede devolver una salida que no se puede analizar: en un preprint basado en Ollama (arXiv, febrero de 2026), el ajuste solo con prompt, esquema y ejemplo tuvo 1.597 generaciones fallidas, que los autores atribuyen sobre todo a la familia Phi3.',
          'Ollama, llama.cpp, LM Studio y vLLM documentan cada uno un ajuste de esquema JSON que restringe la generación.',
          'El mismo preprint contó 18 fallos completos cuando se combinó un esquema en `format` con un esquema y un ejemplo en el prompt.',
          'Límites documentados: llama.cpp solo admite un subconjunto de JSON Schema, LM Studio advierte sobre los modelos de menos de 7B parámetros, y una estructura válida puede contener valores erróneos.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama, llama.cpp, LM Studio y vLLM documentan cada uno la generación restringida por esquema JSON como su forma de imponer una salida estructurada',
          'Un preprint basado en Ollama halló menos fallos de análisis al combinar un esquema en `format` con un esquema y un ejemplo en el prompt',
          'La decodificación restringida restringe la estructura, no el significado, así que los valores siguen necesitando validación en el código',
          'Límites documentados: compatibilidad parcial con JSON Schema en llama.cpp, la advertencia de LM Studio sobre modelos de menos de 7B parámetros, límites de tokens y salvedades sobre modelos de razonamiento en vLLM',
          'PromptQuorum no probó ningún modelo y no clasifica ninguno: prueba candidatos con tu propio esquema en el entorno que vayas a desplegar',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama, llama.cpp, LM Studio y vLLM documentan la generación restringida por esquema JSON como su forma de imponer una salida estructurada a un LLM local, y un esquema en el prompt más la validación en el código siguen siendo necesarios.' },
          { type: 'plain-terms', text: 'En pocas palabras: la herramienta de servicio puede limitar el modelo a JSON válido, pero PromptQuorum no leyó ninguna fuente que demuestre que eso basta por sí solo para que los valores sean correctos.' },
        ],
      },
      bestApproach: {
        id: 'best-approach',
        title: 'Enfoque documentado: decodificación restringida',
        content: [
          '<strong>Cuando el código posterior analiza la salida automáticamente, usa el ajuste restringido por esquema de tu herramienta de servicio y describe también los campos en el prompt.</strong> La documentación de Ollama, LM Studio y vLLM describe ajustes que imponen un formato de respuesta a partir de un esquema JSON, y el README de llama.cpp describe la conversión de un subconjunto de JSON Schema en una gramática. Si una herramienta admite todas las funciones de esquema que usas es otra cuestión (véanse los límites más abajo).',
          'Un preprint probó esto con Ollama (LLMStructBench, arXiv, enviado el 16 de febrero de 2026; 22 modelos; cinco ajustes). La combinación de un esquema JSON completo en `format` con un esquema y un objeto de ejemplo en el prompt tuvo los menos fallos de análisis completos (18). El prompt con esquema y ejemplo pero sin el parámetro `format` tuvo 1.597, que los autores atribuyen sobre todo a la familia Phi3. Según la puntuación de los autores, el ajuste solo con prompt obtuvo la nota más alta en 11 de los 22 modelos y la combinación en 8, de modo que la evidencia leída no muestra que la decodificación restringida sustituya a un prompt claro. PromptQuorum no realizó pruebas propias.',
          'Para pipelines de producción, PromptQuorum sugiere generación restringida por esquema más un paso de validación que compruebe los valores, no solo la sintaxis. Para scripts rápidos y prototipos, un esquema y un ejemplo en el prompt más algún reintento ocasional es un punto de partida habitual.',
        ],
      },
      constrainedDecoding: {
        id: 'constrained-decoding',
        title: 'Por qué importa la decodificación restringida',
        content: [
          'Pedirle a un modelo que responda solo en JSON no elimina la salida mal formada, porque el modelo sigue eligiendo cada token por sí mismo: una coma de más, una comilla sin escapar o una llave de cierre que falta rompen el análisis. La decodificación restringida cambia el paso de muestreo. El README de llama.cpp describe gramáticas que restringen las salidas del modelo, y la documentación de LM Studio dice que dar al endpoint un esquema JSON hace que el LLM responda con JSON válido conforme al esquema proporcionado. Son afirmaciones de los creadores de las herramientas; dependen de que la herramienta admita las funciones de esquema que usas y de que la generación termine antes de un límite de tokens.',
          'La decodificación restringida restringe la estructura, no el significado: el modelo todavía puede poner un valor erróneo en un campo con el formato correcto. El resumen de LLMStructBench dice que elegir la estrategia de prompt adecuada ayuda sobre todo a los modelos más pequeños o menos fiables a producir una salida estructuralmente válida, pero aumenta el número de errores semánticos. Comprueba que los valores de los campos tengan sentido para tu caso de uso, no solo que el JSON se analice.',
        ],
      },
      whenPromptingIsEnough: {
        id: 'when-prompting-is-enough',
        title: 'Cuándo basta con el prompt',
        content: [
          'El prompt por sí solo puede bastar cuando una persona revisa cada salida antes de usarla, porque una respuesta mal formada se nota y se puede regenerar, o en un script desechable sobre una pila de servicio sin ajuste de esquema. Incluso entonces, añade un esquema y un ejemplo al prompt: en el preprint anterior, el ajuste solo con prompt, esquema y ejemplo obtuvo la nota más alta en 11 de 22 modelos.',
          'Cambia a la generación restringida por esquema si la salida mal formada provoca fallos en el pipeline, o si la salida alimenta un sistema automatizado sin nadie que detecte los errores de análisis.',
        ],
      },
      howToEnable: {
        id: 'how-to-enable',
        title: 'Cómo activar la decodificación restringida en Ollama, llama.cpp, LM Studio y vLLM',
        content: [
          '<strong>Ollama, llama.cpp, LM Studio y vLLM documentan cada uno un parámetro de esquema JSON para la generación restringida, así que rara vez hace falta escribir una gramática a mano.</strong> PromptQuorum leyó las páginas de documentación indicadas en Fuentes el 23 de diciembre de 2026. Pasa el esquema en la solicitud, describe también los campos esperados en el prompt y valida el resultado analizado en tu propio código.',
        ],
        items: [
          '**Ollama:** define el campo `format` de la solicitud de API con un esquema JSON (o con `"json"` para JSON genérico). La documentación de Ollama dice que lo ideal es pasar también el esquema como cadena en el prompt, incluye bajar la temperatura (por ejemplo a 0) entre sus consejos y afirma que las salidas estructuradas funcionan a través de la API compatible con OpenAI mediante `response_format`. También indica que la nube de Ollama no admite por ahora las salidas estructuradas.',
          '**llama.cpp:** el README de gramáticas describe `-j` / `--json` con un esquema en la línea de comandos (o `--grammar` / `--grammar-file` para una gramática GBNF escrita a mano); `llama-server` acepta `json_schema` en los endpoints de completado y `response_format` en `/chat/completions`. El README dice que el esquema solo restringe la salida y no se inyecta en el prompt (salvo en las llamadas a herramientas), así que describe también la estructura en el prompt. Admite un subconjunto de JSON Schema y dice que las funciones no admitidas se omiten en silencio, por lo que conviene inspeccionar la gramática generada. Otro documento de llama.cpp describe una compilación opcional con LLGuidance en la que, según ese documento, los esquemas no admitidos producen un mensaje de error y no se ignora ninguna palabra clave en silencio (el mismo documento indica que los errores se imprimen en stderr y la generación continúa).',
          '**LM Studio:** envía `response_format` con `type` igual a `json_schema` y un objeto `json_schema` (con `name` y `schema`) al endpoint compatible con OpenAI `/v1/chat/completions`. La documentación dice que los modelos GGUF usan el muestreo basado en gramáticas de llama.cpp y los modelos MLX usan Outlines, y que no todos los modelos son capaces de producir salida estructurada, en particular los LLM de menos de 7B parámetros. Aconseja consultar el README de la ficha del modelo.',
          '**vLLM:** su documentación (documentación en vista previa para desarrolladores) dice que vLLM genera salidas estructuradas con xgrammar o guidance como backends. En el servidor compatible con OpenAI, pasa `response_format` con `json_schema`, o el parámetro adicional `structured_outputs` (`json`, `regex`, `choice`, `grammar` o `structural_tag`). La documentación dice que la familia de campos `guided_json` se eliminó en la v0.12.0 y que, aunque no es estrictamente necesario, normalmente es mejor indicar en el prompt el esquema JSON y cómo deben rellenarse los campos.',
        ],
        codeBlock: 'curl http://localhost:11434/api/chat -d \'{\n  "model": "<model-name>",\n  "messages": [{ "role": "user", "content": "Describe Canada as JSON." }],\n  "stream": false,\n  "format": {\n    "type": "object",\n    "properties": {\n      "name": { "type": "string" },\n      "capital": { "type": "string" },\n      "languages": { "type": "array", "items": { "type": "string" } }\n    },\n    "required": ["name", "capital", "languages"]\n  },\n  "options": { "temperature": 0 }\n}\'',
        codeLanguage: 'bash',
      },
      modelChoice: {
        id: 'model-choice',
        title: '¿Importa el modelo?',
        content: [
          '<strong>La documentación pone la restricción en la herramienta de servicio, pero la elección del modelo sigue importando, y PromptQuorum no ha probado ni clasificado ningún modelo para esta tarea.</strong> Lo que dicen las fuentes leídas:',
        ],
        items: [
          'La documentación de LM Studio dice que no todos los modelos son capaces de producir salida estructurada, en particular los LLM de menos de 7B parámetros, y remite al README de la ficha del modelo.',
          'El preprint LLMStructBench (arXiv, enviado el 16 de febrero de 2026; 22 modelos de pesos abiertos de 0,6B a 70B parámetros, ejecutados con Ollama) dice en su resumen que elegir la estrategia de prompt adecuada es más importante que atributos habituales como el tamaño del modelo. Su puntuación favoreció ajustes distintos según el modelo: solo prompt con esquema y ejemplo en 11 modelos, esquema en `format` más prompt en 8 y modo `"json"` más prompt en 3.',
          'El artículo JSONSchemaBench (arXiv, versión 3 del 27 de febrero de 2025) comparó seis marcos de decodificación restringida (Guidance, Outlines, Llamacpp, XGrammar, OpenAI, Gemini) con 10.000 esquemas reales e informa de diferencias de velocidad, de cobertura de funciones de esquema y de calidad de salida. Su código se publica en la organización guidance-ai de GitHub, y Guidance es uno de los seis marcos probados, por lo que su clasificación procede de una parte interesada. Las ejecuciones con llama.cpp usaron Llama-3.1-8B-Instruct.',
          'Guías de terceros citan modelos concretos para la salida estructurada. PromptQuorum no los probó y no nombra ninguno aquí: prueba dos o tres modelos candidatos con tu propio esquema en el entorno que vayas a desplegar.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Dónde sigue fallando la decodificación restringida',
        content: [
          '<strong>La decodificación restringida restringe la estructura, no la exhaustividad ni la corrección.</strong> Límites indicados en las fuentes leídas:',
        ],
        items: [
          '**Límite de tokens:** una generación que se detiene en un límite de tokens puede terminar a mitad de la estructura. Un artículo de un desarrollador en DEV Community muestra una respuesta de Ollama restringida por esquema cortada a mitad de un objeto y aconseja subir `num_predict`; fija un límite de salida generoso y comprueba que la respuesta se analice por completo.',
          '**Compatibilidad parcial con JSON Schema:** el README de llama.cpp indica que `$ref` anidado y `prefixItems` no funcionan, que no hay `patternProperties`, que `minimum` y `maximum` solo valen para enteros, que los patrones deben empezar por `^` y terminar en `$`, y que faltan los formatos de cadena `uri` y `email`. También dice que `additionalProperties` es `false` por defecto, a diferencia de la especificación de JSON Schema, y que las funciones no admitidas se omiten en silencio. Prueba tu esquema en la herramienta que despliegues.',
          '**Modelos pequeños o inadecuados:** LM Studio advierte sobre los modelos de menos de 7B parámetros. Valida los valores en el código y mantén una vía de reintento.',
          '**Modelos de razonamiento:** la documentación de vLLM dice que con modelos Qwen3 Coder y el razonamiento activado, las salidas estructuradas pueden quedar desactivadas si el contenido de razonamiento no se analiza en el campo `reasoning` aparte (v0.11.2 y posteriores), y nombra `--structured-outputs-config.enable_in_reasoning=True` para usar ambos. Añade que las gramáticas personalizadas con tokens de frontera de razonamiento o de llamada a herramientas pueden necesitar elementos a nivel de token, mientras que los esquemas JSON que solo restringen la respuesta final no se ven afectados.',
          '**Valores erróneos:** en la tabla III de LLMStructBench, incluso el ajuste con menos fallos de análisis (18) registró 20.652 errores (desviaciones de valores o claves de más) en el conjunto de pruebas, contados aparte de las claves o valores que faltan (1.169) y de los fallos de análisis. Que se analice no es lo mismo que ser correcto.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Ralentiza la decodificación restringida la generación?',
            a: 'Puede hacerlo. El README de llama.cpp dice que las gramáticas tienen actualmente problemas de rendimiento y advierte de que escribir una repetición opcional como `x? x? x?` puede ser extremadamente lento, y recomienda `x{0,N}`. En el artículo JSONSchemaBench (Llama-3.1-8B-Instruct, backend llama.cpp), los autores informan de que Outlines y Llamacpp mostraron un rendimiento sustancialmente menor que la generación sin restricciones. La magnitud del efecto depende de la herramienta, la gramática y el hardware; PromptQuorum no midió nada de ello.',
          },
          {
            q: '¿Garantiza la decodificación restringida que los valores JSON sean correctos, y no solo que la sintaxis sea válida?',
            a: 'Ninguna fuente leída lo afirma. La documentación describe la imposición de un formato de respuesta, y los recuentos de LLMStructBench muestran valores erróneos y claves que faltan incluso en el ajuste con menos fallos de análisis. Añade un paso de validación aparte para la corrección de los valores.',
          },
          {
            q: '¿Necesito un modelo concreto para usar la decodificación restringida, o funciona con cualquier modelo local?',
            a: 'La herramienta de servicio aplica la restricción, pero la compatibilidad varía según el modelo: LM Studio dice que no todos los modelos son capaces de producir salida estructurada, en particular los de menos de 7B parámetros, y los autores de LLMStructBench hallaron que el ajuste con mejor puntuación difería según el modelo. PromptQuorum no leyó ninguna fuente que clasifique modelos para esta tarea y no nombra ninguno.',
          },
          {
            q: '¿Puedo definir un esquema anidado o complejo para la generación restringida?',
            a: 'A menudo sí, con límites. El README de llama.cpp convierte en gramática un esquema de ejemplo con un array de objetos, límites de longitud de cadena y rangos de enteros, y enumera funciones no admitidas o que no funcionan: `$ref` anidado, `prefixItems`, `patternProperties`, `uniqueItems`, `contains`, `not` y condicionales. Prueba los esquemas muy anidados o condicionales en la herramienta que despliegues y simplifícalos si hace falta.',
          },
          {
            q: '¿Cómo pido una salida con esquema JSON en Ollama?',
            a: 'Define el campo `format` de la solicitud chat o generate con tu esquema JSON (o con `"json"` para cualquier JSON válido), describe también los campos en el prompt y considera una temperatura baja, como 0. Analiza y valida la respuesta en tu propio código, por ejemplo con un esquema de Pydantic o Zod como muestra la documentación de Ollama.',
          },
          {
            q: '¿Funciona el mismo esquema en Ollama, llama.cpp, LM Studio y vLLM?',
            a: 'No siempre. Según el documento de llama.cpp leído, llama.cpp admite un subconjunto de JSON Schema y omite en silencio las funciones no admitidas, mientras que su compilación opcional con LLGuidance imprime en su lugar un mensaje de error. vLLM permite elegir un backend (xgrammar o guidance) y documenta una sintaxis de expresiones regulares al estilo de Rust para sus backends. El artículo JSONSchemaBench informa de diferencias de cobertura entre marcos. Mantén los esquemas simples (objetos planos, arrays, enumeraciones, campos tipados) y pruébalos en la herramienta que despliegues.',
          },
          {
            q: '¿Funciona con modelos de razonamiento?',
            a: 'La documentación de vLLM describe el uso de salidas estructuradas con modelos de razonamiento mediante un analizador de razonamiento, y advierte de que con modelos Qwen3 Coder y el razonamiento activado, las salidas estructuradas pueden quedar desactivadas si el contenido de razonamiento no se analiza en su propio campo. PromptQuorum no leyó ninguna afirmación equivalente para Ollama, llama.cpp o LM Studio, así que prueba tu modelo con el modo de pensamiento activado y desactivado.',
          },
          {
            q: '¿Cuál es la diferencia entre "json" y un esquema JSON en Ollama?',
            a: 'La documentación de Ollama muestra dos ajustes: `"json"` para cualquier JSON válido y un esquema JSON para una forma concreta. Con `"json"` la solicitud no nombra ningún campo, así que el prompt es la única guía para los nombres de campo; el ajuste de esquema también indica a la herramienta qué campos y tipos permitir.',
          },
          {
            q: '¿Qué entorno de ejecución debo elegir?',
            a: 'PromptQuorum no leyó ninguna fuente que clasifique Ollama, llama.cpp, LM Studio y vLLM según la fiabilidad de la salida estructurada, y no midió ninguno. Los cuatro documentan un ajuste de esquema JSON, así que empieza por el entorno que ya despliegues y prueba allí tu propio esquema, tu modelo y tu límite de tokens.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Ollama: Structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — `format`, ejemplos de esquema, consejos, nota sobre la nube (leído el 23 de diciembre de 2026)',
          '[llama.cpp: Grammars and JSON schemas](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md) — GBNF, `-j`, subconjunto admitido de JSON Schema, carencias conocidas, nota de rendimiento (leído el 23 de diciembre de 2026)',
          '[llama.cpp: LLGuidance support](https://github.com/ggml-org/llama.cpp/blob/master/docs/llguidance.md) — backend opcional, comportamiento ante errores de esquema (leído el 23 de diciembre de 2026)',
          '[LM Studio: Structured output](https://lmstudio.ai/docs/developer/openai-compat/structured-output) — `response_format`, motores GGUF y MLX, advertencia sobre modelos (leído el 23 de diciembre de 2026)',
          '[vLLM: Structured outputs](https://docs.vllm.ai/en/latest/features/structured_outputs.html) — backends, `structured_outputs`, modelos de razonamiento (documentación en vista previa para desarrolladores, leído el 23 de diciembre de 2026)',
          '[JSONSchemaBench (arXiv 2501.10868)](https://arxiv.org/abs/2501.10868) — seis marcos de decodificación restringida con 10.000 esquemas (versión 3, leído el 23 de diciembre de 2026)',
          '[LLMStructBench (arXiv 2602.14743)](https://arxiv.org/abs/2602.14743) — 22 modelos, cinco ajustes de prompt con Ollama (preprint, leído el 23 de diciembre de 2026)',
          '[DEV Community: Structured output from local LLMs (Ollama + Zod)](https://dev.to/pavelespitia/structured-output-from-local-llms-json-that-never-breaks-ollama-zod-5d09) — ejemplo de respuesta cortada (leído el 23 de diciembre de 2026)',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/best-structured-json-output-local-llm-overview-hero-pt.webp',
    title: 'Como obter uma saída JSON estruturada confiável com um LLM local?',
    seoTitle: 'LLM local para JSON estruturado 2026 | Prompt Bites',
    metaDescription:
      'JSON confiável com um LLM local: decodificação restrita por esquema no Ollama, llama.cpp, LM Studio e vLLM, limites documentados e quando o prompt basta.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Desenvolvedores que precisam de uma saída legível por máquina e confiável de um modelo local para processamento posterior',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'best-local-llm-for-sql-data-analysis', 'best-local-llm-customer-support-chatbot'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Ollama, llama.cpp, LM Studio e vLLM documentam a decodificação restrita por esquema JSON como forma de impor uma saída estruturada a um LLM local.</strong> Um preprint que testou 22 modelos no Ollama encontrou menos falhas de análise ao combiná-la com o esquema no prompt.',
    toc: [
      { label: 'Abordagem documentada: decodificação restrita', anchor: '#best-approach' },
      { label: 'Por que a decodificação restrita importa', anchor: '#constrained-decoding' },
      { label: 'Quando só o prompt basta', anchor: '#when-prompting-is-enough' },
      { label: 'Como ativar a decodificação restrita', anchor: '#how-to-enable' },
      { label: 'O modelo importa?', anchor: '#model-choice' },
      { label: 'Onde ainda falha', anchor: '#limits' },
      { label: 'Perguntas frequentes', anchor: '#faq' },
    ],
    quickAnswerTop: {
      pt: {
        question: 'Como obter uma saída JSON confiável de um LLM local?',
        answer:
          'Use a configuração de esquema JSON da sua ferramenta de serviço e descreva os campos também no prompt. A documentação do Ollama, do LM Studio e do vLLM descreve configurações que impõem um formato de resposta a partir de um esquema JSON, e o README do llama.cpp converte um subconjunto de JSON Schema em uma gramática. Essas configurações restringem apenas a estrutura: a PromptQuorum recomenda validar os valores no código, e a documentação lista limites como suporte parcial a esquemas, limites de tokens e tamanho do modelo.',
        bullets: [
          'Só o prompt ainda pode devolver uma saída que não dá para analisar: em um preprint baseado no Ollama (arXiv, fevereiro de 2026), a configuração só com prompt, esquema e exemplo teve 1.597 gerações com falha, que os autores atribuem principalmente à família Phi3.',
          'Ollama, llama.cpp, LM Studio e vLLM documentam, cada um, uma configuração de esquema JSON que restringe a geração.',
          'O mesmo preprint contou 18 falhas completas quando um esquema em `format` foi combinado com um esquema e um exemplo no prompt.',
          'Limites documentados: o llama.cpp aceita apenas um subconjunto de JSON Schema, o LM Studio alerta sobre modelos com menos de 7B de parâmetros, e uma estrutura válida ainda pode conter valores errados.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama, llama.cpp, LM Studio e vLLM documentam, cada um, a geração restrita por esquema JSON como sua forma de impor uma saída estruturada',
          'Um preprint baseado no Ollama encontrou o menor número de falhas de análise quando um esquema em `format` foi combinado com um esquema e um exemplo no prompt',
          'A decodificação restrita restringe a estrutura, não o significado, então os valores ainda precisam ser validados no código',
          'Limites documentados: suporte parcial a JSON Schema no llama.cpp, o alerta do LM Studio sobre modelos com menos de 7B de parâmetros, limites de tokens e ressalvas sobre modelos de raciocínio no vLLM',
          'A PromptQuorum não testou nenhum modelo e não classifica nenhum: teste candidatos com o seu próprio esquema no ambiente que você vai implantar',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama, llama.cpp, LM Studio e vLLM documentam a geração restrita por esquema JSON como sua forma de impor uma saída estruturada a um LLM local, e um esquema no prompt mais a validação no código continuam necessários.' },
          { type: 'plain-terms', text: 'Em termos simples: a ferramenta de serviço pode limitar o modelo a JSON válido, mas a PromptQuorum não leu nenhuma fonte que mostre que isso sozinho torna os valores corretos.' },
        ],
      },
      bestApproach: {
        id: 'best-approach',
        title: 'Abordagem documentada: decodificação restrita',
        content: [
          '<strong>Quando o código posterior analisa a saída automaticamente, use a configuração restrita por esquema da sua ferramenta de serviço e descreva os campos também no prompt.</strong> A documentação do Ollama, do LM Studio e do vLLM descreve configurações que impõem um formato de resposta a partir de um esquema JSON, e o README do llama.cpp descreve a conversão de um subconjunto de JSON Schema em uma gramática. Se uma ferramenta aceita todos os recursos de esquema que você usa é outra questão (veja os limites abaixo).',
          'Um preprint testou isso pelo Ollama (LLMStructBench, arXiv, enviado em 16 de fevereiro de 2026; 22 modelos; cinco configurações). A combinação de um esquema JSON completo em `format` com um esquema e um objeto de exemplo no prompt teve o menor número de falhas completas de análise (18). O prompt com esquema e exemplo, mas sem o parâmetro `format`, teve 1.597, que os autores atribuem principalmente à família Phi3. Pela pontuação dos autores, a configuração só com prompt obteve a nota mais alta em 11 dos 22 modelos e a combinação em 8, de modo que a evidência lida não mostra que a decodificação restrita substitua um prompt claro. A PromptQuorum não fez testes próprios.',
          'Para pipelines de produção, a PromptQuorum sugere geração restrita por esquema mais uma etapa de validação que verifique os valores, não só a sintaxe. Para scripts rápidos e protótipos, um esquema e um exemplo no prompt mais uma nova tentativa ocasional são um ponto de partida comum.',
        ],
      },
      constrainedDecoding: {
        id: 'constrained-decoding',
        title: 'Por que a decodificação restrita importa',
        content: [
          'Pedir a um modelo que responda apenas em JSON não elimina a saída malformada, porque o modelo ainda escolhe cada token sozinho: uma vírgula sobrando, uma aspa sem escape ou uma chave de fechamento ausente quebram a análise. A decodificação restrita muda a etapa de amostragem. O README do llama.cpp descreve gramáticas que restringem as saídas do modelo, e a documentação do LM Studio diz que fornecer um esquema JSON ao endpoint faz o LLM responder com JSON válido conforme o esquema fornecido. São afirmações dos criadores das ferramentas; dependem de a ferramenta aceitar os recursos de esquema que você usa e de a geração terminar antes de um limite de tokens.',
          'A decodificação restrita restringe a estrutura, não o significado: o modelo ainda pode colocar um valor errado em um campo com o formato correto. O resumo do LLMStructBench diz que escolher a estratégia de prompt certa ajuda principalmente modelos menores ou menos confiáveis a produzir uma saída estruturalmente válida, mas aumenta o número de erros semânticos. Verifique se os valores dos campos fazem sentido para o seu caso de uso, e não apenas se o JSON é analisado.',
        ],
      },
      whenPromptingIsEnough: {
        id: 'when-prompting-is-enough',
        title: 'Quando só o prompt basta',
        content: [
          'Só o prompt pode bastar quando uma pessoa revisa cada saída antes de usá-la, porque uma resposta malformada é notada e pode ser gerada de novo, ou em um script descartável sobre uma pilha de serviço sem configuração de esquema. Mesmo assim, inclua um esquema e um exemplo no prompt: no preprint acima, a configuração só com prompt, esquema e exemplo obteve a nota mais alta em 11 de 22 modelos.',
          'Passe para a geração restrita por esquema se a saída malformada causar falhas no pipeline, ou se a saída alimentar um sistema automatizado sem ninguém para perceber os erros de análise.',
        ],
      },
      howToEnable: {
        id: 'how-to-enable',
        title: 'Como ativar a decodificação restrita no Ollama, llama.cpp, LM Studio e vLLM',
        content: [
          '<strong>Ollama, llama.cpp, LM Studio e vLLM documentam, cada um, um parâmetro de esquema JSON para a geração restrita, então raramente é preciso escrever uma gramática à mão.</strong> A PromptQuorum leu as páginas de documentação listadas em Fontes em 23 de dezembro de 2026. Passe o esquema na requisição, descreva também os campos esperados no prompt e valide o resultado analisado no seu próprio código.',
        ],
        items: [
          '**Ollama:** defina o campo `format` da requisição de API com um esquema JSON (ou com `"json"` para JSON genérico). A documentação do Ollama diz que o ideal é passar também o esquema como string no prompt, inclui reduzir a temperatura (por exemplo, para 0) entre as dicas e afirma que as saídas estruturadas funcionam pela API compatível com OpenAI via `response_format`. Também informa que a nuvem do Ollama não aceita saídas estruturadas por enquanto.',
          '**llama.cpp:** o README de gramáticas descreve `-j` / `--json` com um esquema na linha de comando (ou `--grammar` / `--grammar-file` para uma gramática GBNF escrita à mão); o `llama-server` aceita `json_schema` nos endpoints de completion e `response_format` em `/chat/completions`. O README diz que o esquema apenas restringe a saída e não é injetado no prompt (exceto em chamadas de ferramentas), então descreva a estrutura também no prompt. Ele aceita um subconjunto de JSON Schema e diz que recursos não aceitos são ignorados em silêncio, por isso vale inspecionar a gramática gerada. Outro documento do llama.cpp descreve uma compilação opcional com LLGuidance na qual, segundo esse documento, esquemas não aceitos geram uma mensagem de erro e nenhuma palavra-chave é ignorada em silêncio (o mesmo documento diz que os erros são impressos no stderr e a geração continua).',
          '**LM Studio:** envie `response_format` com `type` igual a `json_schema` e um objeto `json_schema` (com `name` e `schema`) ao endpoint compatível com OpenAI `/v1/chat/completions`. A documentação diz que os modelos GGUF usam a amostragem baseada em gramática do llama.cpp e os modelos MLX usam o Outlines, e que nem todos os modelos são capazes de produzir saída estruturada, em particular LLMs com menos de 7B de parâmetros. Ela aconselha consultar o README do cartão do modelo.',
          '**vLLM:** sua documentação (documentação em prévia para desenvolvedores) diz que o vLLM gera saídas estruturadas com xgrammar ou guidance como backends. No servidor compatível com OpenAI, passe `response_format` com `json_schema`, ou o parâmetro extra `structured_outputs` (`json`, `regex`, `choice`, `grammar` ou `structural_tag`). A documentação diz que a família de campos `guided_json` foi removida na v0.12.0 e que, embora não seja estritamente necessário, normalmente é melhor indicar no prompt o esquema JSON e como os campos devem ser preenchidos.',
        ],
        codeBlock: 'curl http://localhost:11434/api/chat -d \'{\n  "model": "<model-name>",\n  "messages": [{ "role": "user", "content": "Describe Canada as JSON." }],\n  "stream": false,\n  "format": {\n    "type": "object",\n    "properties": {\n      "name": { "type": "string" },\n      "capital": { "type": "string" },\n      "languages": { "type": "array", "items": { "type": "string" } }\n    },\n    "required": ["name", "capital", "languages"]\n  },\n  "options": { "temperature": 0 }\n}\'',
        codeLanguage: 'bash',
      },
      modelChoice: {
        id: 'model-choice',
        title: 'O modelo importa?',
        content: [
          '<strong>A documentação coloca a restrição na ferramenta de serviço, mas a escolha do modelo continua importando, e a PromptQuorum não testou nem classificou nenhum modelo para esta tarefa.</strong> O que dizem as fontes lidas:',
        ],
        items: [
          'A documentação do LM Studio diz que nem todos os modelos são capazes de produzir saída estruturada, em particular LLMs com menos de 7B de parâmetros, e remete ao README do cartão do modelo.',
          'O preprint LLMStructBench (arXiv, enviado em 16 de fevereiro de 2026; 22 modelos de pesos abertos de 0,6B a 70B de parâmetros, executados pelo Ollama) diz em seu resumo que escolher a estratégia de prompt certa é mais importante do que atributos comuns, como o tamanho do modelo. Sua pontuação favoreceu configurações diferentes conforme o modelo: só prompt com esquema e exemplo em 11 modelos, esquema em `format` mais prompt em 8 e modo `"json"` mais prompt em 3.',
          'O artigo JSONSchemaBench (arXiv, versão 3 de 27 de fevereiro de 2025) comparou seis frameworks de decodificação restrita (Guidance, Outlines, Llamacpp, XGrammar, OpenAI, Gemini) em 10.000 esquemas reais e relata diferenças de velocidade, de cobertura de recursos de esquema e de qualidade da saída. Seu código é publicado na organização guidance-ai do GitHub, e o Guidance é um dos seis frameworks testados, então sua classificação vem de uma parte interessada. As execuções com llama.cpp usaram o Llama-3.1-8B-Instruct.',
          'Guias de terceiros citam modelos específicos para saída estruturada. A PromptQuorum não os testou e não nomeia nenhum aqui: teste dois ou três modelos candidatos com o seu próprio esquema no ambiente que você vai implantar.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Onde a decodificação restrita ainda falha',
        content: [
          '<strong>A decodificação restrita restringe a estrutura, não a completude nem a correção.</strong> Limites mencionados nas fontes lidas:',
        ],
        items: [
          '**Limite de tokens:** uma geração que para em um limite de tokens pode terminar no meio da estrutura. Um artigo de desenvolvedor no DEV Community mostra uma resposta do Ollama restrita por esquema cortada no meio de um objeto e aconselha aumentar `num_predict`; defina um limite de saída generoso e verifique se a resposta é analisada por inteiro.',
          '**Suporte parcial a JSON Schema:** o README do llama.cpp lista `$ref` aninhado e `prefixItems` como quebrados, nenhum `patternProperties`, `minimum` e `maximum` só para inteiros, padrões que precisam começar com `^` e terminar com `$`, e a falta dos formatos de string `uri` e `email`. Também diz que `additionalProperties` é `false` por padrão, ao contrário da especificação de JSON Schema, e que recursos não aceitos são ignorados em silêncio. Teste seu esquema na ferramenta que você implanta.',
          '**Modelos pequenos ou inadequados:** o LM Studio alerta sobre modelos com menos de 7B de parâmetros. Valide os valores no código e mantenha um caminho de nova tentativa.',
          '**Modelos de raciocínio:** a documentação do vLLM diz que, com modelos Qwen3 Coder e o raciocínio ativado, as saídas estruturadas podem ficar desativadas se o conteúdo de raciocínio não for analisado no campo `reasoning` separado (v0.11.2 e posteriores), e cita `--structured-outputs-config.enable_in_reasoning=True` para usar os dois. Acrescenta que gramáticas personalizadas com tokens de fronteira de raciocínio ou de chamada de ferramenta podem precisar de elementos no nível de token, enquanto esquemas JSON que restringem apenas a resposta final não são afetados.',
          '**Valores errados:** na tabela III do LLMStructBench, mesmo a configuração com menos falhas de análise (18) registrou 20.652 erros (desvios de valor ou chaves a mais) em todos os testes, contados à parte das chaves ou valores ausentes (1.169) e das falhas de análise. Ser analisável não é o mesmo que estar correto.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'A decodificação restrita deixa a geração mais lenta?',
            a: 'Pode deixar. O README do llama.cpp diz que as gramáticas atualmente têm armadilhas de desempenho e alerta que escrever uma repetição opcional como `x? x? x?` pode ser extremamente lento, recomendando `x{0,N}`. No artigo JSONSchemaBench (Llama-3.1-8B-Instruct, backend llama.cpp), os autores relatam que Outlines e Llamacpp mostraram vazão substancialmente menor do que a geração sem restrições. O tamanho do efeito depende da ferramenta, da gramática e do hardware; a PromptQuorum não mediu nada disso.',
          },
          {
            q: 'A decodificação restrita garante que os valores do JSON estejam corretos, e não só que a sintaxe seja válida?',
            a: 'Nenhuma fonte lida afirma isso. A documentação descreve a imposição de um formato de resposta, e as contagens do LLMStructBench mostram valores errados e chaves ausentes mesmo na configuração com menos falhas de análise. Adicione uma etapa de validação separada para a correção dos valores.',
          },
          {
            q: 'Preciso de um modelo específico para usar a decodificação restrita, ou ela funciona com qualquer modelo local?',
            a: 'A ferramenta de serviço aplica a restrição, mas o suporte varia conforme o modelo: o LM Studio diz que nem todos os modelos são capazes de produzir saída estruturada, em particular os de menos de 7B de parâmetros, e os autores do LLMStructBench constataram que a configuração de melhor pontuação diferia por modelo. A PromptQuorum não leu nenhuma fonte que classifique modelos para esta tarefa e não nomeia nenhum.',
          },
          {
            q: 'Posso definir um esquema aninhado ou complexo para a geração restrita?',
            a: 'Muitas vezes sim, com limites. O README do llama.cpp converte em gramática um esquema de exemplo com um array de objetos, limites de tamanho de string e limites de inteiros, e lista recursos não aceitos ou quebrados: `$ref` aninhado, `prefixItems`, `patternProperties`, `uniqueItems`, `contains`, `not` e condicionais. Teste esquemas muito aninhados ou condicionais na ferramenta que você implanta e simplifique-os se necessário.',
          },
          {
            q: 'Como solicito uma saída com esquema JSON no Ollama?',
            a: 'Defina o campo `format` da requisição chat ou generate com o seu esquema JSON (ou com `"json"` para qualquer JSON válido), descreva também os campos no prompt e considere uma temperatura baixa, como 0. Analise e valide a resposta no seu próprio código, por exemplo com um esquema Pydantic ou Zod, como mostra a documentação do Ollama.',
          },
          {
            q: 'O mesmo esquema funciona no Ollama, llama.cpp, LM Studio e vLLM?',
            a: 'Nem sempre. Segundo o documento do llama.cpp lido, o llama.cpp aceita um subconjunto de JSON Schema e ignora em silêncio os recursos não aceitos, enquanto sua compilação opcional com LLGuidance imprime, em vez disso, uma mensagem de erro. O vLLM permite escolher um backend (xgrammar ou guidance) e documenta uma sintaxe de expressões regulares no estilo Rust para seus backends. O artigo JSONSchemaBench relata diferenças de cobertura entre frameworks. Mantenha os esquemas simples (objetos planos, arrays, enums, campos tipados) e teste-os na ferramenta que você implanta.',
          },
          {
            q: 'Funciona com modelos de raciocínio?',
            a: 'A documentação do vLLM descreve o uso de saídas estruturadas com modelos de raciocínio por meio de um analisador de raciocínio e alerta que, com modelos Qwen3 Coder e o raciocínio ativado, as saídas estruturadas podem ficar desativadas se o conteúdo de raciocínio não for analisado em seu próprio campo. A PromptQuorum não leu nenhuma afirmação equivalente para Ollama, llama.cpp ou LM Studio, então teste seu modelo com o modo de pensamento ligado e desligado.',
          },
          {
            q: 'Qual é a diferença entre "json" e um esquema JSON no Ollama?',
            a: 'A documentação do Ollama mostra duas configurações: `"json"` para qualquer JSON válido e um esquema JSON para uma forma específica. Com `"json"` a requisição não nomeia nenhum campo, então o prompt é a única orientação para os nomes dos campos; a configuração de esquema também informa à ferramenta quais campos e tipos permitir.',
          },
          {
            q: 'Qual ambiente de execução devo escolher?',
            a: 'A PromptQuorum não leu nenhuma fonte que classifique Ollama, llama.cpp, LM Studio e vLLM pela confiabilidade da saída estruturada e não mediu nenhum. Os quatro documentam uma configuração de esquema JSON, então comece pelo ambiente que você já implanta e teste ali o seu próprio esquema, modelo e limite de tokens.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Ollama: Structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — `format`, exemplos de esquema, dicas, nota sobre a nuvem (lido em 23 de dezembro de 2026)',
          '[llama.cpp: Grammars and JSON schemas](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md) — GBNF, `-j`, subconjunto aceito de JSON Schema, lacunas conhecidas, nota de desempenho (lido em 23 de dezembro de 2026)',
          '[llama.cpp: LLGuidance support](https://github.com/ggml-org/llama.cpp/blob/master/docs/llguidance.md) — backend opcional, comportamento em erros de esquema (lido em 23 de dezembro de 2026)',
          '[LM Studio: Structured output](https://lmstudio.ai/docs/developer/openai-compat/structured-output) — `response_format`, motores GGUF e MLX, ressalva sobre modelos (lido em 23 de dezembro de 2026)',
          '[vLLM: Structured outputs](https://docs.vllm.ai/en/latest/features/structured_outputs.html) — backends, `structured_outputs`, modelos de raciocínio (documentação em prévia para desenvolvedores, lido em 23 de dezembro de 2026)',
          '[JSONSchemaBench (arXiv 2501.10868)](https://arxiv.org/abs/2501.10868) — seis frameworks de decodificação restrita em 10.000 esquemas (versão 3, lido em 23 de dezembro de 2026)',
          '[LLMStructBench (arXiv 2602.14743)](https://arxiv.org/abs/2602.14743) — 22 modelos, cinco configurações de prompt pelo Ollama (preprint, lido em 23 de dezembro de 2026)',
          '[DEV Community: Structured output from local LLMs (Ollama + Zod)](https://dev.to/pavelespitia/structured-output-from-local-llms-json-that-never-breaks-ollama-zod-5d09) — exemplo de resposta cortada (lido em 23 de dezembro de 2026)',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/best-structured-json-output-local-llm-overview-hero-ar.webp',
    title: 'كيف تحصل على مخرجات JSON منظمة موثوقة من نموذج LLM محلي؟',
    seoTitle: 'نموذج LLM محلي لمخرجات JSON المنظمة 2026 | Prompt Bites',
    metaDescription:
      'مخرجات JSON موثوقة من نموذج LLM محلي: فك ترميز مقيّد بمخطط في Ollama وllama.cpp وLM Studio وvLLM، والحدود الموثقة، ومتى يكفي الـ prompt وحده.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'المطورون الذين يحتاجون إلى مخرجات موثوقة قابلة للقراءة آليًا من نموذج محلي لمعالجتها لاحقًا',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'best-local-llm-for-sql-data-analysis', 'best-local-llm-customer-support-chatbot'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>توثّق Ollama وllama.cpp وLM Studio وvLLM فك الترميز المقيّد بمخطط JSON بوصفه وسيلتها لفرض مخرجات منظمة على نموذج LLM محلي.</strong> وجدت ورقة تمهيدية اختبرت 22 نموذجًا عبر Ollama أقل عدد من إخفاقات التحليل عند دمجه مع المخطط داخل الـ prompt.',
    toc: [
      { label: 'النهج الموثق: فك الترميز المقيّد', anchor: '#best-approach' },
      { label: 'لماذا يهم فك الترميز المقيّد', anchor: '#constrained-decoding' },
      { label: 'متى يكفي الـ prompt وحده', anchor: '#when-prompting-is-enough' },
      { label: 'كيفية تفعيل فك الترميز المقيّد', anchor: '#how-to-enable' },
      { label: 'هل يهم اختيار النموذج؟', anchor: '#model-choice' },
      { label: 'أين لا يزال يفشل', anchor: '#limits' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
    ],
    quickAnswerTop: {
      ar: {
        question: 'كيف أحصل على مخرجات JSON موثوقة من نموذج LLM محلي؟',
        answer:
          'استخدم إعداد مخطط JSON في أداة التشغيل لديك، وصف الحقول أيضًا داخل الـ prompt. تصف وثائق Ollama وLM Studio وvLLM إعدادات تفرض صيغة الاستجابة انطلاقًا من مخطط JSON، ويحوّل README الخاص بـ llama.cpp مجموعة جزئية من JSON Schema إلى قواعد نحوية. هذه الإعدادات تقيّد البنية فقط: توصي PromptQuorum بالتحقق من القيم في الكود، وتذكر الوثائق حدودًا مثل الدعم الجزئي للمخططات وحدود الرموز وحجم النموذج.',
        bullets: [
          'قد يعيد الـ prompt وحده مخرجات لا يمكن تحليلها: ففي ورقة تمهيدية مبنية على Ollama (arXiv، فبراير 2026) سجّل الإعداد القائم على الـ prompt فقط مع المخطط والمثال 1,597 عملية توليد فاشلة، ينسبها المؤلفون أساسًا إلى عائلة Phi3.',
          'توثّق Ollama وllama.cpp وLM Studio وvLLM إعدادًا لمخطط JSON يقيّد التوليد.',
          'أحصت الورقة نفسها 18 إخفاقًا كاملًا عند دمج مخطط في `format` مع مخطط ومثال في الـ prompt.',
          'الحدود الموثقة: يدعم llama.cpp مجموعة جزئية من JSON Schema، وينبّه LM Studio إلى النماذج الأصغر من 7B معامل، وقد تحتوي البنية الصحيحة على قيم خاطئة.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'توثّق Ollama وllama.cpp وLM Studio وvLLM التوليد المقيّد بمخطط JSON بوصفه وسيلة لفرض مخرجات منظمة',
          'وجدت ورقة تمهيدية مبنية على Ollama أقل عدد من إخفاقات التحليل عند دمج مخطط في `format` مع مخطط ومثال في الـ prompt',
          'فك الترميز المقيّد يقيّد البنية لا المعنى، لذا تبقى القيم بحاجة إلى تحقق في الكود',
          'الحدود الموثقة: دعم جزئي لـ JSON Schema في llama.cpp، وتنبيه LM Studio إلى النماذج الأصغر من 7B معامل، وحدود الرموز، ومحاذير نماذج الاستدلال في vLLM',
          'لم تختبر PromptQuorum أي نموذج ولا ترتّب أيًا منها: اختبر المرشحين بمخططك الخاص في بيئة التشغيل التي ستنشرها',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'توثّق Ollama وllama.cpp وLM Studio وvLLM التوليد المقيّد بمخطط JSON بوصفه وسيلتها لفرض مخرجات منظمة على نموذج LLM محلي، ويظل المخطط داخل الـ prompt والتحقق في الكود مطلوبين.' },
          { type: 'plain-terms', text: 'ببساطة: تستطيع أداة التشغيل حصر النموذج في JSON صالح، لكن PromptQuorum لم تقرأ أي مصدر يبيّن أن ذلك وحده يجعل القيم صحيحة.' },
        ],
      },
      bestApproach: {
        id: 'best-approach',
        title: 'النهج الموثق: فك الترميز المقيّد',
        content: [
          '<strong>عندما يحلل الكود اللاحق المخرجات آليًا، استخدم إعداد التقييد بالمخطط في أداة التشغيل، وصف الحقول أيضًا داخل الـ prompt.</strong> تصف وثائق Ollama وLM Studio وvLLM إعدادات تفرض صيغة الاستجابة انطلاقًا من مخطط JSON، ويصف README الخاص بـ llama.cpp تحويل مجموعة جزئية من JSON Schema إلى قواعد نحوية. أما هل تدعم الأداة كل ميزات المخطط التي تستخدمها فمسألة أخرى (انظر الحدود أدناه).',
          'اختبرت ورقة تمهيدية ذلك عبر Ollama (LLMStructBench، arXiv، أُرسلت في 16 فبراير 2026؛ 22 نموذجًا؛ خمسة إعدادات). سجّل الجمع بين مخطط JSON كامل في `format` ومخطط وكائن مثال في الـ prompt أقل عدد من إخفاقات التحليل الكاملة (18). أما الـ prompt الذي يتضمن مخططًا ومثالًا دون معامل `format` فسجّل 1,597، ينسبها المؤلفون أساسًا إلى عائلة Phi3. وفق تقييم المؤلفين، نال إعداد الـ prompt فقط أعلى درجة في 11 من 22 نموذجًا، ونال الإعداد المدمج أعلى درجة في 8، ولذلك لا تُظهر الأدلة المقروءة أن فك الترميز المقيّد يحل محل prompt واضح. لم تُجرِ PromptQuorum أي اختبار خاص بها.',
          'في خطوط الإنتاج تقترح PromptQuorum التوليد المقيّد بالمخطط مع خطوة تحقق تفحص القيم لا الصياغة فقط. وللنصوص البرمجية السريعة والنماذج الأولية، يُعد وضع مخطط ومثال في الـ prompt مع إعادة محاولة عند الحاجة نقطة بداية شائعة.',
        ],
      },
      constrainedDecoding: {
        id: 'constrained-decoding',
        title: 'لماذا يهم فك الترميز المقيّد',
        content: [
          'لا يزيل طلب الإجابة بصيغة JSON فقط المخرجات المشوهة، لأن النموذج ما زال يختار كل رمز بنفسه: فاصلة زائدة أو علامة اقتباس غير مُهرَّبة أو قوس إغلاق مفقود يفسد التحليل. يغيّر فك الترميز المقيّد خطوة أخذ العينات. يصف README الخاص بـ llama.cpp قواعد نحوية تقيّد مخرجات النموذج، وتقول وثائق LM Studio إن تزويد نقطة النهاية بمخطط JSON يجعل النموذج يستجيب بـ JSON صالح مطابق للمخطط المقدَّم. هذه أقوال مطوري الأدوات، وهي تفترض أن الأداة تدعم ميزات المخطط التي تستخدمها وأن التوليد ينتهي قبل بلوغ حد الرموز.',
          'فك الترميز المقيّد يقيّد البنية لا المعنى: قد يضع النموذج قيمة خاطئة في حقل منسّق بشكل صحيح. ويقول ملخص LLMStructBench إن اختيار استراتيجية الـ prompt المناسبة يساعد خصوصًا النماذج الأصغر أو الأقل موثوقية على إنتاج مخرجات صالحة البنية، لكنه يزيد عدد الأخطاء الدلالية. تحقق من أن قيم الحقول منطقية لحالتك، لا من أن JSON يُحلَّل فقط.',
        ],
      },
      whenPromptingIsEnough: {
        id: 'when-prompting-is-enough',
        title: 'متى يكفي الـ prompt وحده',
        content: [
          'قد يكفي الـ prompt وحده عندما يراجع إنسان كل مخرج قبل استخدامه، لأن الاستجابة المشوهة تُلاحَظ ويمكن إعادة توليدها، أو في نص برمجي لمرة واحدة على أداة تشغيل بلا إعداد مخطط. وحتى حينها أضف مخططًا ومثالًا إلى الـ prompt: ففي الورقة التمهيدية أعلاه نال إعداد الـ prompt فقط مع المخطط والمثال أعلى درجة في 11 من 22 نموذجًا.',
          'انتقل إلى التوليد المقيّد بالمخطط إذا تسببت المخرجات المشوهة في أعطال خط المعالجة، أو إذا كانت المخرجات تغذي نظامًا آليًا لا يوجد فيه من يلاحظ أخطاء التحليل.',
        ],
      },
      howToEnable: {
        id: 'how-to-enable',
        title: 'كيفية تفعيل فك الترميز المقيّد في Ollama وllama.cpp وLM Studio وvLLM',
        content: [
          '<strong>توثّق Ollama وllama.cpp وLM Studio وvLLM معامل مخطط JSON للتوليد المقيّد، ولذلك نادرًا ما تحتاج إلى كتابة قواعد نحوية يدويًا.</strong> قرأت PromptQuorum صفحات الوثائق المذكورة في المصادر بتاريخ 23 ديسمبر 2026. مرّر المخطط في الطلب، وصف الحقول المتوقعة في الـ prompt أيضًا، وتحقق من النتيجة المحلَّلة في الكود الخاص بك.',
        ],
        items: [
          '**Ollama:** اضبط حقل `format` في طلب API على مخطط JSON (أو على `"json"` لأي JSON). تقول وثائق Ollama إن من الأفضل تمرير المخطط أيضًا كنص داخل الـ prompt، وتذكر خفض درجة الحرارة (مثلًا إلى 0) ضمن نصائحها، وتذكر أن المخرجات المنظمة تعمل عبر واجهة API المتوافقة مع OpenAI باستخدام `response_format`. كما تنص على أن سحابة Ollama لا تدعم المخرجات المنظمة حاليًا.',
          '**llama.cpp:** يصف README الخاص بالقواعد النحوية الخيار `-j` / `--json` مع مخطط في سطر الأوامر (أو `--grammar` / `--grammar-file` لقواعد GBNF مكتوبة يدويًا)؛ ويقبل `llama-server` المعامل `json_schema` في نقاط نهاية الإكمال و`response_format` في `/chat/completions`. يقول README إن المخطط يقيّد المخرجات فقط ولا يُحقن في الـ prompt (باستثناء استدعاء الأدوات)، لذا صف البنية في الـ prompt أيضًا. وهو يدعم مجموعة جزئية من JSON Schema ويقول إن الميزات غير المدعومة تُتجاهل بصمت، فافحص القواعد النحوية المولَّدة. ويصف مستند آخر في llama.cpp بناءً اختياريًا باستخدام LLGuidance تنتج فيه المخططات غير المدعومة رسالة خطأ ولا تُتجاهل فيه أي كلمة مفتاحية بصمت، بحسب ذلك المستند (ويذكر المستند نفسه أن الأخطاء تُطبع إلى stderr وأن التوليد يستمر).',
          '**LM Studio:** أرسل `response_format` مع `type` يساوي `json_schema` وكائن `json_schema` (يتضمن `name` و`schema`) إلى نقطة النهاية المتوافقة مع OpenAI `/v1/chat/completions`. تقول الوثائق إن نماذج GGUF تستخدم أخذ العينات المبني على القواعد النحوية في llama.cpp وإن نماذج MLX تستخدم Outlines، وإن ليست كل النماذج قادرة على المخرجات المنظمة، خصوصًا النماذج الأصغر من 7B معامل. وتنصح بالاطلاع على README في بطاقة النموذج.',
          '**vLLM:** تقول وثائقه (وثائق المعاينة للمطورين) إن vLLM يولّد المخرجات المنظمة باستخدام xgrammar أو guidance كواجهتين خلفيتين. على الخادم المتوافق مع OpenAI، مرّر `response_format` مع `json_schema`، أو المعامل الإضافي `structured_outputs` (`json` أو `regex` أو `choice` أو `grammar` أو `structural_tag`). وتقول الوثائق إن عائلة الحقول `guided_json` أُزيلت في v0.12.0، وإنه رغم أن ذلك ليس ضروريًا تمامًا فمن الأفضل عادةً الإشارة في الـ prompt إلى مخطط JSON وكيفية ملء الحقول.',
        ],
        codeBlock: 'curl http://localhost:11434/api/chat -d \'{\n  "model": "<model-name>",\n  "messages": [{ "role": "user", "content": "Describe Canada as JSON." }],\n  "stream": false,\n  "format": {\n    "type": "object",\n    "properties": {\n      "name": { "type": "string" },\n      "capital": { "type": "string" },\n      "languages": { "type": "array", "items": { "type": "string" } }\n    },\n    "required": ["name", "capital", "languages"]\n  },\n  "options": { "temperature": 0 }\n}\'',
        codeLanguage: 'bash',
      },
      modelChoice: {
        id: 'model-choice',
        title: 'هل يهم اختيار النموذج؟',
        content: [
          '<strong>تضع الوثائق القيد في أداة التشغيل، لكن اختيار النموذج ما زال مهمًا، ولم تختبر PromptQuorum أو ترتّب أي نموذج لهذه المهمة.</strong> ما تقوله المصادر المقروءة:',
        ],
        items: [
          'تقول وثائق LM Studio إن ليست كل النماذج قادرة على المخرجات المنظمة، خصوصًا النماذج الأصغر من 7B معامل، وتحيل إلى README في بطاقة النموذج.',
          'تقول الورقة التمهيدية LLMStructBench (arXiv، أُرسلت في 16 فبراير 2026؛ 22 نموذجًا مفتوح الأوزان من 0.6B إلى 70B معامل، شُغّلت عبر Ollama) في ملخصها إن اختيار استراتيجية الـ prompt المناسبة أهم من خصائص معتادة مثل حجم النموذج. وقد فضّل تقييمها إعدادات مختلفة بحسب النموذج: الـ prompt فقط مع المخطط والمثال في 11 نموذجًا، ومخطط في `format` مع الـ prompt في 8، ووضع `"json"` مع الـ prompt في 3.',
          'قارنت ورقة JSONSchemaBench (arXiv، النسخة 3 بتاريخ 27 فبراير 2025) ستة أطر لفك الترميز المقيّد (Guidance وOutlines وLlamacpp وXGrammar وOpenAI وGemini) على 10,000 مخطط واقعي، وتذكر فروقًا في السرعة وتغطية ميزات المخطط وجودة المخرجات. وتُنشر شيفرتها ضمن منظمة guidance-ai على GitHub، وGuidance أحد الأطر الستة المختبَرة، لذا يُعامل ترتيبها على أنه صادر عن طرف له مصلحة. واستخدمت تشغيلات llama.cpp نموذج Llama-3.1-8B-Instruct.',
          'تذكر أدلة من أطراف ثالثة نماذج بعينها للمخرجات المنظمة. لم تختبرها PromptQuorum ولا تسمّي أيًا منها هنا: اختبر نموذجين أو ثلاثة مرشحين بمخططك الخاص في بيئة التشغيل التي ستنشرها.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'أين لا يزال فك الترميز المقيّد يفشل',
        content: [
          '<strong>فك الترميز المقيّد يقيّد البنية لا الاكتمال ولا الصحة.</strong> الحدود المذكورة في المصادر المقروءة:',
        ],
        items: [
          '**حد الرموز:** قد ينتهي التوليد الذي يتوقف عند حد الرموز في منتصف البنية. يعرض مقال لمطوّر على DEV Community ردًّا من Ollama مقيّدًا بمخطط قُطع في منتصف كائن، وينصح برفع `num_predict`؛ اضبط حدًا سخيًا للمخرجات وتحقق من أن الرد يُحلَّل بالكامل.',
          '**الدعم الجزئي لـ JSON Schema:** يذكر README الخاص بـ llama.cpp أن `$ref` المتداخل و`prefixItems` معطّلان، وأنه لا يوجد `patternProperties`، وأن `minimum` و`maximum` للأعداد الصحيحة فقط، وأن الأنماط يجب أن تبدأ بـ `^` وتنتهي بـ `$`، وأن صيغتي النصوص `uri` و`email` غير متاحتين. ويقول أيضًا إن `additionalProperties` تساوي `false` افتراضيًا خلافًا لمواصفة JSON Schema، وإن الميزات غير المدعومة تُتجاهل بصمت. اختبر مخططك على الأداة التي تنشرها.',
          '**النماذج الصغيرة أو غير المناسبة:** ينبّه LM Studio إلى النماذج الأصغر من 7B معامل. تحقق من القيم في الكود وأبقِ مسارًا لإعادة المحاولة.',
          '**نماذج الاستدلال:** تقول وثائق vLLM إنه مع نماذج Qwen3 Coder وتفعيل الاستدلال قد تتعطل المخرجات المنظمة إذا لم يُحلَّل محتوى الاستدلال في حقل `reasoning` المنفصل (الإصدار v0.11.2 وما بعده)، وتذكر `--structured-outputs-config.enable_in_reasoning=True` لاستخدام الاثنين معًا. وتضيف أن القواعد النحوية المخصصة التي تحتوي رموز حدود الاستدلال أو استدعاء الأدوات قد تحتاج عناصر على مستوى الرموز، بينما لا تتأثر مخططات JSON التي تقيّد الإجابة النهائية فقط.',
          '**القيم الخاطئة:** في الجدول III من LLMStructBench، سجّل حتى الإعداد ذو أقل إخفاقات تحليل (18) ما مجموعه 20,652 خطأً (انحرافات في القيم أو مفاتيح زائدة) عبر جميع الاختبارات، وتُحصى منفصلة عن المفاتيح أو القيم المفقودة (1,169) وإخفاقات التحليل. القابلية للتحليل ليست هي الصحة.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يبطئ فك الترميز المقيّد التوليد؟',
            a: 'قد يفعل. يقول README الخاص بـ llama.cpp إن للقواعد النحوية حاليًا مزالق في الأداء، ويحذّر من أن كتابة تكرار اختياري على الصورة `x? x? x?` قد تكون بطيئة جدًا، وينصح بـ `x{0,N}`. وفي ورقة JSONSchemaBench (نموذج Llama-3.1-8B-Instruct وواجهة llama.cpp الخلفية) يذكر المؤلفون أن Outlines وLlamacpp أظهرا إنتاجية أقل بكثير من التوليد دون قيود. ويعتمد حجم الأثر على الأداة والقواعد والعتاد؛ ولم تقِس PromptQuorum شيئًا من ذلك.',
          },
          {
            q: 'هل يضمن فك الترميز المقيّد صحة قيم JSON، لا مجرد سلامة الصياغة؟',
            a: 'لا يقول أي مصدر مقروء ذلك. تصف الوثائق فرض صيغة الاستجابة، وتُظهر أعداد LLMStructBench قيمًا خاطئة ومفاتيح مفقودة حتى في الإعداد ذي أقل إخفاقات تحليل. أضف خطوة تحقق منفصلة لصحة القيم.',
          },
          {
            q: 'هل أحتاج إلى نموذج بعينه لاستخدام فك الترميز المقيّد، أم يعمل مع أي نموذج محلي؟',
            a: 'تطبّق أداة التشغيل القيد، لكن الدعم يختلف بحسب النموذج: يقول LM Studio إن ليست كل النماذج قادرة على المخرجات المنظمة، خصوصًا الأصغر من 7B معامل، ووجد مؤلفو LLMStructBench أن أفضل إعداد يختلف باختلاف النموذج. لم تقرأ PromptQuorum أي مصدر يرتّب النماذج لهذه المهمة ولا تسمّي أيًا منها.',
          },
          {
            q: 'هل يمكنني تعريف مخطط متداخل أو معقد للتوليد المقيّد؟',
            a: 'غالبًا نعم، مع حدود. يحوّل README الخاص بـ llama.cpp مخططًا توضيحيًا يضم مصفوفة كائنات وحدودًا لطول النصوص ونطاقات للأعداد الصحيحة إلى قواعد نحوية، ويعدّد ميزات غير مدعومة أو معطلة: `$ref` المتداخل و`prefixItems` و`patternProperties` و`uniqueItems` و`contains` و`not` والشروط. اختبر المخططات شديدة التداخل أو الشرطية على الأداة التي تنشرها وبسّطها عند الحاجة.',
          },
          {
            q: 'كيف أطلب مخرجات وفق مخطط JSON في Ollama؟',
            a: 'اضبط حقل `format` في طلب chat أو generate على مخطط JSON الخاص بك (أو على `"json"` لأي JSON صالح)، وصف الحقول أيضًا في الـ prompt، وفكّر في درجة حرارة منخفضة مثل 0. حلّل الرد وتحقق منه في الكود الخاص بك، مثلًا بمخطط Pydantic أو Zod كما تعرض وثائق Ollama.',
          },
          {
            q: 'هل يعمل المخطط نفسه في Ollama وllama.cpp وLM Studio وvLLM؟',
            a: 'ليس دائمًا. بحسب مستند llama.cpp المقروء، يدعم llama.cpp مجموعة جزئية من JSON Schema ويتجاهل الميزات غير المدعومة بصمت، بينما يطبع بناؤه الاختياري باستخدام LLGuidance رسالة خطأ بدلًا من ذلك. ويتيح vLLM اختيار واجهة خلفية (xgrammar أو guidance) ويوثّق صياغة تعابير نمطية على طريقة Rust لواجهاته الخلفية. وتذكر ورقة JSONSchemaBench فروقًا في التغطية بين الأطر. أبقِ المخططات بسيطة (كائنات مسطحة ومصفوفات وقيم معدودة وحقول ذات أنواع) واختبرها على الأداة التي تنشرها.',
          },
          {
            q: 'هل يعمل مع نماذج الاستدلال؟',
            a: 'تصف وثائق vLLM استخدام المخرجات المنظمة مع نماذج الاستدلال عبر محلّل استدلال، وتحذّر من أنه مع نماذج Qwen3 Coder وتفعيل الاستدلال قد تتعطل المخرجات المنظمة إذا لم يُحلَّل محتوى الاستدلال في حقل خاص به. لم تقرأ PromptQuorum عبارة مماثلة في Ollama أو llama.cpp أو LM Studio، لذا اختبر نموذجك مع تفعيل وضع التفكير وتعطيله.',
          },
          {
            q: 'ما الفرق بين "json" ومخطط JSON في Ollama؟',
            a: 'تعرض وثائق Ollama إعدادين: `"json"` لأي JSON صالح، ومخطط JSON لشكل محدد. مع `"json"` لا يسمّي الطلب أي حقول، فيكون الـ prompt هو الإرشاد الوحيد لأسماء الحقول؛ أما إعداد المخطط فيخبر الأداة أيضًا بالحقول والأنواع المسموح بها.',
          },
          {
            q: 'أي بيئة تشغيل أختار؟',
            a: 'لم تقرأ PromptQuorum أي مصدر يرتّب Ollama وllama.cpp وLM Studio وvLLM بحسب موثوقية المخرجات المنظمة، ولم تقِس أيًا منها. تتضمن الأربعة جميعًا إعداد مخطط JSON موثقًا، لذا ابدأ بالبيئة التي تنشرها بالفعل واختبر فيها مخططك ونموذجك وحد الرموز لديك.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Ollama: Structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — `format` وأمثلة المخططات والنصائح وملاحظة السحابة (قُرئ في 23 ديسمبر 2026)',
          '[llama.cpp: Grammars and JSON schemas](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md) — GBNF و`-j` والمجموعة المدعومة من JSON Schema والثغرات المعروفة وملاحظة الأداء (قُرئ في 23 ديسمبر 2026)',
          '[llama.cpp: LLGuidance support](https://github.com/ggml-org/llama.cpp/blob/master/docs/llguidance.md) — واجهة خلفية اختيارية وسلوك أخطاء المخطط (قُرئ في 23 ديسمبر 2026)',
          '[LM Studio: Structured output](https://lmstudio.ai/docs/developer/openai-compat/structured-output) — `response_format` ومحركا GGUF وMLX وتنبيه النماذج (قُرئ في 23 ديسمبر 2026)',
          '[vLLM: Structured outputs](https://docs.vllm.ai/en/latest/features/structured_outputs.html) — الواجهات الخلفية و`structured_outputs` ونماذج الاستدلال (وثائق المعاينة للمطورين، قُرئ في 23 ديسمبر 2026)',
          '[JSONSchemaBench (arXiv 2501.10868)](https://arxiv.org/abs/2501.10868) — ستة أطر لفك الترميز المقيّد على 10,000 مخطط (النسخة 3، قُرئ في 23 ديسمبر 2026)',
          '[LLMStructBench (arXiv 2602.14743)](https://arxiv.org/abs/2602.14743) — 22 نموذجًا وخمسة إعدادات prompt عبر Ollama (ورقة تمهيدية، قُرئ في 23 ديسمبر 2026)',
          '[DEV Community: Structured output from local LLMs (Ollama + Zod)](https://dev.to/pavelespitia/structured-output-from-local-llms-json-that-never-breaks-ollama-zod-5d09) — مثال على رد مقطوع (قُرئ في 23 ديسمبر 2026)',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/best-structured-json-output-local-llm-overview-hero-ko.webp',
    title: '로컬 LLM에서 안정적인 JSON 구조화 출력을 얻는 방법',
    seoTitle: '로컬 LLM JSON 구조화 출력 2026 | Prompt Bites',
    metaDescription:
      '로컬 LLM에서 안정적인 JSON을 얻는 방법: Ollama, llama.cpp, LM Studio, vLLM의 스키마 제약 디코딩, 문서화된 한계, 프롬프트만으로 충분한 경우를 정리합니다.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: '후속 처리를 위해 로컬 모델에서 기계가 읽을 수 있는 안정적인 출력이 필요한 개발자',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'best-local-llm-for-sql-data-analysis', 'best-local-llm-customer-support-chatbot'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Ollama, llama.cpp, LM Studio, vLLM은 로컬 LLM에 구조화된 출력을 지키게 하는 방법으로 JSON 스키마 제약 디코딩을 문서화하고 있습니다.</strong> Ollama로 22개 모델을 시험한 프리프린트에서는 프롬프트의 스키마와 함께 쓴 설정에서 파싱 실패가 가장 적었습니다.',
    toc: [
      { label: '문서화된 방식: 제약 디코딩', anchor: '#best-approach' },
      { label: '제약 디코딩이 중요한 이유', anchor: '#constrained-decoding' },
      { label: '프롬프트만으로 충분한 경우', anchor: '#when-prompting-is-enough' },
      { label: '제약 디코딩을 켜는 방법', anchor: '#how-to-enable' },
      { label: '모델 선택이 중요할까요', anchor: '#model-choice' },
      { label: '여전히 실패하는 지점', anchor: '#limits' },
      { label: '자주 묻는 질문', anchor: '#faq' },
    ],
    quickAnswerTop: {
      ko: {
        question: '로컬 LLM에서 안정적인 JSON 출력을 얻으려면 어떻게 하나요?',
        answer:
          '사용 중인 서빙 도구의 JSON 스키마 설정을 쓰고, 프롬프트에도 필드를 설명하십시오. Ollama, LM Studio, vLLM 문서에는 JSON 스키마로 응답 형식을 강제하는 설정이 있고, llama.cpp README는 JSON Schema의 일부를 문법으로 변환합니다. 이 설정들은 구조만 제약합니다. PromptQuorum은 값을 코드에서 검증할 것을 권하며, 문서에는 스키마 부분 지원, 토큰 한도, 모델 크기 같은 한계가 적혀 있습니다.',
        bullets: [
          '프롬프트만으로는 파싱할 수 없는 출력이 여전히 나올 수 있습니다. Ollama 기반 프리프린트(arXiv, 2026년 2월)에서 스키마와 예시를 넣은 프롬프트 전용 설정은 1,597건의 생성 실패가 있었고, 저자들은 이를 주로 Phi3 계열 탓으로 봅니다.',
          'Ollama, llama.cpp, LM Studio, vLLM은 모두 생성을 제약하는 JSON 스키마 설정을 문서화하고 있습니다.',
          '같은 프리프린트에서 `format`의 스키마와 프롬프트의 스키마·예시를 함께 쓴 설정은 완전 실패가 18건이었습니다.',
          '문서화된 한계: llama.cpp는 JSON Schema의 일부만 지원하고, LM Studio는 7B 파라미터 미만 모델에 주의를 당부하며, 구조가 유효해도 값은 틀릴 수 있습니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama, llama.cpp, LM Studio, vLLM은 모두 구조화된 출력을 지키게 하는 방법으로 JSON 스키마 제약 생성을 문서화하고 있습니다',
          'Ollama 기반 한 프리프린트에서는 `format`의 스키마와 프롬프트의 스키마·예시를 함께 쓴 설정에서 파싱 실패가 가장 적었습니다',
          '제약 디코딩이 제약하는 것은 구조이지 의미가 아니므로 값은 여전히 코드에서 검증해야 합니다',
          '문서화된 한계: llama.cpp의 JSON Schema 부분 지원, 7B 미만 모델에 대한 LM Studio의 주의, 토큰 한도, vLLM의 추론 모델 관련 유의점',
          'PromptQuorum은 어떤 모델도 시험하지 않았고 순위도 매기지 않습니다. 실제로 배포할 실행 환경에서 자신의 스키마로 후보를 시험하십시오',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama, llama.cpp, LM Studio, vLLM은 로컬 LLM에 구조화된 출력을 지키게 하는 방법으로 JSON 스키마 제약 생성을 문서화하고 있으며, 프롬프트의 스키마와 코드의 검증은 여전히 필요합니다.' },
          { type: 'plain-terms', text: '쉽게 말해, 서빙 도구는 모델을 유효한 JSON으로 제한할 수 있지만, 그것만으로 값이 정확해진다는 것을 보여 주는 자료를 PromptQuorum은 읽지 못했습니다.' },
        ],
      },
      bestApproach: {
        id: 'best-approach',
        title: '문서화된 방식: 제약 디코딩',
        content: [
          '<strong>후속 코드가 출력을 자동으로 파싱한다면 서빙 도구의 스키마 제약 설정을 쓰고, 프롬프트에도 필드를 설명하십시오.</strong> Ollama, LM Studio, vLLM 문서에는 JSON 스키마로 응답 형식을 강제하는 설정이 있고, llama.cpp README에는 JSON Schema의 일부를 문법으로 변환하는 방법이 적혀 있습니다. 도구가 사용하려는 모든 스키마 기능을 지원하는지는 별개의 문제입니다(아래 한계 참조).',
          '한 프리프린트가 Ollama로 이를 시험했습니다(LLMStructBench, arXiv, 2026년 2월 16일 제출, 22개 모델, 5가지 설정). `format`에 전체 JSON 스키마를 넣고 프롬프트에도 스키마와 예시 객체를 넣은 조합에서 완전한 파싱 실패가 가장 적었습니다(18건). `format` 매개변수 없이 프롬프트에 스키마와 예시를 넣은 설정은 1,597건이었고, 저자들은 이를 주로 Phi3 계열 탓으로 봅니다. 저자들의 채점에서는 프롬프트 전용 설정이 22개 모델 중 11개에서, 조합 설정이 8개에서 최고점을 받았으므로, 읽은 근거로는 제약 디코딩이 명확한 프롬프트를 대체한다고 볼 수 없습니다. PromptQuorum은 자체 시험을 하지 않았습니다.',
          '운영 파이프라인에는 스키마 제약 생성에 더해 구문뿐 아니라 값을 확인하는 검증 단계를 두기를 PromptQuorum은 제안합니다. 빠른 스크립트와 프로토타입에는 프롬프트에 스키마와 예시를 넣고 가끔 재시도하는 방식이 흔한 출발점입니다.',
        ],
      },
      constrainedDecoding: {
        id: 'constrained-decoding',
        title: '제약 디코딩이 중요한 이유',
        content: [
          '모델에게 JSON으로만 답하라고 요청해도 잘못된 형식의 출력이 사라지지는 않습니다. 각 토큰을 고르는 것은 여전히 모델이기 때문입니다. 불필요한 쉼표, 이스케이프되지 않은 따옴표, 빠진 닫는 중괄호 하나만으로도 파싱이 깨집니다. 제약 디코딩은 샘플링 단계를 바꿉니다. llama.cpp README는 모델 출력을 제약하는 문법을 설명하고, LM Studio 문서는 엔드포인트에 JSON 스키마를 주면 LLM이 해당 스키마에 맞는 유효한 JSON으로 응답하게 된다고 말합니다. 이는 도구 개발사의 설명이며, 도구가 사용하는 스키마 기능을 지원하고 생성이 토큰 한도 전에 끝난다는 전제가 필요합니다.',
          '제약 디코딩이 제약하는 것은 구조이지 의미가 아닙니다. 모델은 형식이 올바른 필드에 여전히 잘못된 값을 넣을 수 있습니다. LLMStructBench 초록은 알맞은 프롬프트 전략을 고르면 특히 작거나 신뢰도가 낮은 모델이 구조적으로 유효한 출력을 내는 데 도움이 되지만 의미 오류의 수는 늘어난다고 말합니다. JSON이 파싱되는지만이 아니라 필드 값이 용도에 맞는지도 확인하십시오.',
        ],
      },
      whenPromptingIsEnough: {
        id: 'when-prompting-is-enough',
        title: '프롬프트만으로 충분한 경우',
        content: [
          '사람이 모든 출력을 사용 전에 검토한다면 프롬프트만으로 충분할 수 있습니다. 잘못된 응답은 눈에 띄고 다시 생성할 수 있기 때문입니다. 스키마 설정이 없는 서빙 환경의 일회용 스크립트도 마찬가지입니다. 그런 경우에도 프롬프트에 스키마와 예시를 넣으십시오. 앞서 본 프리프린트에서 스키마와 예시를 넣은 프롬프트 전용 설정은 22개 모델 중 11개에서 최고점을 받았습니다.',
          '잘못된 출력이 파이프라인 실패를 일으키거나, 파싱 오류를 잡아낼 사람이 없는 자동화 시스템에 출력이 전달된다면 스키마 제약 생성으로 전환하십시오.',
        ],
      },
      howToEnable: {
        id: 'how-to-enable',
        title: 'Ollama, llama.cpp, LM Studio, vLLM에서 제약 디코딩을 켜는 방법',
        content: [
          '<strong>Ollama, llama.cpp, LM Studio, vLLM은 모두 제약 생성용 JSON 스키마 매개변수를 문서화하고 있어, 문법을 직접 작성할 일은 드뭅니다.</strong> PromptQuorum은 출처에 적힌 문서 페이지를 2026년 12월 23일에 읽었습니다. 요청에 스키마를 전달하고, 프롬프트에도 기대하는 필드를 설명하며, 파싱된 결과는 자신의 코드에서 검증하십시오.',
        ],
        items: [
          '**Ollama:** API 요청의 `format` 필드를 JSON 스키마로 지정합니다(아무 JSON이나 괜찮다면 `"json"`). Ollama 문서는 스키마를 문자열로 프롬프트에도 전달하는 것이 이상적이라고 하고, 온도를 낮추는 것(예: 0)을 팁으로 꼽으며, 구조화된 출력이 OpenAI 호환 API의 `response_format`으로도 동작한다고 설명합니다. 또한 Ollama 클라우드는 현재 구조화된 출력을 지원하지 않는다고 밝힙니다.',
          '**llama.cpp:** 문법 README에는 명령줄에서 스키마를 주는 `-j` / `--json`(직접 작성한 GBNF 문법이라면 `--grammar` / `--grammar-file`)이 나와 있고, `llama-server`는 완성 엔드포인트에서 `json_schema`를, `/chat/completions`에서 `response_format`을 받습니다. README에 따르면 스키마는 출력만 제약하며 프롬프트에 주입되지 않으므로(도구 호출 제외) 프롬프트에도 구조를 설명하십시오. JSON Schema의 일부만 지원하고 지원하지 않는 기능은 조용히 건너뛴다고 하니, 생성된 문법을 확인하십시오. README에는 문법의 종단 기호가 유니코드 전체 범위를 지원한다고 적혀 있습니다. 또한 README의 스키마 변환 예시에서 생성되는 문자열 규칙 `char`는 `"`, `\\`, DEL, 제어 문자를 제외한 모든 문자를 허용하므로 한글 문자열 값도 문법상 배제되지 않습니다(README는 한글을 따로 언급하지 않습니다). PromptQuorum은 한국어 출력을 직접 시험하지 않았습니다. 다른 llama.cpp 문서에는 선택 사항인 LLGuidance 빌드가 나와 있으며, 그 문서에 따르면 지원하지 않는 스키마는 오류 메시지를 출력하고 조용히 무시되는 키워드는 없습니다(같은 문서에는 오류가 stderr로 출력되고 생성이 계속된다고도 적혀 있습니다).',
          '**LM Studio:** OpenAI 호환 `/v1/chat/completions` 엔드포인트에 `type`을 `json_schema`로 한 `response_format`과 `json_schema` 객체(`name`과 `schema` 포함)를 보냅니다. 문서에 따르면 GGUF 모델은 llama.cpp의 문법 기반 샘플링을, MLX 모델은 Outlines를 사용하며, 특히 7B 파라미터 미만 LLM처럼 모든 모델이 구조화된 출력을 지원하는 것은 아닙니다. 문서는 모델 카드의 README를 확인하라고 권합니다.',
          '**vLLM:** 문서(개발자 미리보기 문서)에 따르면 vLLM은 xgrammar 또는 guidance를 백엔드로 구조화된 출력을 생성합니다. OpenAI 호환 서버에서는 `json_schema`를 담은 `response_format`이나 추가 매개변수 `structured_outputs`(`json`, `regex`, `choice`, `grammar`, `structural_tag`)를 전달합니다. 문서에는 이전의 `guided_json` 계열 필드가 v0.12.0에서 제거되었다는 내용과, 엄밀히 필수는 아니지만 JSON 스키마와 필드를 채우는 방법을 프롬프트에도 알려 주는 편이 보통 더 낫다는 내용이 있습니다.',
        ],
        codeBlock: 'curl http://localhost:11434/api/chat -d \'{\n  "model": "<model-name>",\n  "messages": [{ "role": "user", "content": "Describe Canada as JSON." }],\n  "stream": false,\n  "format": {\n    "type": "object",\n    "properties": {\n      "name": { "type": "string" },\n      "capital": { "type": "string" },\n      "languages": { "type": "array", "items": { "type": "string" } }\n    },\n    "required": ["name", "capital", "languages"]\n  },\n  "options": { "temperature": 0 }\n}\'',
        codeLanguage: 'bash',
      },
      modelChoice: {
        id: 'model-choice',
        title: '모델 선택이 중요할까요',
        content: [
          '<strong>문서는 제약을 서빙 도구 쪽에 두지만 모델 선택은 여전히 중요하며, PromptQuorum은 이 작업을 위해 어떤 모델도 시험하거나 순위를 매기지 않았습니다.</strong> 읽은 출처의 내용은 다음과 같습니다.',
        ],
        items: [
          'LM Studio 문서는 특히 7B 파라미터 미만 LLM처럼 모든 모델이 구조화된 출력을 지원하는 것은 아니라고 말하며, 모델 카드의 README를 참고하라고 안내합니다.',
          'LLMStructBench 프리프린트(arXiv, 2026년 2월 16일 제출, 0.6B에서 70B 파라미터의 오픈 가중치 모델 22개를 Ollama로 실행)는 초록에서, 알맞은 프롬프트 전략을 고르는 것이 모델 크기 같은 일반적인 속성보다 중요하다고 말합니다. 채점에서는 모델마다 우세한 설정이 달랐습니다. 스키마와 예시를 넣은 프롬프트 전용이 11개 모델, `format`의 스키마와 프롬프트 병용이 8개 모델, `"json"` 모드와 프롬프트 병용이 3개 모델이었습니다.',
          'JSONSchemaBench 논문(arXiv, 2025년 2월 27일의 버전 3)은 실제 스키마 1만 개로 제약 디코딩 프레임워크 6종(Guidance, Outlines, Llamacpp, XGrammar, OpenAI, Gemini)을 비교하고, 속도, 스키마 기능 지원 범위, 출력 품질에서 차이가 있다고 보고합니다. 코드는 guidance-ai GitHub 조직에서 공개되고 Guidance는 시험 대상 6종 중 하나이므로, 그 순위는 이해관계가 있는 당사자의 것으로 보아야 합니다. llama.cpp 실행에는 Llama-3.1-8B-Instruct가 쓰였습니다.',
          '제3자 가이드 중에는 구조화된 출력에 적합한 특정 모델을 거명하는 것이 있습니다. PromptQuorum은 그 모델들을 시험하지 않았고 여기서도 거명하지 않습니다. 실제로 배포할 실행 환경에서 자신의 스키마로 후보 두세 개를 시험하십시오.',
        ],
      },
      limits: {
        id: 'limits',
        title: '제약 디코딩이 여전히 실패하는 지점',
        content: [
          '<strong>제약 디코딩이 제약하는 것은 구조이지, 완전성이나 정확성이 아닙니다.</strong> 읽은 출처에 언급된 한계는 다음과 같습니다.',
        ],
        items: [
          '**토큰 한도:** 토큰 한도에서 멈춘 생성은 구조 중간에서 끝날 수 있습니다. DEV Community의 한 개발자 글에는 스키마로 제약한 Ollama 응답이 객체 중간에서 잘린 예가 나와 있으며 `num_predict`를 늘리라고 조언합니다. 출력 한도를 넉넉히 두고 응답이 끝까지 파싱되는지 확인하십시오.',
          '**JSON Schema 부분 지원:** llama.cpp README는 중첩된 `$ref`와 `prefixItems`가 제대로 동작하지 않고, `patternProperties`가 없으며, `minimum`과 `maximum`은 정수에만 해당하고, 패턴은 `^`로 시작해 `$`로 끝나야 하며, 문자열 형식 `uri`와 `email`이 없다고 적고 있습니다. 또한 JSON Schema 사양과 달리 `additionalProperties`의 기본값이 `false`이고, 지원하지 않는 기능은 조용히 건너뛴다고 합니다. 배포할 도구에서 자신의 스키마를 시험하십시오.',
          '**작거나 맞지 않는 모델:** LM Studio는 7B 파라미터 미만 모델에 주의를 당부합니다. 값은 코드에서 검증하고 재시도 경로를 남겨 두십시오.',
          '**추론 모델:** vLLM 문서에 따르면 Qwen3 Coder 모델에서 추론을 켠 경우, 추론 내용이 별도의 `reasoning` 필드로 파싱되지 않으면 구조화된 출력이 비활성화될 수 있으며(v0.11.2 이후), 둘을 함께 쓰려면 `--structured-outputs-config.enable_in_reasoning=True`를 사용하라고 합니다. 또한 추론이나 도구 호출 경계 토큰을 포함하는 사용자 정의 문법에는 토큰 수준의 요소가 필요할 수 있지만, 최종 답변만 제약하는 JSON 스키마는 영향을 받지 않는다고 덧붙입니다.',
          '**틀린 값:** LLMStructBench의 표 III에서는 파싱 실패가 가장 적은 설정(18건)도 전체 시험에서 20,652건의 오류(값 불일치나 불필요한 키)를 기록했으며, 이는 누락된 키 또는 값(1,169건)나 파싱 실패와 따로 집계됩니다. 파싱된다고 해서 정확한 것은 아닙니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '제약 디코딩은 생성 속도를 늦추나요?',
            a: '늦출 수 있습니다. llama.cpp README는 문법에 현재 성능상의 함정이 있다고 말하며, 선택적 반복을 `x? x? x?`로 쓰면 매우 느려질 수 있으니 `x{0,N}`을 쓰라고 권합니다. JSONSchemaBench 논문(Llama-3.1-8B-Instruct, llama.cpp 백엔드)에서 저자들은 Outlines와 Llamacpp가 제약 없는 생성보다 처리량이 크게 낮았다고 보고합니다. 영향의 크기는 도구, 문법, 하드웨어에 따라 다르며, PromptQuorum은 아무것도 측정하지 않았습니다.',
          },
          {
            q: '제약 디코딩은 구문이 유효한 것을 넘어 JSON 값이 정확하다는 것까지 보장하나요?',
            a: '읽은 출처 중 그렇게 말하는 것은 없습니다. 문서는 응답 형식의 강제를 설명하며, LLMStructBench의 집계는 파싱 실패가 가장 적은 설정에서도 틀린 값과 누락된 키가 있음을 보여 줍니다. 값의 정확성을 위해 별도의 검증 단계를 추가하십시오.',
          },
          {
            q: '제약 디코딩에는 특정 모델이 필요한가요, 아니면 어떤 로컬 모델에서나 되나요?',
            a: '제약은 서빙 도구가 적용하지만 지원은 모델마다 다릅니다. LM Studio는 특히 7B 미만 모델처럼 모든 모델이 구조화된 출력을 지원하는 것은 아니라고 하며, LLMStructBench 저자들은 최고점 설정이 모델마다 달랐다고 밝힙니다. 이 작업으로 모델 순위를 매긴 출처를 PromptQuorum은 읽지 못했으며 특정 모델을 거명하지 않습니다.',
          },
          {
            q: '제약 생성에 중첩되거나 복잡한 스키마를 정의할 수 있나요?',
            a: '대체로 가능하지만 한계가 있습니다. llama.cpp README는 객체 배열, 문자열 길이 제한, 정수 범위가 있는 예시 스키마를 문법으로 변환하며, 지원하지 않거나 제대로 동작하지 않는 기능으로 중첩된 `$ref`, `prefixItems`, `patternProperties`, `uniqueItems`, `contains`, `not`, 조건문을 꼽습니다. 깊게 중첩되었거나 조건이 있는 스키마는 배포할 도구에서 시험하고, 필요하면 단순화하십시오.',
          },
          {
            q: 'Ollama에서 JSON 스키마 출력을 요청하려면 어떻게 하나요?',
            a: 'chat 또는 generate 요청의 `format` 필드를 JSON 스키마로(유효한 JSON이면 아무거나 괜찮다면 `"json"`으로) 지정하고, 프롬프트에도 필드를 설명하며, 0 같은 낮은 온도를 고려하십시오. 응답은 Ollama 문서가 보여 주듯 Pydantic이나 Zod 스키마 등으로 자신의 코드에서 파싱하고 검증합니다.',
          },
          {
            q: '같은 스키마가 Ollama, llama.cpp, LM Studio, vLLM에서 모두 동작하나요?',
            a: '항상 그렇지는 않습니다. 읽은 llama.cpp 문서에 따르면 llama.cpp는 JSON Schema의 일부를 지원하고 지원하지 않는 기능은 조용히 건너뛰지만, 선택 사항인 LLGuidance 빌드는 대신 오류 메시지를 출력합니다. vLLM은 백엔드(xgrammar 또는 guidance)를 고를 수 있고, 문서에는 백엔드용 Rust 방식 정규식 구문이 적혀 있습니다. JSONSchemaBench 논문은 프레임워크 간 지원 범위의 차이를 보고합니다. 스키마는 단순하게(평면 객체, 배열, 열거형, 형식이 지정된 필드) 유지하고, 배포할 도구에서 시험하십시오.',
          },
          {
            q: '추론 모델에서도 동작하나요?',
            a: 'vLLM 문서는 추론 파서를 통해 추론 모델에서 구조화된 출력을 쓰는 방법을 설명하며, Qwen3 Coder 모델에서 추론을 켠 경우 추론 내용이 전용 필드로 파싱되지 않으면 구조화된 출력이 비활성화될 수 있다고 경고합니다. Ollama, llama.cpp, LM Studio에 대한 같은 설명은 PromptQuorum이 읽지 못했으므로, 사고 모드를 켠 상태와 끈 상태 모두에서 모델을 시험하십시오.',
          },
          {
            q: 'Ollama의 "json"과 JSON 스키마는 무엇이 다른가요?',
            a: 'Ollama 문서에는 두 가지 설정이 나옵니다. 유효한 JSON이면 무엇이든 되는 `"json"`과, 특정 형태를 지정하는 JSON 스키마입니다. `"json"`에서는 요청에 필드 이름이 없어 프롬프트가 필드 이름의 유일한 안내이고, 스키마 설정은 허용할 필드와 타입도 도구에 알려 줍니다.',
          },
          {
            q: '어떤 실행 환경을 골라야 하나요?',
            a: 'Ollama, llama.cpp, LM Studio, vLLM을 구조화된 출력의 안정성으로 순위 매긴 출처를 PromptQuorum은 읽지 못했고 측정도 하지 않았습니다. 네 가지 모두 문서화된 JSON 스키마 설정이 있으므로, 이미 배포 중인 실행 환경에서 시작해 그곳에서 자신의 스키마, 모델, 토큰 한도를 시험하십시오.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Ollama: Structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — `format`, 스키마 예시, 팁, 클라우드 관련 안내(2026년 12월 23일에 읽은 내용)',
          '[llama.cpp: Grammars and JSON schemas](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md) — GBNF, `-j`, 지원되는 JSON Schema 일부, 알려진 공백, 성능 관련 안내(2026년 12월 23일에 읽은 내용)',
          '[llama.cpp: LLGuidance support](https://github.com/ggml-org/llama.cpp/blob/master/docs/llguidance.md) — 선택적 백엔드, 스키마 오류 시 동작(2026년 12월 23일에 읽은 내용)',
          '[LM Studio: Structured output](https://lmstudio.ai/docs/developer/openai-compat/structured-output) — `response_format`, GGUF와 MLX 엔진, 모델 관련 주의(2026년 12월 23일에 읽은 내용)',
          '[vLLM: Structured outputs](https://docs.vllm.ai/en/latest/features/structured_outputs.html) — 백엔드, `structured_outputs`, 추론 모델(개발자 미리보기 문서, 2026년 12월 23일에 읽은 내용)',
          '[JSONSchemaBench (arXiv 2501.10868)](https://arxiv.org/abs/2501.10868) — 스키마 1만 개에서의 제약 디코딩 프레임워크 6종(버전 3, 2026년 12월 23일에 읽은 내용)',
          '[LLMStructBench (arXiv 2602.14743)](https://arxiv.org/abs/2602.14743) — Ollama로 실행한 22개 모델, 5가지 프롬프트 설정(프리프린트, 2026년 12월 23일에 읽은 내용)',
          '[DEV Community: Structured output from local LLMs (Ollama + Zod)](https://dev.to/pavelespitia/structured-output-from-local-llms-json-that-never-breaks-ollama-zod-5d09) — 잘린 응답의 예(2026년 12월 23일에 읽은 내용)',
        ],
      },
    },
  },
}
