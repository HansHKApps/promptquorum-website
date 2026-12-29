# TimesheetMe (read for /power-local-llm/timesheetme-review)

Read 2026-12-29. No hands-on test. Maker contact: Chris, by email to hello@promptquorum.com 2026-12-29 (from the product address); the email gives the URL, "closed source, free for 1 client, Pro is $9.95/month", the one-sentence description and the model file. Original source: https://timesheetme.com.

## 1. Not said up front
- The AI is a fine-tune of LiquidAI LFM2.5-1.2B-Instruct, GGUF Q4_K_M, 730,898,464 bytes (731 MB); the repo holds five versions (v1 to v5), the README names v5. | https://huggingface.co/TimesheetMe/timesheetme-lfm2.5-1.2b-release (API tree listing and README) | read 2026-12-29
- The app runs on CPU only; a GPU makes analysis faster, and 12 GB+ of video memory adds software detection and analysis of all displays. | https://timesheetme.com/download/ and https://timesheetme.com/local-ai-timesheet/ | read 2026-12-29
- The model card gives the maker's own figures on held-out synthetic personas: 93.6% project accuracy (including "no project"), 89.9% with degraded project descriptions, 84.0% for personal-life personas. Training data: synthetic screenshots plus pseudonymized real screens. | model card README | read 2026-12-29
- The model card lists English and French; summaries follow the screen language. App interface: English, French, Spanish, German. | model card; https://timesheetme.com/timesheetme-works-seamlessly-on-pc-mac/ | read 2026-12-29
- First launch also reads traces already on the computer (browser history, git commits, recently edited files, calls) to draft the last 30 days; Screen Recording is the only system permission asked for. | https://timesheetme.com/download/ and /timesheet-app-mac/ | read 2026-12-29
- Capture: a screenshot every 5 minutes by default during configured work hours; related captures are grouped into entries every hour by default; every entry is a draft until validated. | https://timesheetme.com/local-ai-timesheet/ and /security/ | read 2026-12-29
- Plans: Free $0 (1 customer, timeline, project detection, CSV export, calendars); Pro $9.95/month (unlimited customers, Excel export, billing rules, invoices, Harvest, Clockify, Toggl Track, FreshBooks, Todoist); Enterprise on request (seats, team deployment, DPA, priority support). USD, excluding taxes. 100% money-back guarantee (maker claim). | https://timesheetme.com/pricing/ | read 2026-12-29
- Installers: Windows TimesheetMe.msix (259,852,668 bytes), Mac TimesheetMe.zip (248,311,660 bytes), both Last-Modified 2026-12-23 on timesheetmeautoupdate.blob.core.windows.net/timesheetme-updates/latest/ (HTTP HEAD 2026-12-29). | https://timesheetme.com/download/ | read 2026-12-29

## 2. Known problems
- No version number is published anywhere (download page, pages, blog, update host); the date of the installers is the only dated release signal. | pages above | read 2026-12-29
- The privacy policy (updated 2026-12-17) is written for macOS: "stored on your Mac", "macOS App Sandbox"; the security page and pricing page cover Mac and Windows. | https://timesheetme.com/privacy-policy/ , /security/ | read 2026-12-29
- The privacy policy says the model download is "~1 GB" from Hugging Face; the model file on Hugging Face is 731 MB; the difference is not explained. | policy section 4c; HF tree | read 2026-12-29
- No Linux version ("Not yet"). | https://timesheetme.com/timesheetme-works-seamlessly-on-pc-mac/ | read 2026-12-29
- No minimum macOS or Windows version and no RAM figure found. | pages above | read 2026-12-29
- No company name, address or imprint found (/imprint and /impressum return 404); footer says "2026 TimesheetMe", the policy says "developed by the TimesheetMe team". | footer, /privacy-policy/ | read 2026-12-29

## 3. Reasons for care
- The terms forbid using the software "to monitor or capture the activity of another person without their knowledge and any consent required by law". | https://timesheetme.com/terms/ (updated 2026-11-11) | read 2026-12-29
- The model licence (TimesheetMe Model License v1.0, plus LFM Open License v1.0 with its commercial-use revenue threshold) allows running the model only inside the app: not in Ollama, LM Studio, llama.cpp, Jan or any other software; no redistribution, fine-tuning or distilling. | model card README and LICENSE | read 2026-12-29
- Terms bar reverse engineering and extracting the AI models. The software is closed source (maker email). | /terms/; maker email | read 2026-12-29
- Optional connections send data out: calendar (Google, Microsoft 365, read-only OAuth with PKCE), timesheet entries (never screenshots) to Clockify, Toggl Track, Harvest, FreshBooks, Todoist if you set up sync. The policy says no analytics, telemetry or crash reporting. | /privacy-policy/ sections 4-5 | read 2026-12-29
- Backups are the user's job: the terms say the maker cannot recover content if the device is lost or the app uninstalled. | /terms/ section 3 | read 2026-12-29
- HQ: terms governed by the laws of the Province of Quebec, courts of Montreal -> flag CA. | https://timesheetme.com/terms/ section 12 | read 2026-12-29

## 4. Alternatives (and when each is better)
- Dayflow (open source MIT, Mac only, journal of your day, local model through Ollama or LM Studio, Pro $20/month cloud analysis): better if you want open source and no billing. | our review dayflow-review | read 2026-12-29
- Backglance (free, GPL-3.0, Mac/Windows/Linux, screen-time reports with local AI): better for open source and Linux. | our review backglance-review | read 2026-12-29
- ReMynd (closed source, Mac/Windows, records screen and calls into a searchable local index, Free + paid from $12/month): better for searching your history instead of billing. | our review remynd-review | read 2026-12-29

## 5. What our page adds
- Puts the model facts (size, licence, languages, maker-measured accuracy) next to the data-flow list, flags the first-launch scan and the in-app-only licence, and compares with three directory siblings; no testing claimed.
