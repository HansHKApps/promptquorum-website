# FAISS (read for /power-local-llm/faiss-review)

## 1. Not said up front
- PyPI is the supported install route; conda is being deprecated | https://github.com/facebookresearch/faiss/blob/main/INSTALL.md | read 2026-12-25
- faiss-cpu: Linux, macOS, Windows, Python 3.10+; GPU pip packages Linux x86-64 only | https://github.com/facebookresearch/faiss/blob/main/INSTALL.md | read 2026-12-25
- faiss.ai still recommends conda | https://faiss.ai | read 2026-12-25

## 2. Known problems
- No AMD ROCm package on PyPI listed; ROCm conda package not yet available | https://github.com/facebookresearch/faiss/blob/main/INSTALL.md | read 2026-12-25
- README describes no server or document/metadata store | https://github.com/facebookresearch/faiss | read 2026-12-25

## 3. Reasons for care
- MIT licence | https://github.com/facebookresearch/faiss/blob/main/LICENSE | read 2026-12-25
- No privacy policy found on faiss.ai | https://faiss.ai | read 2026-12-25

## 4. Alternatives (and when each is better)
- Chroma, Qdrant, Milvus, Weaviate (vector databases, existing PromptQuorum reviews) | read 2026-12-25

## 5. What our page adds
- Install route per platform and what to build around the library (not tested)
