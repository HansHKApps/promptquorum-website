# Resume Matcher (read for /power-local-llm/resume-matcher-review)

## 1. Not said up front
- Cloud providers receive the whole resume incl. contact details; no redaction | https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/ | read 2027-01-02
- Resume content stored unencrypted in SQLite/Docker volume; API keys encrypted | same article | read 2027-01-02
## 2. Known problems
- Maker: small local models struggle with structured edits; CPU runs can take minutes | same article | read 2027-01-02
## 3. Reasons for care
- Claude-subscription option may breach Anthropic's rules, per README | https://github.com/srbhr/Resume-Matcher | read 2027-01-02
- No login; loopback only by default (1.4.0) | releases/tag/v1.4.0 | read 2027-01-02
- No privacy policy page found | resumematcher.fyi | read 2027-01-02
## 4. Alternatives (and when each is better)
- Reactive Resume (editor, online or self-hosted, mobile apps); Dossier (application tracking) | our tiles | read 2027-01-02
## 5. What our page adds
- Data flow, account-rule warning and model caveats in one place; no testing claimed.
