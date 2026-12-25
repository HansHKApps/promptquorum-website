# Clearcam (read for /power-local-llm/clearcam-review)

## 1. Not said up front
- Remote viewing and app notifications are paid Premium, shown as EUR 1.00 per month | https://clearcam.org | read 2026-12-25
- AI event summaries: settings tooltip says a Clearcam User ID is required | https://github.com/roryclear/clearcam/blob/main/mainview.html | read 2026-12-25
## 2. Known problems
- Windows is struck through in the requirements (ffmpeg fix needed) | https://github.com/roryclear/clearcam | read 2026-12-25
## 3. Reasons for care
- Web server listens on 0.0.0.0:8080; no login or password check found in clearcam.py | https://github.com/roryclear/clearcam/blob/main/clearcam.py | read 2026-12-25
- Alert titles and AI summary text are sent to the notification server as text; clips are encrypted before upload | https://github.com/roryclear/clearcam/blob/main/utils/helpers.py | read 2026-12-25
- The page labelled Privacy Policy holds app terms that forbid modification; repository is GPL-3.0 | https://clearcam.org/privacy | read 2026-12-25
## 4. Alternatives (and when each is better)
- Frigate, Viseron, Scrypted | PromptQuorum reviews | read 2026-12-25
## 5. What our page adds
- Free-versus-paid split, what leaves the network, default storage limit and the missing login
