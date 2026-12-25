# Captionshaper (read for /power-local-llm/captionshaper-review)

## 1. Not said up front
- Installers are not signed with a paid Apple or Microsoft certificate: macOS needs right-click Open (or Open Anyway), Windows SmartScreen needs More info then Run anyway; tips are said to pay for signing certificates | https://hollowbit.dev/captionshaper/download.html and /support.html | read 2026-12-25
- Mac version is Apple silicon only (M1 or newer, macOS 12+); Intel Macs are not supported yet | download page | read 2026-12-25
- Speech model (about 570 MB, 60 MB to 1.1 GB by model) is downloaded once from Hugging Face; Windows needs the Microsoft Visual C++ runtime; transcription runs on the processor on Windows | privacy page, download page, FAQ | read 2026-12-25

## 2. Known problems
- All versions 1.0.0 to 1.1.2 are dated 11 November 2026 in the changelog; later commits on GitHub (to 2026-12-21) are not releases | changelog, GitHub | read 2026-12-25
- Accuracy and speed numbers (0.7% word error rate, about 5x real time on Apple silicon, 1-2x on Windows) are the maker's own, on the maker's test clips; not checked | website | read 2026-12-25
- Repo page showed 9 stars | GitHub | read 2026-12-25

## 3. Reasons for care
- Network: one-time model download (Hugging Face) and a daily GitHub version check that can be turned off; no accounts, analytics or tracking per the privacy page | https://hollowbit.dev/captionshaper/privacy.html | read 2026-12-25
- Licence GPL-3.0 (footer and GitHub) | read 2026-12-25
- Site and privacy page name no country; no impressum: HQ country not set.

## 4. Alternatives (and when each is better)
- Buzz (open-source transcription, Linux too), Vibe (several model families, three systems), AutoSubs (links to Resolve/Premiere/After Effects), MacWhisper (Mac-first, freemium) | existing PromptQuorum reviews

## 5. What our page adds
- Unsigned installers, Apple-silicon-only Mac build, model download and network requests in one place, with attributed sources.
