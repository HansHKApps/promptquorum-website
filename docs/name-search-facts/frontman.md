# Frontman — name-search fact file

## 1. Not said up front
- Custom OpenAI-compatible providers are rejected if the address is localhost, .local, .internal or a private IP range | https://github.com/frontman-ai/frontman/blob/main/apps/frontman_server/lib/frontman_server/public_url.ex | read 2026-12-25
- Paid hosted subscriptions are offered to businesses and professionals only, not consumers; prices exclude VAT | https://frontman.sh/terms/ | read 2026-12-25
- .env files inside the source root are not excluded from the file tools | https://frontman.sh/docs/using/limitations/ | read 2026-12-25
- Self-hosting with the supplied production setup still sends server errors to Frontman's Sentry project and needs a WorkOS account | https://frontman.sh/docs/reference/self-hosting/ | read 2026-12-25

## 2. Known problems
- Open issue 1333: "OAuth sign-in stuck on Loading" (reported, not verified by us) | https://github.com/frontman-ai/frontman/issues/1333 | read 2026-12-25

## 3. Reasons for care
- The WordPress plugin writes changes into the connected installation | https://wordpress.org/plugins/frontman-agentic-ai-editor/ | read 2026-12-25
- The server carries AI Supplementary Terms on top of AGPL-3.0 | https://github.com/frontman-ai/frontman | read 2026-12-25

## 4. Alternatives (and when each is better)
- Cline: when the work is in VS Code or JetBrains and the model must run locally | https://www.promptquorum.com/power-local-llm/cline-review | read 2026-12-25
- Kilo Code: editor and terminal agent with autocomplete | https://www.promptquorum.com/power-local-llm/kilo-code-review | read 2026-12-25
- OpenCode: terminal agent with local models | https://www.promptquorum.com/power-local-llm/opencode-review | read 2026-12-25

## 5. What our page adds
- Reads the address check in the server source and sets it against the maker's local-model statements | https://frontman.sh/vs/v0/ | read 2026-12-25
