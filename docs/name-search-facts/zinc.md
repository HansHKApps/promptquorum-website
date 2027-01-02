# ZINC (read for /power-local-llm/zinc-review)

## 1. Not said up front
- Server listens on all interfaces; no host or key option found at tag v0.7.0 | src/server/http.zig, main.zig | read 2027-01-02
## 2. Known problems
- macOS = source build or unsigned preview; NVIDIA experimental; 0.7.0 Vulkan not checked on Intel | release notes, docs | read 2027-01-02
## 3. Reasons for care
- Open network port; vendor benchmarks unverified | source, README | read 2027-01-02
## 4. Alternatives (and when each is better)
- Lemonade (also Windows), Ollama (broad), LM Studio (GUI) | our tiles | read 2027-01-02
## 5. What our page adds
- Network binding stated with source; no testing claimed.
