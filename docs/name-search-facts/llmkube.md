# LLMKube (read for /power-local-llm/llmkube-review)

Product: LLMKube, the Kubernetes operator for self-hosted LLM inference by Defilan Technologies LLC (llmkube.com, github.com/defilantech/LLMKube). Version 0.11.4.

## 1. Not said up front
- The router-proxy does not authenticate callers | https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md | read 2026-12-25
- PII/PHI rules read a request header; header-only is the only implemented classification mode, content detection is planned (issue 441, open) | https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md | read 2026-12-25
- The default route is not fail-closed; rules match in order | https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md | read 2026-12-25
- The 100Gi (default request) model cache claim is not removed with the model or by helm uninstall | same | read 2026-12-25

## 2. Known problems
- Pre-1.0: every CRD is v1alpha1, fields can change between minor releases | README | read 2026-12-25
- CI runs no real model and no GPU | README | read 2026-12-25
- Open bug reports include no disk preflight in the Metal agent (issue 2409, 2026-11-04) and a cache claim name oscillation (issue 1139) | https://github.com/defilantech/LLMKube/issues | read 2026-12-25

## 3. Reasons for care
- External router backends send requests to the provider declared there | README | read 2026-12-25
- JWT authentication is documented only for the Gateway data plane; the default data plane is Proxy | docs/site/reference/crds.md | read 2026-12-25
- Website uses Plausible analytics and Netlify hosting | https://llmkube.com/privacy | read 2026-12-25

## 4. Alternatives (and when each is better)
- GPUStack: GPU cluster manager with a web interface | /power-local-llm/gpustack-review | read 2026-12-25
- KServe: broader Kubernetes model serving platform | /power-local-llm/kserve-review | read 2026-12-25
- exo: split one model across your own devices without Kubernetes | /power-local-llm/exo-review | read 2026-12-25
- LiteLLM: proxy across many model APIs; LLMKube can use it as a backend | /power-local-llm/litellm-review | read 2026-12-25

## 5. What our page adds
- Router authentication, header-based PII rules, the leftover cache claim and version requirements in one place.
