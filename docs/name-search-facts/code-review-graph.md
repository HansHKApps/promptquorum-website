# Code Review Graph (read for /power-local-llm/code-review-graph-review)

## 1. Not said up front
- The ~63x token figure compares with reading every source file; median against a grep-and-read agent is 6.65x (capture of an earlier version) | https://github.com/tirth8205/code-review-graph/blob/main/docs/REPRODUCING.md | read 2026-12-25
- `install` writes MCP entries, hooks, skills and rules-file notes; `--dry-run` shows them | https://github.com/tirth8205/code-review-graph | read 2026-12-25

## 2. Known problems
- Impact recall 1.0 is circular; small edits can cost more; flow detection weak for JavaScript and Go; false positives | README | read 2026-12-25
- Release 2.4.0.1 needs Python 3.10+; default branch already requires 3.11 | README, pyproject.toml | read 2026-12-25

## 3. Reasons for care
- Cloud embeddings opt-in, send names, signatures, docstring summaries, paths | docs/FAQ.md, docs/LEGAL.md | read 2026-12-25
- serve --http --allow-remote has no login | docs/LEGAL.md | read 2026-12-25

## 4. Alternatives (and when each is better)
- Repomix to pack a repo; PR-Agent or OpenQodex when you want the review itself | promptquorum.com tiles

## 5. What our page adds
- Both benchmark baselines side by side with the circular-recall note, and what the installer edits.
