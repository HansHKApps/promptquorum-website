# Independent check: se2 (section E), 2026-12-26

## Verdict: FAIL

Price source re-fetched: https://www.tomshardware.com/news/lowest-gpu-prices, page dated 21 December 2026.
Confirmed: 5090 $6,999, 4090 $4,799, 5080 $1,999, 5070 Ti $1,399, 5070 $919, 4070 Ti Super $1,499, 4080 Super $1,977, 5060 Ti 16 GB $829. No used prices and no "may not be current" caveat on the page.

Short paths below: LL = src/lib/local-llms/articles, PL = src/lib/power-local-llm/articles.
BUY = PL/best-gpu-buying-guide-local-llm-2026.ts, RTX = LL/rtx-5090-vs-rtx-4090-local-llm.ts, BGPU = LL/best-gpus-for-local-llms.ts,
ROI = LL/gpu-vs-ai-subscription-roi.ts, BIZ = LL/private-local-ai-for-business.ts, CLOUD = LL/local-llm-vs-cloud-gpu-cost.ts, BUDGET = LL/best-budget-gpus-local-llm.ts.

## CRITICAL

C1. RTX: invented statement about Tom's Hardware, all 9 languages (BuySellRAM's caveat was carried over to the new source). In ja and ko the sentence is also cut off.
Lines 99 (en), 364 (es), 639 (ar), 914 (de), 1179 (fr), 1454 (ja), 1729 (zh), 2004 (pt), 2279 (ko). Delete the clause; keep the sentence end:
- en: ", and [Tom’s Hardware](URL) says the 4090 figure may not be current." -> "."
- es: ", y [Tom’s Hardware](URL) advierte de que la cifra de la 4090 puede no estar vigente." -> "."
- ar: "، ويقول [Tom’s Hardware](URL) إن رقم 4090 قد لا يكون محدَّثًا." -> "."
- de: "; laut [Tom’s Hardware](URL) ist der 4090-Wert womöglich nicht mehr aktuell." -> "."
- fr: ", et [Tom’s Hardware](URL) précise que le chiffre de la 4090 n\'est peut-être plus à jour." -> "."
- ja: "[Tom’s Hardware](URL)は4090の値が。" -> delete
- zh: "，且[Tom’s Hardware](URL)称4090的数字可能已过时。" -> "。"
- pt: ", e [Tom’s Hardware](URL) avisa que o valor da 4090 pode não estar atualizado." -> "."
- ko: "[Tom’s Hardware](URL)는 4090 수치가." -> delete

C2. BUY, Arabic body not updated (only the tier headings and the new source sentence were). The page now says prices are from Tom's of 21 December and shows other numbers, against its own headings.
- 840 -> 829: lines 4634, 4637, 4671, 4766, 4882, 4891 (first 840 only; ~800 stays), 5172
- 7100 -> 6999: lines 4634, 4638, 4669, 4673, 4814, 4966, 4978, 5164, 5188
- 1500 -> 1399 (RTX 5070 Ti): lines 4672, 4696, 4790, 4924
- 1599 -> 1499 (RTX 4070 Ti Super): lines 4672, 4696, 4782, 4925
- 4800 -> 4799: lines 4673, 4806, 4965 (first occurrence only; "لدى تجار التجزئة" is dated BuySellRAM history), 5188
- keep 7100 at line 5024 (BuySellRAM history)
- line 5218: the laptop link title still says 1,500 and is correct as it is (see H3)

