# garak (read for /power-local-llm/garak-review)

## 1. Not said up front
- Probe scores have no normalised scale, probes cannot be compared, scores older than six months should not be relied on | https://github.com/NVIDIA/garak/blob/main/FAQ.md | read 2026-12-25
- Dependencies might pull in about 9 GB; a full scan takes hours | https://github.com/NVIDIA/garak/blob/main/FAQ.md | read 2026-12-25
- JSONL reports include all prompts and model responses | https://github.com/NVIDIA/garak/blob/main/FAQ.md | read 2026-12-25

## 2. Known problems
- Open user report: latentinjection translation probes score faithful translations and refusals as successful injections | https://github.com/NVIDIA/garak/issues/2451 | read 2026-12-25
- Open user report: unparseable judge verdict scored as successful attack | https://github.com/NVIDIA/garak/issues/2136 | read 2026-12-25
- Version 0.18.0 changed the default active probes | https://github.com/NVIDIA/garak/releases/tag/v0.18.0 | read 2026-12-25

## 3. Reasons for care
- Test only systems you own or are authorised to test (editorial)
- Optional translation support can call DeepL, NVIDIA Riva or Google Cloud Translation with user keys | https://reference.garak.ai/en/latest/translation.html | read 2026-12-25
- No privacy page on garak.ai (404); HQ flag taken from NVIDIA privacy policy | https://www.nvidia.com/en-us/about-nvidia/privacy-policy/ | read 2026-12-25

## 4. Alternatives (and when each is better)
- Promptfoo: tests kept with code. ChainForge: visual prompt comparison. Langfuse: tracing and evaluation of running apps.

## 5. What our page adds
- Meaning of scores, setup cost and open reports in one place.
