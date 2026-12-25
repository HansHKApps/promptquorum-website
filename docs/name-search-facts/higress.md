# Higress (read for /power-local-llm/higress-review)

Original source: https://github.com/higress-group/higress

## 1. Not said up front
- Security advisories published in November 2026 cover gateway plugins (ext-auth bypass, ai-cache responses shared across consumers, basic-auth/hmac-auth/oauth identity handling); fixed versions exist | https://github.com/higress-group/higress/security/advisories | read 2026-12-25
- The default image registry in the quick start is in Hangzhou; North America and Southeast Asia mirrors are listed | https://github.com/higress-group/higress/blob/main/README.md | read 2026-12-25

## 2. Known problems
- See the advisories above; plugin versions are what carry the fixes

## 3. Reasons for care
- A gateway holds provider keys and sits in the request path; the console port should not be exposed openly (our judgement)

## 4. Alternatives (and when each is better)
- LiteLLM: Python proxy for many providers
- Olla: lightweight proxy for local model servers
- Plano: AI-native proxy for agents

## 5. What our page adds
- How to point it at Ollama or vLLM, and which advisory fixes to check

## Freshness
- Release v2.2.8, 2026-11-30 | https://github.com/higress-group/higress/releases/tag/v2.2.8
- Last substantive commit on main 2026-12-10 | https://github.com/higress-group/higress/commits/main
