# AI:GO (read for /power-local-llm/ai-go-review)

## 1. Not said up front
- Release builds are Apache 2.0 but the application source code is not published | https://github.com/lablup/backend.ai-go-releases#readme | read 2027-01-01
- Cloud providers are optional, so not every request has to stay local | https://go.backend.ai/en/ | read 2027-01-01
## 2. Known problems
- Linux AppImage needs glibc 2.39 or newer | https://go.backend.ai/en/ | read 2027-01-01
- No known defects list was checked; none stated on the download page | https://go.backend.ai/en/ | read 2027-01-01
## 3. Reasons for care
- Minimum 8 GB RAM for small 4B to 7B Q4 models, 16 GB or more recommended, 20 GB disk | https://go.backend.ai/en/manual/reference/faq/ | read 2027-01-01
- macOS needs Apple Silicon and macOS 15 or newer | https://go.backend.ai/en/ | read 2027-01-01
## 4. Alternatives (and when each is better)
- LM Studio: established desktop runtime with a large model catalogue
- Jan: open-source chat app
- AnythingLLM: when the task is chatting with documents
## 5. What our page adds
- Pooling of computers on a LAN, engines included, and the licence versus source-code distinction. Not installed or tested.
