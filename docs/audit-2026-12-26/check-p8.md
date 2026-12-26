# Packet 8, round 1: independent check

Branch commit checked: 1fac61000 against origin/main. Date: 2026-12-26.

## Verdict: FAIL (2 open items, both wording fixes)

## Findings (34: F0384-F0417)

| Finding | Verdict | Note |
|---|---|---|
| F0384 | FIXED | GitHub API: v5.5.0 stable 2026-12-19, app files 60-152 MB, 29 beta/rc builds before it. `pqReview.version` 5.3.0 stays (version reviewed). v5.6.0-beta4 appeared today; the page's beta3 statement stays true. |
| F0385 | SKIPPED, good reason | MacWhisper sells a one-time purchase next to free and subscription offers. |
| F0386, F0398, F0402 | SKIPPED, good reason | Banner uses `hasMonetisedAffiliateLinks`; without a monetised link it shows the "not enrolled" text. |
| F0387 | FIXED | lmstudio.ai/blog/free-for-work, 2025-07-08, confirmed. |
| F0388-F0395, F0397 | FIXED | All changed passages read in 9 languages. |
| F0396 | PARTLY | See open item 1. |
| F0399, F0403, F0404 | SKIPPED, good reason | Held control pages. |
| F0400, F0401 | FIXED | |
| F0405-F0407, F0409-F0417 | FIXED | Already in origin/main. Spot check only (EN plus string search), not re-read in 9 languages. |
| F0408 | SKIPPED, good reason | Owner rule on testing claims. |

## Open items

### 1. GPU guide: VRAM figures now contradict two card descriptions (F0396)

File: `src/lib/power-local-llm/articles/best-gpu-buying-guide-local-llm-2026.ts`

a) "33B models comfortably" on a 24 GB card, while the list now says 33B needs 22-24 GB. Replace the sentence:

| Line | Old | New |
|---|---|---|
| 404 | Runs 33B models comfortably. | Fits 33B models at Q4, with little headroom. |
| 1050 | Führt 33B-Modelle komfortabel aus. | Fasst 33B-Modelle bei Q4, mit wenig Reserve. |
| 1697 | Exécute confortablement les modèles 33B. | Loge les modèles 33B en Q4, avec peu de marge. |
| 2343 | 33Bモデルを余裕をもって動かします。 | Q4の33Bモデルが収まりますが、余裕はわずかです。 |
| 2989 | 轻松运行 33B 模型。 | 可装下 Q4 的 33B 模型，但余量很小。 |
| 3647 | Ejecuta modelos de 33B con comodidad. | Admite modelos de 33B en Q4, con poco margen. |
| 4306 | Executa modelos 33B com conforto. | Comporta modelos 33B em Q4, com pouca folga. |
| 4965 | تشغّل نماذج 33B بارتياح. | تتسع لنماذج 33B بصيغة Q4 مع هامش ضئيل. |
| 5625 | 33B 모델을 편안하게 실행합니다. | Q4의 33B 모델이 들어가지만 여유는 크지 않습니다. |

b) "16 GB runs a 24B Q4 model with headroom", while the page's rule (0.6 GB per billion plus 2-4 GB) gives 16-18 GB and 22B is "15-17 GB, tight". Delete the clause, including the joining comma, and end the sentence after the "(developer-reported)" bracket. Lines 363, 1009, 1656, 2302 (its own sentence), 2948, 3606, 4265, 4924, 5584.

### 2. Real-ESRGAN: the new plain-terms sentence implies Topaz Gigapixel does not run on your own GPU

File: `src/lib/power-local-llm/articles/real-esrgan-ai-image-upscaler-review.ts`

The page's own table lists Topaz Gigapixel AI as a desktop app. The sentence names running on your own GPU as part of the difference (explicit in zh and ko). Keep "free and open source" as the difference.

