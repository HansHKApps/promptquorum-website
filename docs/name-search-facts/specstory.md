# SpecStory (read for /power-local-llm/specstory-review)

## 1. Not said up front
- CLI usage analytics are on by default | https://github.com/specstoryai/getspecstory/tree/dev/specstory-cli | read 2026-12-25
- Every analytics event lists cli_command (full command line) and project_path (current working directory); sent to PostHog | https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md | read 2026-12-25
- Cursor and VS Code extensions are marked closed source; the CLI is Apache-2.0 | https://github.com/specstoryai/getspecstory | read 2026-12-25
- Resume from another machine and the skills command need Cloud login and a Pro plan | https://github.com/specstoryai/getspecstory/tree/dev/specstory-cli | read 2026-12-25
- Terms (updated 13 October 2026) grant SpecStory a license to use, publish, sell and resell Session Data, also after account termination | https://specstory.com/terms | read 2026-12-25
- Privacy policy (updated 13 October 2026) covers synced session data and retention after account deletion | https://specstory.com/privacy | read 2026-12-25

## 2. Known problems
- User report (open): Cursor string-valued "thinking" drops chat records | https://github.com/specstoryai/getspecstory/issues/443 | read 2026-12-25
- User report (open): watch process shows the cloud token in its command line | https://github.com/specstoryai/getspecstory/issues/274 | read 2026-12-25
- User report (open): history folder is not ignored by Git by default | https://github.com/specstoryai/getspecstory/issues/224 | read 2026-12-25

## 3. Reasons for care
- Logging in enables cloud sync by default; --no-cloud-sync keeps capture local | https://github.com/specstoryai/getspecstory/tree/dev/specstory-cli | read 2026-12-25
- Secret redaction is on by default (maker claim; not tested) | same | read 2026-12-25
- OpenTelemetry only with a configured endpoint; prompt text included then unless disabled | same | read 2026-12-25

## 4. Alternatives (and when each is better)
- Wake (MIT) to search existing agent histories read-only; LongMemory (Apache-2.0) as a self-hosted memory store; Opcode (AGPL-3.0) as a Claude Code GUI; ReMynd to record screen and calls | PromptQuorum directory records and reviews | read 2026-12-25

## 5. What our page adds
- Analytics defaults, cloud license terms and install paths in one place, with comparison to four tools.

Freshness: release v2.17.0, 2026-11-06 (https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0). HQ: US, SpecStory, Inc. (https://specstory.com/terms).
