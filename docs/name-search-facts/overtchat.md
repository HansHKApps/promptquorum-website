# OvertChat (read for /power-local-llm/overtchat-review)

## 1. Not said up front
- Desktop and mobile apps require an existing server and do not run models on the device | https://overtchat.com/downloads/ | read 2026-12-25
- The Windows installer is unsigned | https://overtchat.com/downloads/ | read 2026-12-25
- The mobile app may send crash reports to Sentry, which can include the server URL | https://overtchat.com/privacy/ | read 2026-12-25
## 2. Known problems
- Windows ARM64 and Linux ARM64 apps are not available yet | https://overtchat.com/downloads/ | read 2026-12-25
## 3. Reasons for care
- The recommended installer pipes a web script into the shell | https://overtchat.com/setup/ | read 2026-12-25
- Requests to a hosted model provider leave your server | https://overtchat.com/privacy/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- Open WebUI (widely used), AnythingLLM (documents), Hollama (small interface).
## 5. What our page adds
- Client-only apps, signing status, server needs and data flow in one place, without testing claims.
