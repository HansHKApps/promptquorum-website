# OpenSRE (read for /power-local-llm/opensre-review)

## 1. Not said up front
- The interactive shell opens only for a signed-in OpenSRE account, and asks to connect GitHub | https://www.opensre.com/docs/getting-started/quickstart | read 2027-01-02
- Signing in activates the OpenSRE-hosted model; hosted inference uses OpenSRE credits | https://github.com/Tracer-Cloud/opensre/blob/main/docs/platform/llm-providers.mdx | read 2027-01-02
- Prompt and final response of each turn are logged locally and forwarded as analytics by default; OPENSRE_NO_TELEMETRY=1 stops it | https://github.com/Tracer-Cloud/opensre/blob/main/docs/platform/interactive-shell-privacy.mdx | read 2027-01-02
- Ollama is one of the selectable providers; default llama3.2 | https://github.com/Tracer-Cloud/opensre/blob/main/docs/platform/llm-providers.mdx | read 2027-01-02
## 2. Known problems
- The README calls it a public alpha, not yet fully stable | https://github.com/Tracer-Cloud/opensre | read 2027-01-02
## 3. Reasons for care
- The agent pushes fixes to the pull-request branch and can run remediation actions | https://github.com/Tracer-Cloud/opensre | read 2027-01-02
- We found no public price list (opensre.com/pricing returned 404) | https://www.opensre.com/pricing | read 2027-01-02
## 4. Alternatives (and when each is better)
- HolmesGPT: production incident investigation; Aurora: root cause analysis drafts (our directory entries)
## 5. What our page adds
- Account, credit, telemetry and local-model points in one place; the 30-day CI report up front
