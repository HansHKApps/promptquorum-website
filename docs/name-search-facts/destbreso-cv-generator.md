# CV Generator by destbreso (read for /power-local-llm/destbreso-cv-generator-review)

## 1. Not said up front
- Hosted site offers cloud providers only; data goes through the app's API route | https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md | read 2027-01-02
- Facts-only integrity rules are appended to every generation prompt | https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts | read 2027-01-02
- Printed/exported pages carry a "Built with CV Generator" footer | https://github.com/destbreso/cv-generator/blob/main/components/panels/preview-panel.tsx | read 2027-01-02
## 2. Known problems
- We found no open issues on the repository (GitHub API open_issues_count 0) | https://github.com/destbreso/cv-generator | read 2027-01-02
## 3. Reasons for care
- PRIVACY.md says API keys are in localStorage; code keeps them in memory only | https://github.com/destbreso/cv-generator/blob/main/lib/cv-store.tsx | read 2027-01-02
- Google Analytics ID is the default in self-run copies too | https://github.com/destbreso/cv-generator/blob/main/lib/analytics.ts | read 2027-01-02
- Editor needs a window of at least 1,024 px | https://github.com/destbreso/cv-generator/blob/main/components/desktop-guard.tsx | read 2027-01-02
## 4. Alternatives (and when each is better)
- Reactive Resume (cover letters, mobile apps); Resume Matcher (code checks on rewrites) | our tiles | read 2027-01-02
## 5. What our page adds
- Hosted versus self-run data flow in one place; no testing claimed.
