# Zeraix (read for /power-local-llm/zeraix-review)

## 1. Not said up front
- The local core needs no account; official cloud models need a Google sign-in, which gives Zeraix name, email and avatar. | https://zeraix.com/privacy.html sections 2-3 | read 2026-12-25
- Account data is stored on servers in mainland China; cross-border transfer may occur when using Google sign-in or a model API hosted outside China. | https://zeraix.com/privacy.html section 9 | read 2026-12-25
- Terms are governed by the law of the People's Republic of China; disputes go to the People's Court of Yuhang District, Hangzhou. | https://zeraix.com/terms.html section 14 | read 2026-12-25
- Requirements: macOS 13+ on Apple Silicon; Windows 10/11 x64; 16 GB or more recommended, some smaller models support 8 GB. | https://github.com/zeraix/zeraix#quick-start | read 2026-12-25
- Models are downloaded after install (curated list: Qwen3.6-35B-A3B, Qwen Bonsai 27B, Gemma 4 26B-A4B, Gemma 4 12B, Gemma 4 E4B, LFM2.5-2.6B; community GGUF imports); "Initial setup downloads model and runtime assets". | README | read 2026-12-25
- Latest release v2.3.4 published 2026-10-19; the README download table still names v2.3.1 as Stable. | https://github.com/zeraix/zeraix/releases/tag/v2.3.4 and README | read 2026-12-25

## 2. Known problems
- v2.3.4 fixes a Windows crash ("runtime exited (code=3221225786)") when a command broadcast Ctrl+C. | release notes v2.3.4 | read 2026-12-25
- README: the OS may show a security warning; verify the installer comes from the official repository. | README | read 2026-12-25
- README: "Imparo is not yet the bundled default inference engine"; local inference uses llama.cpp-based runtimes. Apple Silicon optimization results do not establish Windows performance. | README | read 2026-12-25
- No open issues listed by the GitHub API on 2026-12-25 (the count is not a quality signal). | GitHub API | read 2026-12-25

## 3. Reasons for care
- AI can edit files and run terminal commands when you allow it; terms put responsibility for approved actions on the user; approval modes Default, Full trust, Manual approval, Plan. | README and https://zeraix.com/terms.html section 4 | read 2026-12-25
- Optional Gmail plugin can read and send email; tokens stay on the device per the privacy policy. | https://zeraix.com/privacy.html section 4 | read 2026-12-25
- Cloud models, remote MCP servers and web search leave the machine. | README | read 2026-12-25
- Licence Apache-2.0; third-party models keep their own licences. | README | read 2026-12-25

## 4. Alternatives (and when each is better)
- Jan (/power-local-llm/jan-review), LM Studio (/power-local-llm/lm-studio-review), Zeno (/power-local-llm/zeno-review). Existing reviews; not tested against Zeraix.

## 5. What our page adds
- A neutral read of what the local core does and where data goes, including the China-based account storage. No hands-on test.
