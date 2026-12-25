# Riffado (read for /power-local-llm/riffado-review)

## 1. Not said up front
- Open user report (issue 377, v0.7.1): Ollama rejected the Ogg audio Riffado sent (400 error); WAV/MP3 worked. Current state not checked. | https://github.com/riffado/riffado/issues/377 | read 2026-12-25
- Google/Apple Plaud accounts: the email code returns no recordings; connector extension or pasted token (24 h). | https://github.com/riffado/riffado/blob/main/content/docs/guides/connect-plaud-account.mdx | read 2026-12-25

## 2. Known problems
- Open issue 373 (user report, v0.7.1): email-code connection on some Plaud 4.0 accounts imports nothing while sync reports success. | https://github.com/riffado/riffado/issues/373 | read 2026-12-25

## 3. Reasons for care
- Recordings come through Plaud's cloud; not affiliated with Plaud Inc.; users are responsible for Plaud's terms. | https://github.com/riffado/riffado | read 2026-12-25
- App-layer encryption does not cover audio files. | https://github.com/riffado/riffado/blob/main/content/docs/reference/encryption-at-rest.mdx | read 2026-12-25
- Hosted service operator: PERIER sp. z o.o., Poland; governing law Poland. riffado.com/privacy answered 404 on the read date. | https://github.com/riffado/riffado/blob/main/src/lib/legal/constants.ts | read 2026-12-25

## 4. Alternatives (and when each is better)
- Vibe, TranscriptionSuite, Buzz: file transcription without a recorder account. Meetily: meeting recording on the computer. | PromptQuorum reviews | read 2026-12-25

## 5. What our page adds
- Ollama audio-format report and sign-in limits next to the feature list.
