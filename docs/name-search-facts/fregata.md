# Fregata (read for /power-local-llm/fregata-review)

## 1. Not said up front
- The license heartbeat (about every 6 hours) cannot be disabled while the app stays activated; telemetry is on by default (opt-out with FREGATA_TELEMETRY_DISABLED=1); a daily update-manifest fetch; a restart after more than 7 days offline needs the network | https://docs.fregata.app/reference/privacy-and-telemetry/ | read 2026-12-26
- $10 covers 12 months of updates; versions released inside the window keep working; renewal for another year is $10 | https://fregata.app/terms and https://docs.fregata.app/guides/updates-and-renewals/ | read 2026-12-26
- Apple Silicon (M1+) and macOS 14+ only; Intel not supported; about 2 GB disk | https://docs.fregata.app/reference/system-requirements/ | read 2026-12-26
- Sold only on fregata.app, not the Mac App Store | https://fregata.app/terms | read 2026-12-26
- Frigate Python core is open source; macOS port, Apple Silicon optimizations and the Fregata brand are proprietary | https://fregata.app/ | read 2026-12-26
## 2. Known problems (open on 2026-12-26)
- Open item: request to store environment variables and other sensitive values in the macOS Keychain | https://github.com/3rdBitLabs/Fregata/issues/55 | read 2026-12-26
- Open feature request: media should not have to be in a subfolder | https://github.com/3rdBitLabs/Fregata/issues/111 | read 2026-12-26
## 3. Reasons for care
- Terms: the user alone is responsible for video-surveillance, privacy, employment and notice-of-recording laws; 3rd Bit Labs gives no legal advice; not a substitute for a monitored security service | https://fregata.app/terms | read 2026-12-26
- Remote access options include port forwarding; website recommends Tailscale or another VPN | https://fregata.app/ | read 2026-12-26
- Apple Home (when enabled) sends video to Apple devices and, away from home and with HomeKit Secure Video, via Apple's services | https://fregata.app/privacy | read 2026-12-26
- Governing law New Mexico, U.S.A. (HQ flag US) | https://fregata.app/terms | read 2026-12-26
## 4. Alternatives (and when each is better)
- Frigate in Docker (open source, MIT), Scrypted, Blue Iris (Windows), Viseron | our directory entries | read 2026-12-26
## 5. What our page adds
- Heartbeat and update-window facts, data flow and the camera-law caution in one place.
