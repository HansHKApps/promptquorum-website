# AudioBud (read for /power-local-llm/audiobud-review)

## 1. Not said up front
- No Mac download is published although the site shows a macOS release candidate; v0.6.5 assets are Windows only | https://github.com/jamditis/audiobud/issues/357 , https://github.com/jamditis/audiobud/releases/tag/v0.6.5 | read 2026-12-25
- Microsoft Store serves 0.4.4; GitHub is at 0.6.5; Store installs check the signed update feed | https://apps.microsoft.com/detail/xpff8hfmd98gnd , https://github.com/jamditis/audiobud#readme | read 2026-12-25
- Requirements: Windows 10/11 x64, 4 GB RAM and disk minimum | https://github.com/jamditis/audiobud/blob/main/SYSTEM_REQUIREMENTS.md | read 2026-12-25

## 2. Known problems
- Open issue #357: published Mac download status is wrong on site and README | https://github.com/jamditis/audiobud/issues/357 | read 2026-12-25
- Open issue #344: unknown whether ONNX engines run on x64 CPUs without FMA3/AVX2 (not used on the page) | https://github.com/jamditis/audiobud/issues/344 | read 2026-12-25
- Direct downloads may trigger SmartScreen | https://github.com/jamditis/audiobud#readme | read 2026-12-25

## 3. Reasons for care
- Optional post-processing sends transcript text to the chosen provider, including cloud providers; off by default | https://audiobud.amditis.tech/privacy.html | read 2026-12-25
- Automatic update checks on by default for NSIS installs | https://audiobud.amditis.tech/privacy.html | read 2026-12-25

## 4. Alternatives (and when each is better)
- Handy: upstream project; better on Mac or Linux | https://github.com/cjpais/Handy | tile verified 2026-12-12
- OpenWhispr, Amical: meeting notes / Mac and Windows with cloud tier | PromptQuorum tiles

## 5. What our page adds
- Version and platform status side by side (Store vs GitHub vs Mac), and when to use Handy instead.
