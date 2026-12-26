# Check of packet 14, round 1 (F0567-F0591): FAIL

Checked commit a3c0a0f04. 25 findings. No article file edited.

## Verdicts

| Finding | Verdict |
|---|---|
| F0567-F0570 | FIXED (F0570: Apple support page re-read 26 Dec) |
| F0571 | FIXED as written (figures match the table). See open item 1 |
| F0572 | FIXED (Ollama GPU docs list RX 7800 XT on Linux and Windows) |
| F0573 | FIXED |
| F0574 | FIXED (scoreboard: 75.57 tok/s) |
| F0575-F0577 | FIXED (electricity arithmetic re-computed, correct) |
| F0578 | SKIPPED WITH GOOD REASON (real testing claim) |
| F0579-F0581 | FIXED |
| F0582-F0584 | SKIPPED WITH GOOD REASON (held page, not touched) |
| F0585 | PARTLY (open item 2) |
| F0586-F0588 | FIXED (new section renders generically, anchor matches TOC) |
| F0589 | PARTLY (open item 4) |
| F0590 | SKIPPED WITH GOOD REASON (dated snapshot, not re-verified) |
| F0591 | FIXED in substance; new Korean grammar error (open item 3) |

## Open items

### 1. Japan GPU page is not consistent and misleads (HIGH)
File: src/lib/prompt-bites/articles/best-gpu-local-llm-japan-price.ts

- The only caveat sits under the price table (EN L120, DE L367, same line in the other locales). Lead, meta description, TLDR, FAQ and verdict still present about ¥45,000 as the basis of the "best value" pick.
- The budget matrix (EN L235, DE L468) still sends a ¥30,000-50,000 budget to a new RTX 3060 at Tsukumo or Dospara. The page's own cited source says ¥69,800.
- "Prices have moved since August" is not supported. gpuprix (read 26 Dec) gives a 3-month median of ¥69,800 and a 12-month low of ¥55,800. The 12-month window includes August, so it does not confirm the ¥45,000 August figure at all.
- At ¥69,800 new, the gap to the RTX 4060 Ti 16GB (¥72,000 on the page) is ¥2,200, so the ranking needs a new look.

Fix, option A (preferred, price hold is suspended): take current prices for all five cards from dated sources, redate, and redo the pick, the matrix and the affiliate priceRange values in all 9 languages.

Fix, option B (minimum):
1. Replace the added sentence with: "These August figures could not be re-verified. On 26 December 2026, [gpuprix](https://gpuprix.com/ja/japan/gpus/geforce-rtx-3060-12gb) listed the cheapest new RTX 3060 12GB in Japan at ¥69,800, with a 12-month low of ¥55,800."
2. Matrix: replace "¥30,000–50,000 → new RTX 3060 12GB at Tsukumo or Dospara" with "about ¥70,000 → new RTX 3060 12GB (¥69,800 on 26 December 2026) or RTX 4060 Ti 16GB, if the price is close", and remove the overlap with the next step.
3. Put "August 2026 price; higher in December" beside ¥45,000 in the lead, meta description, TLDR and FAQ, all 9 languages.

Both options change a conclusion, so the full risk gate runs again. Then set dateModified (still 2026-11-30 while the text cites 26 December) with check:claims.

### 2. "Matter is layered on top" still in the FAQ, all 9 languages
File: src/lib/smart-home/articles/smart-home-protocols-explained.ts. Same error as F0585: it puts Matter on top of Zigbee and Z-Wave. Replace the Matter clause in "What are smart home protocols?":

| Line | New clause |
|---|---|
| 219 en | while Matter is a standard that runs over Thread, Wi-Fi and Ethernet so that different brands work together. |
| 473 ar | أما Matter فمعيار يعمل عبر Thread وWi-Fi وEthernet ويتيح لعلامات تجارية مختلفة العمل معًا. |
| 727 de | Matter ist ein Standard, der über Thread, WLAN und Ethernet läuft und verschiedene Marken zusammenarbeiten lässt. |
| 981 es | mientras que Matter es un estándar que funciona sobre Thread, Wi-Fi y Ethernet y permite que distintas marcas funcionen juntas. |
| 1235 ko | Matter는 Thread, Wi-Fi, 이더넷 위에서 실행되어 서로 다른 브랜드를 함께 작동하게 하는 표준입니다. |
| 1489 fr | tandis que Matter est un standard qui fonctionne sur Thread, Wi-Fi et Ethernet et permet à différentes marques de fonctionner ensemble. |
| 1743 ja | MatterはThread・Wi-Fi・イーサネット上で動き、異なるブランドを連携させる規格です。 |
| 1997 pt | enquanto o Matter é um padrão que roda sobre Thread, Wi-Fi e Ethernet e permite que marcas diferentes funcionem juntas. |
| 2251 zh | 而 Matter 是运行在 Thread、Wi-Fi 和以太网之上的标准，让不同品牌协同工作。 |

