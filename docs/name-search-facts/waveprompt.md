# WavePrompt (read for /power-local-llm/waveprompt-review)

Original source: https://www.discodsp.com/waveprompt/ (discoDSP LLC). All pages read 2026-12-27. Not installed or run by PromptQuorum.

## 1. Not said up front
The product page leads with: "Local AI Music Generator for Mac and Windows", "a free app", loops, vocal phrases and songs from a prompt, "prompts, lyrics and audio never leave the machine".
- Needs 16 GB of memory or more on both systems; 32 GB recommended for full songs | https://www.discodsp.com/waveprompt/ (System Requirements) | read 2026-12-27
- About 10 GB of free disk for models and engine, plus 7.3 GB (RS-TW), 12 GB on Mac / 18 GB on Windows (ACE Music); internet for the first model download | https://www.discodsp.com/waveprompt/ (System Requirements) | read 2026-12-27
- Windows: NVIDIA GeForce RTX 30 series or newer with 12 GB of video memory, or an Intel Arc GPU; "Without one of these, WavePrompt runs on the CPU, which is much slower" | https://www.discodsp.com/waveprompt/ | read 2026-12-27
- Mac: Apple Silicon (M1 or later), macOS 14 or later; "Intel Macs are not supported" | https://www.discodsp.com/waveprompt/ | read 2026-12-27
- Release 1.2.2: NVIDIA GPUs with less than 11 GB of video memory use an Intel Arc GPU or the CPU instead | https://www.discodsp.com/changelog/waveprompt/ | read 2026-12-27
- Render time "depends on the chip or graphics card"; no timings given | https://www.discodsp.com/waveprompt/ | read 2026-12-27
- Version 1.4; download server file dates 2026-12-15 (Last-Modified header of WavePromptMac.1.4.dmg 15 Dec 2026 21:36 GMT, 195,019,045 bytes; WavePromptWin.1.4.exe 15 Dec 2026 23:12 GMT, 137,969,800 bytes); page structured data: datePublished 2026-09-26, dateModified 2026-12-16, softwareVersion 1.4.0, price 0.00 USD | https://www.discodsp.com/download/?id=37 and ?id=38 (302 to download.discodsp.com), https://www.discodsp.com/waveprompt/ | read 2026-12-27
- The version history carries no dates | https://www.discodsp.com/changelog/waveprompt/ | read 2026-12-27

## 2. Known problems
- ACE Music (optional model, 1.4) "often picks another key than the one you set"; LoRAs, the piano roll and style strength need YuE2; phrases are at least two bars | https://www.discodsp.com/changelog/waveprompt/ | read 2026-12-27
- Windows: ACE Music is experimental and "has not been tested on NVIDIA cards yet"; needs RTX 20 series or newer with 8 GB video memory, driver 580 or later, 12 GB RAM; does not run on Intel Arc or CPU | https://www.discodsp.com/waveprompt/ | read 2026-12-27
- Earlier fixed bugs (history): renders stopping on macOS 14 (1.2.2), renders stopping when the vocal separation model could not download (1.2.3), loops failing offline at the vocal check (1.2.1) | https://www.discodsp.com/changelog/waveprompt/ | read 2026-12-27
- No source repository linked; no public issue tracker found (support is via the discoDSP site) | https://www.discodsp.com/waveprompt/ | read 2026-12-27 (we found none; not proof there is none)

## 3. Reasons for care
- Model weights of YuE2 "are licensed under CC BY-NC 4.0 with individual creator permission"; individual users "can sell and monetize the songs they generate, with no royalties, and crediting YuE2 is optional" | https://www.discodsp.com/waveprompt/ (Licensing and Credit) | read 2026-12-27
- The public YuE2-3B model card on Hugging Face lists licence cc-by-nc-4.0 (card last modified 2026-10-06) | https://huggingface.co/m-a-p/YuE2-3B | read 2026-12-27
- ACE Music V1 Flash has its own licence (ACE Music v1 Flash Community License); ACE Music "claims no rights in the music made with its model. Neither its model nor its output may be used to train other AI models" | https://www.discodsp.com/waveprompt/ | read 2026-12-27
- RS-TW 2.0x0.75 by Ruach Studio is CC BY-NC-SA 4.0 (optional, 7.3 GB) | https://www.discodsp.com/changelog/waveprompt/ (1.3) | read 2026-12-27
- Network use named in the version history: model downloads (Hugging Face; mirror via HF_ENDPOINT, 1.4), fallback download of the vocal separation model from the discoDSP server (1.2.3), update checks incl. automatic (1.2.0) | https://www.discodsp.com/changelog/waveprompt/ | read 2026-12-27
- Company: discoDSP LLC, 2105 Vista Oeste Suite E 3279, Albuquerque, NM 87120, USA. The legal/privacy page covers the website, cookies and customer data; it does not mention WavePrompt | https://www.discodsp.com/info/ | read 2026-12-27
- robots.txt allows crawling of the product page | https://www.discodsp.com/robots.txt | read 2026-12-27

## 4. Alternatives (and when each is better)
- Remiqora: also local song generation, adds stems and a multitrack editor, runs on Linux too (needs NVIDIA RTX or Apple Silicon); MIT app code | our review remiqora-review, tile read 2026-12-27
- Mirli: speech, voice cloning, music and sound effects in one local studio, MIT app code, Linux too | our review mirli-review, tile read 2026-12-27
- YoVoice: Apache-2.0 studio for speech, voices, songs and scores with local models, also CLI/API/MCP | our review yovoice-review, tile read 2026-12-27

## 5. What our page adds
- Requirements, the model licences and the network use of the maker's own pages in one place, in 9 languages, with the date they were read. The nugget (title): memory, disk and GPU needs.
