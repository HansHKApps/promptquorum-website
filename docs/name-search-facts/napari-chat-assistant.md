# napari Chat Assistant (read for /power-local-llm/napari-chat-assistant-review)

## 1. Not said up front
- Exact result checks apply only to ordinary NumPy arrays up to one million elements; other code is reported finished, unverified | https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md | read 2026-12-25
- Supported tool actions can execute directly on Enter; generated Python runs only after Run Code | https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md | read 2026-12-25
- Plugin default model is nemotron-cascade-2:30b | https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/tested_models.md | read 2026-12-25

## 2. Known problems
- Failed code may leave partial changes; no automatic rollback | https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md | read 2026-12-25
- Stop does not hard-kill an in-flight model request or tool | https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md | read 2026-12-25

## 3. Reasons for care
- Package classifier: Development Status 3 - Alpha | https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/pyproject.toml | read 2026-12-25
- Model server address is user-set; documented addresses are localhost | https://github.com/wulinteousa2-hash/napari-chat-assistant#readme | read 2026-12-25

## 4. Alternatives (and when each is better)
- AIPOCH Open-Science: research workbench outside napari | PromptQuorum tile
- BambooAI: table data analysis with Python | PromptQuorum tile

## 5. What our page adds
- What is verified and what is not, and which actions run without a review click.
