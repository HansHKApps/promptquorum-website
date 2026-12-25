# Shiyin (read for /power-local-llm/shiyin-review)

## 1. Not said up front
- The English home page says transcription is "Accurate on Mandarin mixed with English" and gives no error rates; the README's known-limits list reports about 36% word errors for Breeze on a public four-person English meeting excerpt (AMI) and about 29% character errors on a remote-recorded six-person Chinese meeting | https://github.com/juinwei7/Shiyin (README, section "已知限制") | read 2026-12-25
- Requires macOS 26 or later and Apple Silicon; no Intel Mac | https://shiyin.weibuilds.com/en/ (FAQ "Does it run on an Intel Mac?") | read 2026-12-25
- Notes need a summarizer: own Claude/ChatGPT/Gemini plan or key, or an OpenAI-compatible address (Ollama, LM Studio); "Don't summarize" gives a transcript only | https://shiyin.weibuilds.com/en/ | read 2026-12-25

## 2. Known problems
- Live transcript while recording uses the system recognizer, ignores the glossary, often misses English technical terms | README "已知限制" | read 2026-12-25
- Speaker identification: quiet speakers in short, one-person-dominated recordings can be merged into others | README "已知限制" | read 2026-12-25
- Versions older than 5.5.3 need a manual download to update (signature change) | https://shiyin.weibuilds.com/en/changelog/ and README | read 2026-12-25
- Not yet: other meeting languages, Japanese and Korean interfaces, calendar integration | README "已知限制" | read 2026-12-25
- 6.3.3 (2026-12-22) was an urgent fix: meetings moved to the cloud or deleted under company policy could be deleted on restart (affected 5.7.0 and later) | changelog | read 2026-12-25

## 3. Reasons for care
- Notes step sends transcript text, notes, glossary and meeting details to the chosen provider; recordings are not sent | README "資料與隱私" | read 2026-12-25
- Mac and Windows apps send daily anonymous usage statistics (no meeting content), can be turned off | https://shiyin.weibuilds.com/en/privacy/ (last updated 2026-12-23) | read 2026-12-25
- iPhone app: final transcription and notes run on a server (Shiyin Cloud or company server) after sign-in and opt-in; cloud transcription on servers in Taiwan, recordings deleted afterwards | privacy policy | read 2026-12-25
- Optional MCP connection lets AI tools read meetings; read-only by default | README | read 2026-12-25
- Licence AGPL-3.0; versions up to 5.5.0 were MIT | README | read 2026-12-25
- Maker: individual developer, no company name, address or country in the policy | privacy policy | read 2026-12-25

## 4. Alternatives (and when each is better)
- Anarlog: open-source meeting notepad with Windows and Linux builds (beta) | /power-local-llm/anarlog-review
- Meeting Transcriber: MIT-licensed Mac menu bar tool | /power-local-llm/meeting-transcriber-review
- MacWhisper: Whisper transcription of files on Mac/iPhone/iPad | /power-local-llm/macwhisper-review

## 5. What our page adds
- The maker-reported error rates next to the requirements and the data flow in one place, plus a comparison with three reviewed alternatives. No testing claim; no prices stated (cloud plans are billed in NT$ / App Store prices).
