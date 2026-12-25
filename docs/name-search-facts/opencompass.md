# OpenCompass (read for /power-local-llm/opencompass-review)

## 1. Not said up front
- Code benchmarks execute model-written code: the MBPP evaluator uses Python exec in a separate process | https://github.com/open-compass/opencompass/blob/main/opencompass/utils/code_execution.py | read 2026-12-25
- With an API model or API judge, prompts, reference answers and outputs go to that service | https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/llm_judge.md | read 2026-12-25
## 2. Known problems
- Open user report: a comparison change rejects some correct MBPP reference solutions (issue 2747) | https://github.com/open-compass/opencompass/issues/2747 | read 2026-12-25
## 3. Reasons for care
- Docs point to a Docker code-evaluation service (HumanEval-X) to avoid running generated code in a development environment | https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/code_eval.md | read 2026-12-25
- No list of supported operating systems is stated | https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md | read 2026-12-25
## 4. Alternatives (and when each is better)
- Promptfoo: testing your own prompts. Opik: tracing an application. Agenta: prompt management. | existing PromptQuorum reviews | read 2026-12-25
## 5. What our page adds
- Code execution, data flow and isolation advice in one place.
