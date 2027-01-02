# BAML (read for /power-local-llm/baml-review)

## 1. Not said up front
- A programming language and toolchain, not an end-user app; Boundary Cloud is a paid-beyond-free-tier service | README, pricing | read 2027-01-02
## 2. Known problems
- PyPI baml-py (0.226.3) uses a different version line from the 0.28 toolchain | PyPI, releases | read 2027-01-02
## 3. Reasons for care
- CLI usage analytics on by default; opt-out via `baml telemetry disable` / DO_NOT_TRACK; release wrapper also enables runtime recording, which those switches do not cover | TELEMETRY.md | read 2027-01-02
- Site: recordings go to Boundary Cloud or local SQLite | boundaryml.com | read 2027-01-02
## 4. Alternatives (and when each is better)
- DSPy (optimise prompts in Python), Genkit (SDK), CrewAI (agent teams) | our tiles | read 2027-01-02
## 5. What our page adds
- Telemetry and recording paths explained next to the local-model setup; no testing claimed.