C3. BUY, Tom's figures attributed to BuySellRAM, all languages (quick answer, snapshot bullet, FAQ; English lines 76, 108, 602).
- L76 (and each locale's quick answer): after the first sentence's "(collected 10-11 December 2026), " the text presents $829 and $6,999 as BuySellRAM figures. Replace the opening "According to BuySellRAM's lowest US asking prices (collected 10-11 December 2026), an RTX 3060 12 GB" with "New prices for the 16 GB and larger cards named here are Tom’s Hardware figures of 21 December 2026; other prices are BuySellRAM asking prices (10-11 December 2026). An RTX 3060 12 GB" and drop the now repeated last sentence "New prices for ... 21 December 2026."
- L108: "they are US asking prices collected 10-11 December 2026, PromptQuorum did not verify them" -> "apart from the new prices named below they are US asking prices collected 10-11 December 2026, PromptQuorum did not verify any of them". Also delete ", down from an October peak" after $6,999 (that trend is from the BuySellRAM series, not from Tom's).
- L602: "An RTX 5090 launched at $1,999 but lists near $6,999 new. Used asks sat below new on most cards in that data." -> "Used asks sat below new on most cards in that data. Separately, Tom’s Hardware listed a new RTX 5090 at $6,999 on 21 December 2026, against a $1,999 launch price."
- Same three changes in de, fr, ja, zh, es, pt, ar, ko.

## HIGH

H1. BGPU: RTX 5070 row still says $725 while "From" is now defined as Tom's price of 21 December (tracker: $919). Replace 725 with 919 at lines 113 (en), 576 (es), 1041 (ar), 1509 (pt), 1978 (de), 2443 (fr), 2891 (ja), 3309 (zh), 3722 (ko).

H2. ROI seoTitle (page title in search results) still says 3.3 years; the new result is 41-43 months, about 3.5 years. All 9:
- 16: "Break-Even Takes About 3.5 Years"
- 389: "equilibrio en unos 3,5 años"
- 759: "التعادل خلال نحو 3.5 سنوات"
- 1129: "equilíbrio em cerca de 3,5 anos"
- 1499: "Break-even nach etwa 3,5 Jahren"
- 1870: "rentabilisé en 3,5 ans environ"
- 2240: "3.5年で回収"
- 2613: "约3.5年回本"
- 2983: "약 3.5년에 손익분기"

H3. BUY: a price replacement changed the title of a link to the "$1,500" laptop article (slug ...under-1500) to "$1,399". Restore 1500 in the link text: lines 656 (1,500), 1303 (1.500), 1949 (1 500), 2595 (1,500), 3253 (1500), 3899 (1,500), 4558 (1.500), 5877 (1,500).

H4. BUY: enthusiast-tier item still "~$7,100 new" next to $6,999 everywhere else. Line 405 (en), 1051 (de), 1698 (fr), 2344 (ja), 2990 (zh), 3648 (es), 4307 (pt), 5626 (ko) (ar is in C2): 7,100 -> 6,999 in the locale's number format.
Same file, price ranges: '5900-7100' -> '5900-6999' and '325-7100' -> '325-6999' (lines 432, 529-550, locale twins); '2790-4800' -> '2790-4799' (425 and twins); '1275-1500' -> '1275-1399' and '1100-1599' -> '1100-1499' (twins of the high-tier links).

H5. BIZ, Arabic title and meta description still say $205 (body and Latin-script locales say $271). The digits sit inside bidi isolate characters, which is why a search misses them.
- 1437 seoTitle: 205 -> 271
- 1439 metaDescription: "نحو 205 دولارات/شهر" -> "نحو 271 دولارًا/شهر"

H6. RTX source entry labels the 21 December data "(October 2026)". Delete that parenthesis: lines 159 "(October 2026)", 424 "(octubre de 2026)", 699 "(أكتوبر 2026)", 974 "(Oktober 2026)", 1239 "(octobre 2026)", 1514 "（2026年10月）", 1789 "（2026年10月）", 2064 "(outubro de 2026)", 2339 "(2026년 10월)".

## MEDIUM

M1. BUDGET: product cards still carry the removed $617.99 floor. priceRange '618-850' -> '770-850' at lines 16, 17, 436, 810, 1178, 1611, 1989, 2374, 2377, 2807, 3152.
M2. CLOUD: the InsiderLLM source entry still says it supplies 4090 and 5090 prices; only the used 3090 median comes from it, and Tom's is missing from the list. EN line 284: "RTX 3090, 4090 and 5090 new and used price ranges for the purchase-price examples" -> "used RTX 3090 sold-listing median for the purchase-price example"; same in the other 8 (690, 1096, 1502, 1908, 2722, 3536 and the ja/zh entries). Add "[Tom’s Hardware: GPU price tracker](https://www.tomshardware.com/news/lowest-gpu-prices), RTX 4090 and RTX 5090 new prices, 21 December 2026".
M3. BIZ: the English number format was pasted into comma-decimal locales, so "6,999" reads as 6.999 -> wrong: 330 (de) "(6.999 ÷ 36 = 194,4)", 571 (fr) "(6 999 ÷ 36 = 194,4)", 1310 (es) "(6.999 ÷ 36 = 194,4)", 1734 (pt) "(6.999 ÷ 36 = 194,4)".
M4. BUY sources list: add a Tom's Hardware entry (21 December 2026) in all 9, and limit the BuySellRAM entry's "used for the prices in this guide" to the used and remaining new prices.

## LOW (not blocking)
- ROI: "for a $829 GPU" -> "for an $829 GPU" (lines 50, 65). The InsiderLLM source entry still mentions "RTX 5090 retail range" (241 and twins). The Tom's source entry is in English in all 9 languages.
- CLOUD 215/335: "hundreds of hours" reads weakly with a 5,800-hour break-even; "thousands of hours".
- BUDGET lead: "from $769.99 ... to $829" is followed by an $849.99 listing.
- The 18 hero files of the two de-heroed pages are now unreferenced by any article (still listed in src/data/image-dimensions.json).

## Checked and correct
- Break-even maths: ROI (829/240, 41-43 months, 44 and 45 month variants, 5-year totals, 70 months for the 5090), CLOUD (5,800 / 12,400 / 5,300 / 6,400 / 7,300 hours, year-one totals, 5.6 and 11.9 years, 242 and 517 days), BIZ ($271, 54M tokens, 87/93/73 %, 8 months, $466), RTX ($26 vs $24, verdict "new: close" consistent across languages apart from C1), BUY ($480-580 premium).
- Apple and workstation reversals ("used sold below new") agree across languages.
- Section hero images of the changed pages show no superseded price. No linked static deck needed a change.
- Removed heroes: no heroImage or other article reference left.
- No page in pairs[].hold or docs/tests/protected-pages.json is in the diff; check-protected-pages passes. No testing claim was changed.

## Risk gate (risk-checker skill)
Scope stated plainly: the skill's pre-scan was run on both clusters and every HIGH hit on a changed line was read; changed text was reviewed against sources; the English blocks of the ROI, cloud-cost and RTX pages were read in full, other pages and locales were reviewed on changed and price-bearing lines. This is not a sentence-by-sentence read of all 10 files in 9 languages, so no file gets a full-file PASS from this check.

| file | gate on changed text | open items |
|---|---|---|
| rtx-5090-vs-rtx-4090-local-llm | BLOCK | C1, H6 |
| best-gpu-buying-guide-local-llm-2026 | BLOCK | C2, C3, H3, H4 |
| best-gpus-for-local-llms | REVIEW | H1 |
| gpu-vs-ai-subscription-roi | REVIEW | H2 |
| private-local-ai-for-business | REVIEW | H5, M3 |
| local-llm-vs-cloud-gpu-cost | PASS (medium only) | M2 |
| best-budget-gpus-local-llm | PASS (medium only) | M1 |
| best-gpu-for-llm-inference-under-500-2026 | PASS | none |
| apple-mlx-vs-nvidia-cuda-local-llm-2026 | PASS | none |
| local-ai-workstation-build-guide | PASS | none |

The pre-scan HIGH hits on changed lines are scoped wording ("not our tests", "only 32 GB card here") and were not counted.
check:refresh-integrity not run.

## Other checks
- test:article-skin pass; month drift pass.
- check:page-updater reports INCOMPLETE (no local currency or fallback note) for rtx-5090-vs-rtx-4090, apple-mlx-vs-nvidia-cuda and local-ai-workstation-build-guide. Not compared against main, so it may predate this branch; it needs a fix or allowlist entry before a gate run passes.

## Outside this branch (does not count)
LL/local-llm-hardware-guide.ts does conflict with the tracker: "RTX 5070 Ti ~$979" (lines 244, 254, 323, 989 and locale twins) against $1,399 on 21 December 2026. The same lines give the RTX 5080 as ~$1,200-1,600 against $1,999.

Not run: full tsc, build.