### 3. Korean particles after "5.6" (introduced by F0591)
File: src/lib/local-llms/articles/local-llms-vs-claude-pro.ts
- L2138: "Sonnet 5.6와" -> "Sonnet 5.6과"
- L2150, L2216, L2297: "Sonnet 5.6는" -> "Sonnet 5.6은"

### 4. Laptop hero pictures still carry the stray "?"
File: src/lib/prompt-bites/articles/best-budget-ai-laptop-under-1000.ts. Seen in the en, de, es, fr, pt, ar and zh webp files. No new picture: remove heroImage (and any schema image naming the same file) in those 7 blocks and delete the 7 files after a grep over src/. If the owner prefers to keep the pictures (page is inside the top 200), record that instead and F0589 counts as FIXED.

## Risk gate (risk-checker)

Reading scope: EN of each file read through (very long paragraphs of the context-windows page were clipped). DE read in full for the laptop and mini PC pages, changed passages for the Japan page, and keyword-filtered sentences plus changed passages for the other long files. Other languages: changed passages. Real testing claims not counted. MEDIUM and LOW items were not enumerated.

| File | Gate | CRITICAL | HIGH |
|---|---|---|---|
| best-gpu-local-llm-japan-price | REVIEW | 0 | 1 (open item 1: August price stated in lead, meta, FAQ, contradicted by the cited source; affiliate page) |
| best-budget-gpus-local-llm | PASS | 0 | 0 |
| local-llms-vs-claude-pro | PASS | 0 | 0 |
| easiest-local-ai-app-windows-mac-linux | PASS | 0 | 0 |
| open-generative-ai-review | PASS | 0 | 0 |
| best-budget-ai-laptop-under-1000 | PASS | 0 | 0 |
| best-mini-pc-for-ollama-server-always-on | PASS | 0 | 0 |
| context-windows-explained | PASS | 0 | 0 |
| smart-home-protocols-explained | PASS | 0 | 0 |

Pattern audit, not legal advice.

## Repo checks
- esbuild parse of all 9 changed article files: clean.
- tsc: 2 errors, both missing modules in scripts/test-mcp-spec.ts, none in changed files.
- month drift, test:article-skin, protected pages (8 active, no unrecorded change), page-updater completion: pass.
- check:page-updater also prints "INCOMPLETE" currency-localization lines for five of these files; packet 14 changed no price in them.
- Held page /smart-home/best-local-security-cameras-2027 is not in the diff.

---

# Round 2 (final check): PASS

Checked commit efd3275f9. No article file edited.

## Open items from round 1

| Item | Verdict |
|---|---|
| 1 Japan GPU page | CLOSED. Meta, lead, TLDR, tables, verdicts, matrix, quick answer and FAQ agree in all 9 languages. No August figure left. FAQ counts unchanged per language (6; FR 5, as before the packet), no answer overwritten |
| 2 Matter clause in protocols FAQ | CLOSED (9 languages) |
| 3 Korean particles after "5.6" | CLOSED |
| 4 Laptop hero pictures | CLOSED (7 fields and files removed, no reference left; ja/ko kept) |

## Prices against sources (read 26 December 2026)
- gpuprix: RTX 3060 new ¥69,800; RTX 5060 Ti 16GB ¥124,980; RTX 4060 Ti 16GB ¥224,620; RX 7800 XT ¥225,191. Match.
- Dospara used: RTX 3060 about ¥53,800-54,900; RTX 4060 Ti 16GB ¥114,900-126,900; RX 7800 XT ¥85,900-93,300. Match.
- price-rank RTX 3090 lowest used ¥234,500; corespec-pc auctions 13-16 November ¥188,000-230,000. Match.
- Exchange rates (open.er-api.com): EUR, USD and BRL conversions re-computed, correct within rounding.
- Janpara: online shop suspended, unauthorised-access notices on the page. Match.
- "Cheapest 16 GB found": also checked gpuprix RX 9060 XT 16GB (cheapest in stock ¥96,800), claim not contradicted.

## Risk gate (risk-checker)

best-gpu-local-llm-japan-price: **Risk gate: PASS** (score 9/10; CRITICAL 0, HIGH 0). All 9 language blocks read.
Refresh integrity: removed lines are the replaced prices and the claims tied to them (justified as verified-wrong facts); copy overlap not checked.
Not blocking (MEDIUM): "Tsukumo has the broadest stock" is unsourced (older text); "¥31/kWh" has no source link (older text).
Changed passages of the other files (protocols FAQ, Korean particles, laptop hero removal): no new claim, PASS.
Pattern audit, not legal advice.

## Repo checks
- esbuild parse of all 9 changed article files: clean. JSON files parse.
- protected pages (8 active, no unrecorded change), month drift, test:article-skin: pass.
- No held or control page in the net diff. No deleted picture referenced.

## Note, not blocking
The Japan page still shows dateModified 2026-11-30 although its prices are dated 26 December 2026 (status-p14 records this).
