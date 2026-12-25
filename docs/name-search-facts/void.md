# Void (read for /power-local-llm/void-review)

## 1. Not said up front
- A signed-out desktop app shows a sign-up / log-in screen before the workspace (firstStep returns 'account'; needed = !account || !done) | https://github.com/voideditor/void/blob/main/apps/desktop/src/renderer/welcome/Welcome.tsx and .../src/main/account.ts | read 2026-12-25
- The "without an account" sentence in the privacy policy covers browsing the site and downloading | https://voideditor.com/privacy | read 2026-12-25
- The app is new; the VS Code-based editor is on a legacy branch and backup repo | https://github.com/voideditor/void | read 2026-12-25
## 2. Known problems
- Two open issues listed by `gh issue list` (#1006 model list update, #1005 a feature proposal); few reports is not proof of few bugs | https://github.com/voideditor/void/issues | read 2026-12-25
## 3. Reasons for care
- Desktop analytics on by default (PostHog, US); no prompt text or source code; can be turned off | https://voideditor.com/privacy | read 2026-12-25
- Team GitHub project sessions shared by default once team sharing is on | https://voideditor.com/privacy | read 2026-12-25
- Agents can edit files, run commands, push or merge; some actions run without asking again | https://voideditor.com/terms | read 2026-12-25
## 4. Alternatives (and when each is better)
- Zed (full editor), opencode (terminal), Cline (inside VS Code) | their directory tiles and reviews | read 2026-12-25
## 5. What our page adds
- Account requirement, local-runtime support and the old/new product difference in nine languages.
