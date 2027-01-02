# Applire (read for /power-local-llm/applire-review)

## 1. Not said up front
- Employers and dates are not written by the model; they are copied from the profile | https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md | read 2027-01-02
- A whole application costs a few cents to about $0.50 at the AI provider; a ChatGPT or Claude subscription is not a key | https://applire.de/en/ | read 2027-01-02
- Applire sets Ollama's context size per call (code comment: Ollama's default of 4,096 tokens cuts off longer text) | https://github.com/Applire/Applire/blob/main/applire/llm/providers.py | read 2027-01-02
## 2. Known problems
- Beta; apps are unsigned; Mac app is Apple-chip only; no data carried over from 0.48 | https://github.com/Applire/Applire | read 2027-01-02
- Open issues include a deleted certificate still listed below the letter (#965, user/maker report) | https://github.com/Applire/Applire/issues/965 | read 2027-01-02
## 3. Reasons for care
- Cover letter, headline and summary may contain something without evidence | https://applire.de/en/ | read 2027-01-02
- Database and API key unencrypted; one server password opens all profiles; cloud providers receive file text, answers and ad | https://github.com/Applire/Applire/blob/main/SECURITY.md | read 2027-01-02
- Local models not measured by the maker | https://github.com/Applire/Applire | read 2027-01-02
## 4. Alternatives (and when each is better)
- Resume Matcher: one master resume with an ATS score. Reactive Resume: editor-first builder, usable online. Dossier: application tracking.
## 5. What our page adds
- The date/employer copy rule, limits, costs and data flow in one place, in 9 languages.
