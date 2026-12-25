# Algernon (read for /power-local-llm/algernon-review)

## 1. Not said up front
- AI functions need a separate Ollama server, local or at OLLAMA_HOST; example default model qwen2.5-coder:1.5b, 637 MiB download at first use | https://github.com/xyproto/algernon#using-ai--llms--ollama | read 2026-12-25
- The project is a general web server first; Ollama is one documented part | https://github.com/xyproto/algernon#readme | read 2026-12-25
## 2. Known problems
- README calls the .prompt format experimental; Ollama must reply within 10 seconds; results cached only while Algernon runs; mixtral example 26 GiB may need much RAM and fast CPU/GPU | same README AI section | read 2026-12-25
- Project website shows version 1.17.5 while the release is 1.19.4 (website is a README rendering) | https://algernon.roboticoverlords.org | read 2026-12-25
## 3. Reasons for care
- Defaults: / public, /data and /repos user permissions, /admin admin; HTTPS only with certificate and key | README "Design decisions" | read 2026-12-25
- Licence BSD-3-Clause | https://github.com/xyproto/algernon/blob/main/LICENSE and README | read 2026-12-25
- No telemetry statement either way; no privacy or imprint page on the website (404) | https://algernon.roboticoverlords.org/privacy | read 2026-12-25
## 4. Alternatives (and when each is better)
- Dyad, bolt.diy, Open Design (prompt-to-app builders); Ollama (the model server) | our reviews | read 2026-12-25
## 5. What our page adds
- Ollama requirement, experimental prompt format, 10-second limit and default permissions in one place. HQ: no country anywhere; no flag.
