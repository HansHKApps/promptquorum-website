# Code-Graph-RAG (read for /power-local-llm/code-graph-rag-review)

## 1. Not said up front
- PR 4274, merged 2026-12-25, removes the interactive agent and LLM stack from main; release 0.7.294 predates it | https://github.com/vitali87/code-graph-rag/pull/4274 | read 2026-12-25
- --clean deletes every project in the shared graph, after confirmation | https://github.com/vitali87/code-graph-rag | read 2026-12-25

## 2. Known problems
- Open issue: a Python method call bound by heuristic to the wrong function | https://github.com/vitali87/code-graph-rag/issues/3313 | read 2026-12-25

## 3. Reasons for care
- Editing tools write files; releases are frequent | https://github.com/vitali87/code-graph-rag | read 2026-12-25

## 4. Alternatives (and when each is better)
- Graphify, code-review-graph, Repomix (simple packing) | /power-local-llm/*-review | read 2026-12-25

## 5. What our page adds
- Release versus main difference on the chat mode, and where code can leave the machine.
