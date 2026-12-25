# Vigil SOC (read for /power-local-llm/vigil-soc-review)

## 1. Not said up front
- Some integrations have never been run against a live instance (no free one to test against). | https://github.com/Vigil-SOC/vigil#readme | read 2026-12-25
- Setup needs Docker, Node.js 20+ and Git; no default model, chat and runs refuse until one is chosen. | https://github.com/Vigil-SOC/vigil#readme | read 2026-12-25
- Single-VM minimum in the deployment guide: 4 cores, 8 GB RAM, 50 GB SSD. | https://vigilsoc.org/docs/deployment/ | read 2026-12-25
## 2. Known problems
- Windows via WSL2 is stated as not yet tested on a Windows machine. | https://github.com/Vigil-SOC/vigil#readme | read 2026-12-25
- Desktop app is built by the user; local builds are not notarized, macOS may report it as damaged. | https://github.com/Vigil-SOC/vigil#readme | read 2026-12-25
- Tool calling through Ollama is marked model-dependent. | https://vigilsoc.org/docs/bifrost/ | read 2026-12-25
## 3. Reasons for care
- README: no confidence score auto-approves an action. Home page: actions wait for a person unless the autonomy setting lets the run act. | https://github.com/Vigil-SOC/vigil#readme , https://vigilsoc.org | read 2026-12-25
- Cloud model providers and enabled integrations receive data you send them; the software sends nothing to the project. | https://vigilsoc.org/privacy/ | read 2026-12-25
- Provided as is; model output can be wrong and needs qualified review. | https://vigilsoc.org/terms/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- No other SOC platform found in our directory. Agent Zero, Frona and IntentKit are general agent platforms, better when findings and cases are not needed. | /power-local-llm/agent-zero-review | read 2026-12-25
## 5. What our page adds
- Setup needs, project-stated limits, data flow and general-agent alternatives in 9 languages. Nothing was installed or tested.
