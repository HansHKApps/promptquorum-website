# Agent Safehouse (read for /power-local-llm/agent-safehouse-review)

## 1. Not said up front
- Network access is open by default; the overview names exfiltration of readable files as not prevented | https://agent-safehouse.dev/docs/overview | read 2027-01-01
## 2. Known problems
- `sandbox-exec` is marked DEPRECATED | `man sandbox-exec`, macOS 27 | read 2027-01-01
- Writable `uvx`/`pipx` caches allow cache poisoning | https://agent-safehouse.dev/docs/overview | read 2027-01-01
## 3. Reasons for care
- Site banner says "0% chance"; README calls it a hardening layer, not a perfect security boundary | https://github.com/eugene1g/agent-safehouse | read 2027-01-01
## 4. Alternatives (and when each is better)
- nono: Linux too, keeps API keys outside the sandbox. Apache Maka: a whole agent workspace with OS sandboxing.
## 5. What our page adds
- Defaults, limits and alternatives in one place, 9 languages.
