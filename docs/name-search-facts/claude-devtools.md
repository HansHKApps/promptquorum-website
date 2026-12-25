# Claude DevTools (read for /power-local-llm/claude-devtools-review)

## 1. Not said up front
- The repository's docker-compose.yml publishes port 3456 without a host address | https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml | read 2026-12-25
- Docker publishes a port given without a host address on all host addresses | https://docs.docker.com/engine/network/port-publishing/ | read 2026-12-25
- The standalone server defaults to HOST 0.0.0.0 and CORS_ORIGIN '*' | https://github.com/matt1398/claude-devtools/blob/v0.6.0/src/main/standalone.ts | read 2026-12-25
- We found no login or token check in the HTTP server code at v0.6.0 (code reading, not run) | https://github.com/matt1398/claude-devtools/tree/v0.6.0/src/main/http | read 2026-12-25
- The README docker run example binds 127.0.0.1; the manual command on the installation page does not | https://github.com/matt1398/claude-devtools#docker--standalone-deployment , https://claude-dev.tools/docs/installation | read 2026-12-25
- Server mode in the desktop app is off by default in v0.6.0 | https://github.com/matt1398/claude-devtools/blob/v0.6.0/src/main/services/infrastructure/ConfigManager.ts | read 2026-12-25
- Claude Code normally keeps local transcripts for 30 days (project docs) | https://claude-dev.tools/docs/log-locations | read 2026-12-25
- Optional session archive stores plain-text copies that may contain secrets; off by default | https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0 | read 2026-12-25

## 2. Known problems
- User reports, open: the local HTTP server has no authentication (versions 0.5.0 and earlier) | https://github.com/matt1398/claude-devtools/issues/253 (also 252, 254) | read 2026-12-25
- User report, open: path-scoped rules counted although never injected, inflating turn 1 token counts | https://github.com/matt1398/claude-devtools/issues/224 | read 2026-12-25
- Users asked in an issue whether the project was dead; v0.6.0 (19 December 2026) followed v0.5.0 (13 May 2026) | https://github.com/matt1398/claude-devtools/issues/233 | read 2026-12-25
- README: macOS first launch needs right-click, Open; Windows SmartScreen may appear | https://github.com/matt1398/claude-devtools#installation | read 2026-12-25

## 3. Reasons for care
- Transcripts can contain prompts, file contents and command output | https://claude-dev.tools/docs/log-locations | read 2026-12-25
- The desktop app checks the GitHub Releases API at launch; SECURITY.md states no other third-party calls and no telemetry | https://github.com/matt1398/claude-devtools/blob/main/SECURITY.md | read 2026-12-25

## 4. Alternatives (and when each is better)
- opcode: a desktop GUI that also runs Claude Code sessions | /power-local-llm/opcode-review
- CodePilot: a desktop client for many AI providers including Ollama | /power-local-llm/codepilot-review
- Langfuse: tracing for applications you build yourself | /power-local-llm/langfuse-review

## 5. What our page adds
- The network exposure of the Docker setup, the one-line fix, and the open user reports in one place. We found no statement about local models in the README or docs pages read.
