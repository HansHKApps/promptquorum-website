# Open Multi-Agent (read for /power-local-llm/open-multi-agent-review)

## 1. Not said up front
- verifyRun() detects drift, not tampering; no hash chain or signature | https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md | read 2026-12-25
- No multi-tenancy, RBAC, authentication, approval UI, bundled database or encryption at rest | docs/self-hosting.md | read 2026-12-25
## 2. Known problems
- User report: run reports success although the requested file was not written (open) | https://github.com/open-multi-agent/open-multi-agent/issues/829 | read 2026-12-25
## 3. Reasons for care
- bash tool is not sandboxed | docs/sandbox-and-shell.md | read 2026-12-25
- Built-in redaction covers credential patterns, not personal data | docs/self-hosting.md | read 2026-12-25
## 4. Alternatives (and when each is better)
- Mastra: broader TypeScript framework with studio
- CrewAI: Python, role-based agents
- LangGraph: explicit state graphs
## 5. What our page adds
- Puts the verification, shell and redaction limits next to the project's claims, in 9 languages
