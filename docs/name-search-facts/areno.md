# AReno (read for /power-local-llm/areno-review)

## 1. Not said up front
- Usage statistics are sent by default; ARENO_USAGE_STATS=0 disables them | https://github.com/inclusionAI/AReno/blob/main/docs/concepts/usage-stats.rst | read 2027-01-02
- On Apple Silicon it runs through MLX in one process; SFT, DPO, GRPO, GSPO and PPO paths | https://github.com/inclusionAI/AReno/blob/main/docs/getting-started/mlx.rst | read 2027-01-02
- `areno-rsi` lets an agent (Pi) train the model that generates its own actions | https://github.com/inclusionAI/AReno/blob/main/docs/concepts/rsi.rst | read 2027-01-02
## 2. Known problems
- pyproject.toml marks the project as alpha | https://github.com/inclusionAI/AReno/blob/main/pyproject.toml | read 2027-01-02
- The README's Docker command names image tag v0.11.0 while the newest release is 0.13.0 | https://github.com/inclusionAI/AReno | read 2027-01-02
## 3. Reasons for care
- Pi can run shell commands on the host; the docs say to use trusted models and prompts | https://github.com/inclusionAI/AReno/blob/main/docs/concepts/rsi.rst | read 2027-01-02
- CPU-only machines and native Windows are not supported | https://github.com/inclusionAI/AReno/blob/main/docs/getting-started/installation.rst | read 2027-01-02
## 4. Alternatives (and when each is better)
- Unsloth (memory-saving fine-tuning), LLaMA-Factory (web UI), Axolotl (YAML configs)
## 5. What our page adds
- Platform support, usage statistics and the RSI caution in one place
