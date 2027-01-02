# Local Studio (read for /power-local-llm/local-studio-review)

## 1. Not said up front
- Fork of T3 Code; agent UI, terminal, source control and mobile app are upstream work | README | read 2027-01-02
- At least one agent CLI must be installed and signed in | README | read 2027-01-02
## 2. Known problems
- Windows builds not yet code-signed | README | read 2027-01-02
## 3. Reasons for care
- PostHog product usage events on by default; off with T3CODE_TELEMETRY_ENABLED=false | docs/user/telemetry.md, AnalyticsService.ts at v3.0.3 | read 2027-01-02
- One-click controller install runs over SSH on tailnet machines; shared fleet key | README, docs/local-studio/controller.md | read 2027-01-02
- The site privacy page does not mention the usage events | localstudio.ai/privacy | read 2027-01-02
## 4. Alternatives (and when each is better)
- T3 Code (upstream), OpenCode, OpenHands | our tiles | read 2027-01-02
## 5. What our page adds
- Usage events, remote install and fork origin in one place; no testing claimed.
