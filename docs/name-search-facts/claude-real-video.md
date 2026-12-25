# claude-real-video (read for /power-local-llm/claude-real-video-review)

## 1. Not said up front
- An MCP client may send the returned frames, audio and text to its model provider, and the agent's model may still cost money | https://github.com/HUANGCHIHHUNGLeo/claude-real-video#readme | read 2026-12-25
- A plain pip install has no speech-to-text; ffmpeg is installed separately | same | read 2026-12-25
- crv Pro purchase terms name Python 3.10 to 3.13 as the supported environment; the sales page says 3.10+ | https://leoaido.com/crv-pro/terms/ ; https://leoaido.com/crv-pro | read 2026-12-25

## 2. Known problems
- Fixed in 0.10.8: the local web UI accepted cross-origin requests | https://github.com/HUANGCHIHHUNGLeo/claude-real-video/blob/master/CHANGELOG.md | read 2026-12-25
- Reported and closed: transcription failed silently with PyAV 19 (issue 35) | https://github.com/HUANGCHIHHUNGLeo/claude-real-video/issues/35 | read 2026-12-25

## 3. Reasons for care
- URL input downloads videos; the README says to download only content you have the right to; optional browser cookies for login-gated sources | README | read 2026-12-25
- Every analysis is indexed in ~/.crv/memory.db unless CRV_NO_MEMORY=1 | README | read 2026-12-25
- crv Pro is digital content with no statutory withdrawal period; refund if a core function fails and cannot be fixed | https://leoaido.com/crv-pro/terms/ | read 2026-12-25

## 4. Alternatives (and when each is better)
- OpenChatCut: editing a video with an agent | /power-local-llm/openchatcut-review
- OpenShorts: cutting short clips from long video | /power-local-llm/openshorts-review
- Minutes: recording and transcribing meetings for agents | /power-local-llm/minutes-review

## 5. What our page adds
- Data flow to the model provider, install steps that a one-line install leaves out, and the Pro terms in one place.