| Line | Text after "Topaz Gigapixel AI" should read |
|---|---|
| 62 | , but free and open source. It runs on your own GPU (or CPU). |
| 302 | , nur kostenlos und quelloffen. Es läuft auf der eigenen GPU (oder CPU). |
| 542 | , mais gratuit et open source. Il tourne sur votre propre GPU (ou CPU). (escape as needed) |
| 782 | , pero gratuito y de código abierto. Se ejecuta en tu propia GPU (o CPU). |
| 1022 | , mas gratuito e de código aberto. Roda na sua própria GPU (ou CPU). |
| 1262 | のような有料アップスケーラーと同じ種類の仕事ですが、こちらは無料のオープンソースです。自分のGPU（またはCPU）上で動作します。 |
| 1502 | 等付费放大工具做的是同一类事情，区别在于它免费、开源。它运行在你自己的GPU（或CPU）上。 |
| 1742 | ، لكنه مجاني ومفتوح المصدر. وهو يعمل على معالج الرسوميات لديك (أو المعالج المركزي). |
| 1982 | 같은 유료 업스케일러와 같은 종류의 작업이지만, 무료 오픈소스라는 점이 다릅니다. 자신의 GPU(또는 CPU)에서 실행됩니다. |

## Held pages

No change to any held or frozen control page. No pictures or decks in the diff. `check:protected-pages`: 8 active, no unrecorded change.

## Risk check (risk-checker skill; EN and DE read, other languages changed passages)

| File | Gate | Notes |
|---|---|---|
| best-gpu-buying-guide-local-llm-2026 | Risk gate: PASS | MEDIUM: open item 1. MEDIUM, older text: DE line 1156 says Mindfactory and alternate are often cheaper than Amazon.de, no source. |
| local-ai-image-generation-vs-cloud | Risk gate: PASS | No finding in changed text. |
| local-llm-app-alternatives | Risk gate: PASS | LOW, older text: DE line 474 GreenCube review link lacks `/de/`. |
| real-esrgan-ai-image-upscaler-review | Risk gate: PASS | MEDIUM: open item 2. |
| subtitle-edit-review | Risk gate: PASS | No finding in changed text. |
| t3-code-review | Risk gate: PASS | No finding in changed text. |

Refresh integrity: the script reports FAIL for all six because lines were replaced. The changed lines in the diff are the audit fixes above (plus the Korean won sign in app alternatives), so they are justified. Copy overlap not checked. Unverified citations: the Cursor rename and Cline/Replit dates were taken from `product-status.md`, not re-fetched. Pattern audit, not legal advice.

## Repo checks

- TypeScript: no error in changed files (only two missing-module errors in `scripts/test-mcp-spec.ts`).
- check:page-updater, test:article-skin, test:app-activity, validate-translations, validate-localized-titles:changed, month drift: all pass.

## Note, not blocking

The four `public/images/ai-coding-assistant-*-en.svg` files still name Windsurf and Continue.dev. No article references them.

# Packet 8, round 2: final check

Branch commit checked: 3452523a1 against origin/main. Date: 2026-12-26.

## Verdict: PASS

- Open item 1 (GPU guide): closed in 9 languages. "33B comfortably" is now "fits 33B at Q4 with little headroom", matching the 22-24 GB rule; the "16 GB runs a 24B Q4 model" clause is gone everywhere (no "24B" left in the file), sentences end cleanly.
- Open item 2 (Real-ESRGAN plain terms): closed in 9 languages. "Free and open source" is the only stated difference; running on your own GPU or CPU is a separate sentence.
- No new problem in the changed passages. Both files parse (esbuild).
- Net diff against origin/main: no held page (`pairs[].hold`) and no control page; `check:protected-pages` run again.

## Risk check (risk-checker skill; EN and DE changed sections and summaries, other languages changed passages; round 1 results stand otherwise)

| File | Gate | Notes |
|---|---|---|
| best-gpu-buying-guide-local-llm-2026 | Risk gate: PASS | The older MEDIUM from round 1 (DE Mindfactory/alternate price remark without source) is unchanged, not blocking. |
| real-esrgan-ai-image-upscaler-review | Risk gate: PASS | No finding in changed text. |

Refresh integrity: the script reports FAIL for both because lines were replaced; the replaced lines are the audit fixes and the two round 1 wording items, so they are justified. Copy overlap not checked. Pattern audit, not legal advice.
