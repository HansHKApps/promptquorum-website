# Harly (read for /power-local-llm/harly-review)

## 1. Not said up front
- Evaluations show evidence coverage next to the score; no score when under half of the criteria weight has a verdict | https://docs.harly.dev/product/ai-features | read 2027-01-02
- Localhost and private-network model servers are blocked unless HARLY_ALLOW_LOCAL_LLM=1 | https://docs.harly.dev/product/ai-features | read 2027-01-02
- v0.7.0 runs 15 database migrations and removes webhook delivery bodies older than 90 days by default | https://github.com/Vytral/harly/releases/tag/v0.7.0 | read 2027-01-02

## 2. Known problems
- User report (open): an Admin cannot invite or promote another Admin | https://github.com/Vytral/harly/issues/138 | read 2027-01-02

## 3. Reasons for care
- Public beta; no hosted service or SLA | https://github.com/Vytral/harly (README) | read 2027-01-02
- AI hiring tools can fall under GDPR / EU AI Act (general statement, not legal advice)

## 4. Alternatives (and when each is better)
- Greenhouse, Lever, Ashby, Workable (hosted; Harly's site compares itself with them): when a vendor should run the service. Reactive Resume and Resume Matcher are applicant-side tools, not ATS.

## 5. What our page adds
- Server needs, local-model switch, data sent to the AI provider and upgrade effects in one place. Not tested.
