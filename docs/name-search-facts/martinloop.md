# MartinLoop (read for /power-local-llm/martinloop-review)

## 1. Not said up front
- The home page says of OpenAI-compatible providers ("Hosted and local endpoints"): "Full governed workspace editing on this path is being hardened before we promote it, so we do not claim it as a finished coding worker yet." | https://martinloop.com/ | read 2026-12-25
- On that path MartinLoop sends a bounded repository snapshot and applies only admitted repository-relative text edits from a structured edit contract. | https://github.com/Keesan12/martin-loop/blob/main/docs/reference/model-support.md | read 2026-12-25
- Developer Pro (hosted dashboard) is $49 per month; Growth is a waitlist; Enterprise is contact sales; the CLI is free. | https://martinloop.com/pricing | read 2026-12-25

## 2. Known problems
- The install page says Node.js 18+, while the npm package 1.0.0 declares node >=20 and the quickstart says Node.js 20+. | https://martinloop.com/install ; https://www.npmjs.com/package/martin-loop ; https://github.com/Keesan12/martin-loop/blob/main/docs/getting-started/quickstart.md | read 2026-12-25
- The website footer shows v0.9.0 while npm and GitHub releases show 1.0.0 (27 November 2026). | https://martinloop.com/ ; https://github.com/Keesan12/martin-loop/releases | read 2026-12-25
- Open issues on GitHub: we found none; the open items were two dependency pull requests. | https://github.com/Keesan12/martin-loop/issues | read 2026-12-25

## 3. Reasons for care
- README: anonymous usage telemetry is enabled by default on a fresh interactive install, held until a one-time disclosure is shown; opt out with `martin telemetry off`, DO_NOT_TRACK=1 or MARTIN_TELEMETRY_DISABLED=1. Lists what is sent and never sent. | https://github.com/Keesan12/martin-loop#telemetry--privacy | read 2026-12-25
- Privacy policy (dated 4 April 2026): Core "runs locally by default and does not send data to MartinLoop servers unless you connect it to the managed product or separately enable an optional hosted service or integration." This differs from the README's telemetry section. | https://martinloop.com/privacy | read 2026-12-25
- VERIFIED means only that the configured checks passed. | https://martinloop.com/faq | read 2026-12-25
- A bearer key is only sent over HTTPS to remote endpoints; a remote endpoint without a key needs MARTIN_OPENAI_AUTH_POSTURE=remote_no_auth; loopback needs no key. | npm package martin-loop 1.0.0, dist/vendor/contracts/openai-auth-posture.js | read 2026-12-25
- Terms: governing law Ontario, Canada. | https://martinloop.com/terms | read 2026-12-25

## 4. Alternatives (and when each is better)
- opencode: when the local model itself should be the coding agent. | /power-local-llm/opencode-review
- goose: a local-first agent with Ollama support. | /power-local-llm/goose-review
- Emdash: a desktop app that runs several agent CLIs in parallel. | /power-local-llm/emdash-review
- opcode: a desktop GUI with usage tracking for Claude Code. | /power-local-llm/opcode-review

## 5. What our page adds
- The limit of the local-model path, the telemetry default next to the privacy policy wording, the Node.js version difference and a comparison with four reviewed tools.
