# Nekko Agent (read for /power-local-llm/nekko-agent-review)

## 1. Not said up front
- Usage and crash reports (PostHog) are on by default during setup, with an off switch. | https://nekkoagent.com/privacy (last updated 2026-12-10) | read 2026-12-25
- macOS builds are Apple silicon only; docs list no minimum RAM or GPU (fit estimator and overload protection exist). | https://github.com/nekko-labs/nekko-agent | read 2026-12-25
- Online providers need their own keys or sign-in (OpenAI, Anthropic, OpenRouter, compatible endpoints, ChatGPT sign-in); Claude plans run through the user's own installed Claude Code. | https://github.com/nekko-labs/nekko-agent | read 2026-12-25

## 2. Known problems
- Signing: README says Windows builds are currently unsigned; docs/signing.md says Authenticode via Azure live since v0.10.1011, Linux unsigned, macOS notarized when secrets configured. Sources disagree; presented as such. | https://github.com/nekko-labs/nekko-agent/blob/main/docs/signing.md | read 2026-12-25
- Offline mode is not an operating-system firewall (docs). Speed claim vs Ollama rests on the project's own benchmarks file (not run). | https://nekkoagent.com/docs | read 2026-12-25

## 3. Reasons for care
- Agent reads/edits files in chosen folders and connects to GitHub, Linear, Slack, Discord, Gmail, Drive. | https://github.com/nekko-labs/nekko-agent | read 2026-12-25
- Phone apps (iOS/Android) are a beta remote control paired to the computer; no local model on the phone is stated. | https://github.com/nekko-labs/nekko-agent | read 2026-12-25
- ChatGPT subscription sign-in is one optional provider among several, not the headline feature (accepted under the brief; flagged to the coordinator). Docs say no Claude plan sign-in or limit pooling. | https://nekkoagent.com/docs | read 2026-12-25
- Maker: Nekko Labs LLC, Wyoming, 30 North Gould Street, Suite N, Sheridan, WY 82801, United States (privacy policy) -> HQ US. | https://nekkoagent.com/privacy | read 2026-12-25
- robots.txt allows all crawlers incl. ClaudeBot and anthropic-ai. | https://nekkoagent.com/robots.txt | read 2026-12-25

## 4. Source and nugget
- originalSource: https://nekkoagent.com/
- nugget: usage and crash reports on by default in setup; README and signing doc disagree on Windows signing.
- EN title: Nekko Agent Review: Usage Reports Are On by Default
- Freshness: release 0.12.1016 on 2026-12-25 (GitHub releases API); MIT; stars 23.
