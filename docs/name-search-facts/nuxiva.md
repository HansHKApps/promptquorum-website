# Nuxiva (read for /power-local-llm/nuxiva-review)

## 1. Not said up front
- The free license covers personal home use only; running a business from home is not personal use; commercial use needs a separate written paid license, price unpublished | https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE | read 2026-12-25 (read in full)
- Section 8 of the LICENSE calls it a source-available license with use restrictions, not the MIT License and not an OSI-approved open-source license; the README still says "open-source" | https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE , https://github.com/AprileNunzio/Nuxiva | read 2026-12-25
- Earlier releases distributed under MIT remain under MIT (LICENSE-MIT-LEGACY) | https://github.com/AprileNunzio/Nuxiva | read 2026-12-25
- Interface languages listed: English, Italian, French, Spanish | README, section "Design principles" and NUXIVA_UI_LANG | read 2026-12-25

## 2. Known problems
- Windows server only via WSL2 or the experimental install.ps1; the Android APK and Windows setup file are clients | README section 6, release v5.8.30 | read 2026-12-25
- The one-line install runs a downloaded script with sudo; README offers download, inspect and `--check` first | README section 6 | read 2026-12-25
- Performance figures (reflex path under 1 ms) are the maker's, not measured by PromptQuorum | README | read 2026-12-25

## 3. Reasons for care
- Face recognition, camera recording/NVR, voice and messaging bridges can involve other people's data; data-protection law may apply | README capabilities | read 2026-12-25
- Maker statement "nothing leaves the network unless you connect an external service" is not audited | README section 1 | read 2026-12-25
- Maker: NunzioTech (Nunzio Aprile); terms apply Italian law, courts of Rome; privacy page names no country; no imprint page found | https://nunziotech.com/terms | read 2026-12-25
- Latest release v5.8.30 published 2026-12-15 (Nuxiva.apk, Nuxiva_Setup.exe) | https://github.com/AprileNunzio/Nuxiva/releases | read 2026-12-25

## 4. Alternatives (and when each is better)
- LocalGhost (/power-local-llm/localghost-review): private personal AI server with an Android app, MIT licence, when you want a fully open-source licence.
- Home Assistant Assist (/power-local-llm/home-assistant-assist-review): local voice control inside an existing Home Assistant.
- Open Voice OS (/power-local-llm/openvoiceos-review): open community voice assistant platform for Linux and Raspberry Pi.
- Jarvis (isair) (/power-local-llm/isair-jarvis-review): desktop voice assistant, also non-commercial licence.
(Positioning taken from the directory tiles of those apps, not tested.)

## 5. What our page adds
- The license limits (home use only, business needs a paid license, source-available not open source), the hardware needs and the install steps in one place, each attributed; no hands-on testing was done.
