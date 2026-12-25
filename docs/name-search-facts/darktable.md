# darktable (read for /power-local-llm/darktable-review)

## 1. Not said up front
- The export tool of the new darktable-mcp server is reported to write to any caller-supplied path and replace files, even with --read-only (open issue, user report; the 5.8.0 source returns a supplied out_path unchanged) | https://github.com/darktable-org/darktable/issues/23433 | read 2026-12-25
- AI features are off by default; no cloud component, no telemetry (project statement) | https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/ | read 2026-12-25
## 2. Known problems
- 5.8 maintenance branch release notes: macOS bundle lacked the darktable-mcp executable | https://github.com/darktable-org/darktable/blob/darktable-5.8.x/RELEASE_NOTES.md | read 2026-12-25
- No official Intel Mac build after 5.6.1 | https://www.darktable.org/about/faq/ | read 2026-12-25
## 3. Reasons for care
- Windows builds not signed with a trusted certificate; macOS warnings described | https://www.darktable.org/about/faq/ , https://www.darktable.org/install/ | read 2026-12-25
- 5.8 library/config not usable with 5.6 or earlier | https://github.com/darktable-org/darktable/releases/tag/release-5.8.0 | read 2026-12-25
## 4. Alternatives (and when each is better)
- RapidRAW: built-in AI masks, newer editor. digiKam: large collections. ON1 Photo RAW: commercial support. Upscayl: upscaling only. | site reviews and tiles | read 2026-12-25
## 5. What our page adds
- Agent risk, platform limits and alternatives in one place.
