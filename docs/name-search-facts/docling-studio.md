# docling-studio (read for /power-local-llm/docling-studio-review)

## 1. Not said up front
- The Ask feature is hidden unless ASK_MODE=visible is set, and written answers need Ollama | https://github.com/scub-france/docling-Studio#readme | read 2026-12-25
- The MCP server is on by default and has no authentication | https://github.com/scub-france/docling-Studio#readme | read 2026-12-25

## 2. Known problems
- Open: the local image downloads its models again instead of using the baked ones | https://github.com/scub-france/docling-Studio/issues/453 | read 2026-12-25
- Open: compatibility break with docling 2.159.2 | https://github.com/scub-france/docling-Studio/issues/547 | read 2026-12-25

## 3. Reasons for care
- Data is lost when the container runs without volumes | https://github.com/scub-france/docling-Studio#readme | read 2026-12-25
- The public demo limits uploads to 20 pages and 50 MB | https://pier-jean-docling-studio.hf.space/api/health | read 2026-12-25
- No privacy policy or legal notice found, so no company country is stated | https://scub-france.github.io/docling-Studio/ | read 2026-12-25

## 4. Alternatives (and when each is better)
- Docling, OpenDataLoader PDF and MinerU, when a library or command line is enough | /power-local-llm reviews | read 2026-12-25

## 5. What our page adds
- The hidden Ask setting, the open MCP server and the memory need before installing.
