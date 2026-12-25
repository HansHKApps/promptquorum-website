# Whisperstream (read for /power-local-llm/whisperstream-review)

## 1. Not said up front
- The official signed installer is handed out after a request form: name or company name and email address. Terms section 4.2 also lists country; the website privacy notice section 3.6 says the form no longer asks for country. | https://whisperstream.io/terms , https://whisperstream.io/privacy-website | read 2026-12-25
- Form details are used to email the person about their experience (and, for organisations, machine count and use); opt-out by reply or mail. Not used for newsletter, advertising or sale. | https://whisperstream.io/privacy-website | read 2026-12-25
- The source code is available without the form; source builds do not update themselves. | https://github.com/lanreal-io/whisperstream (README) | read 2026-12-25
- Local meeting notes need the Customizable (Gemma) model; the default Stream-1 Mini does not draft notes. | https://whisperstream.io/meeting-notes | read 2026-12-25
## 2. Known problems
- Open request: speech models run on CPU only (GitHub issue 21); open request for dictionary sorting (issue 40). User reports / requests. | https://github.com/lanreal-io/whisperstream/issues/21 | read 2026-12-25
- Maker says it is a spare-time project, no promised support or fixes, pull requests not accepted. | README | read 2026-12-25
- Intel Macs are not supported; the Mac version was introduced as a beta with 2.0. | https://whisperstream.io/changelog | read 2026-12-25
## 3. Reasons for care
- On Windows, saving transcripts (and audio) is on by default, encrypted on the computer, kept 7 days unless changed; off on Mac until turned on. | https://whisperstream.io/docs/data/transcript-history | read 2026-12-25
- Optional cloud cleanup and cloud meeting notes send text (not audio) to the chosen provider; on Google's free Gemini tier Google may use and review it. | https://whisperstream.io/meeting-notes | read 2026-12-25
- Support and outreach replies may be drafted with consumer ChatGPT / Claude accounts (website privacy notice 3.7). Not used in the article. | https://whisperstream.io/privacy-website | read 2026-12-25
## 4. Alternatives (and when each is better)
- Superwhisper: when phones or Linux are needed. Handy: free MIT tool with Linux build. VoiceTypr: one-time paid licence. Meetily: meeting notes on Linux too. | our reviews | read 2026-12-25
## 5. What our page adds
- The installer form, default history settings, CPU-only speech models and requirements in one place, with a comparison. Not tested by PromptQuorum.
