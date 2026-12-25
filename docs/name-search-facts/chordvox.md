# ChordVox (read for /power-local-llm/chordvox-review)

## 1. Not said up front
- Diagnostics (error reports and native crash dumps) default to on for new installs from 1.5.147; an earlier "off" setting without a preference marker is switched on once on upgrade | https://chordvox.com/privacy.html (§5, updated 2026-12-12) | read 2026-12-25
- AI polish, own API keys and local language models, batch file transcription and Prompt Studio are Pro features; Free outputs the raw text | https://chordvox.com | read 2026-12-25
- Pro prices are shown in CNY (21/month, 188/year, 258 lifetime for v1.x), excl. tax; one device per key; online activation once | https://chordvox.com , https://chordvox.com/terms.html | read 2026-12-25

## 2. Known problems
- macOS builds are self-signed, not Apple-notarized; first launch needs "Open Anyway". No Intel Mac build | https://github.com/GravityPoet/ChordVox | read 2026-12-25

## 3. Reasons for care
- README calls diagnostics telemetry "opt-in", the privacy policy says default on | README and privacy page | read 2026-12-25
- Native crash dumps are not text-filtered and may contain personal content from memory; server access logs with IP addresses kept 190 days | https://chordvox.com/privacy.html | read 2026-12-25
- NOTICE: derived from the MIT-licensed OpenWhispr project; community source is AGPL-3.0 | https://github.com/GravityPoet/ChordVox/blob/main/NOTICE | read 2026-12-25

## 4. Alternatives (and when each is better)
- OpenWhispr (mobile iPhone app too), Handy (MIT, free), SpeakoFlow (MIT, free, meeting notes) | our directory entries | read 2026-12-25

## 5. What our page adds
- The diagnostics default, the README/privacy difference and the Free/Pro split in one place.
