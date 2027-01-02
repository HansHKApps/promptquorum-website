# Reef (read for /power-local-llm/reef-review)

## 1. Not said up front
- PyPI package predates the docs and has no recipes or examples | https://github.com/Human-Agent-Society/reef | read 2027-01-02
## 2. Known problems
- Refactoring under way; some recipes can fail on main | https://github.com/Human-Agent-Society/reef | read 2027-01-02
## 3. Reasons for care
- Token opens every route when exposed; Docker socket gives full control | https://github.com/Human-Agent-Society/reef/blob/main/docs/getting-started/installation.rst | read 2027-01-02
- Optional OpenTelemetry traces include message content | https://github.com/Human-Agent-Society/reef/blob/main/docs/user-guide/production.rst | read 2027-01-02
## 4. Alternatives (and when each is better)
- Unsloth or Axolotl: one-off fine-tuning. DSPy: prompt optimization in code.
## 5. What our page adds
- GPU needs, limits and data flow in 9 languages.
