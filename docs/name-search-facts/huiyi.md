# HuiYi (read for /power-local-llm/huiyi-review)

## 1. Not said up front
- Live notes and automatic after-meeting notes are on by default in settings; 0.8.16 added the automatic-notes switch | https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/Settings.cs , releases/tag/v0.8.16 | read 2027-01-02
- Free translators are public web services (Google, Bing, Yandex, Tencent, Volcano); translation off by default | src/HuiYi.Core/MachineTranslators.cs, Settings.cs | read 2027-01-02
- Separate sticky-notes window hidden from screen shares, recordings, screenshots by default (toggle) | releases/tag/v0.6.27, src/HuiYi.Core/StickyNotes.cs | read 2027-01-02
## 2. Known problems
- Mac builds not notarized | README | read 2027-01-02
- The 2026-12-25 gap (no Mac files in 0.8.10) is gone: 0.8.16 has both DMGs | releases | read 2027-01-02
## 3. Reasons for care
- Remote recognition and Soniox send audio out; voiceprint vectors sync with meetings, encryption optional | README | read 2027-01-02
- No privacy policy or imprint page found | huiyi.cturing.cn | read 2027-01-02
## 4. Alternatives (and when each is better)
- Meetily (also Linux), OpenWhispr (also Linux and iOS, dictation), OpenOats (Mac, Markdown) | our tiles and reviews | read 2027-01-02
## 5. What our page adds
- Default settings and translation route checked in source; no testing claimed.
