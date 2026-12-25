# Memmy Agent (read for /power-local-llm/memmy-agent-review)

## 1. Not said up front
- With a registered account, requests go through the maker's model proxy and request and response content may be stored | https://memmy.bot/privacy/en/ (effective 2026-06-16) | read 2026-12-25
- If the Improvement Program (Share data) is enabled, conversation content and memory data may be used to train models; it is off by default | same | read 2026-12-25
- Account mode: certain data may be synchronized to cloud servers in China; Chinese law governs | https://memmy.bot/terms/en/ | read 2026-12-25
- Releases 1.3.0 and 1.3.1 attach no Intel Mac installer although the website offers "Mac x64" | https://github.com/MemTensor/memmy-agent/releases ; https://memmy.bot/ | read 2026-12-25

## 2. Known problems
- User report, open: interactive memory retrieval times out after a fixed 8 seconds | https://github.com/MemTensor/memmy-agent/issues/1112 | read 2026-12-25

## 3. Reasons for care
- User report, open, no reply seen: local memory search may accept requests from web pages when no token is set | https://github.com/MemTensor/memmy-agent/issues/463 | read 2026-12-25
- Terms: the software can manipulate files and run commands; memory injection may modify other agents' config files | https://memmy.bot/terms/en/ | read 2026-12-25

## 4. Alternatives (and when each is better)
- LongMemory: a memory engine to wire into your own agent | /power-local-llm/longmemory-review
- Letta: building stateful agents | /power-local-llm/letta-review
- Locul: desktop personal assistant | /power-local-llm/locul-review
- Rowboat: assistant built around work data | /power-local-llm/rowboat-review

## 5. What our page adds
- The difference between key mode and account mode, from the privacy notice and terms.
