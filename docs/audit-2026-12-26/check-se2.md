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


## Round 2 (re-check of 7045b981f, 9c9aa0641, 0f37bd866)

**RESULT: FAIL** - all round-1 CRITICAL/HIGH/MEDIUM items are fixed; one HIGH remains, in local-llm-hardware-guide.ts.

### Round-1 items: fixed
Read as changed text in en, de, fr, es, pt, ar, ja, zh, ko: C1-C3, H1-H6, M1-M4 and the "thousands of hours" LOW.
The invented Tom's caveat and the "(October 2026)" label are gone; the Arabic buying guide body carries the new prices;
new prices are attributed to Tom's and the BuySellRAM entry is narrowed to used and other new prices.
Risk review of these changed sentences: no new CRITICAL or HIGH. RTX 5070 Ti $1,399 / 5080 $1,999 in the hardware guide match the tracker.
The guide's tracker URL (/pc-components/gpus/lowest-gpu-prices-tracking) resolves and is the same page (dateModified 2026-12-21).
best-qwen-model-for-coding.ts equals origin/main, no conflict markers. The changed source files parse;
protected-pages check, month drift and test:article-skin pass; neither the hardware guide nor the qwen page is held or protected.

### HIGH (section E, R6 + R20): hardware guide RTX 5070 and RX 9070 XT contradict the tracker
Yes, both conflict. Tracker (21 Dec): RTX 5070 $919, RX 9070 XT $999. Guide: ~$880 and ~$820-930 (the whole range is below the
lowest listing). best-gpus-for-local-llms in this same branch now says $919 for the 5070. The sentences saying the 9070 XT
"dodged the shortage" / "largely avoided the price spike" are false: $999 is about 67% above its $599 MSRP, the same as the 5070
($919 vs $549). This is unchanged text left in a changed page.

Fix in src/lib/local-llms/articles/local-llm-hardware-guide.ts.

1. Replace `880` with `919` on lines 243, 252, 322, 988, 1232, 1241, 1311, 1978, 2222, 2231, 2301, 2968, 3212, 3221, 3291, 3958, 4204, 4213, 4283, 4950, 5194, 5203, 5273, 5941, 6187, 6196, 6266, 6934, 7178, 7187, 7257, 7924, 8169, 8178, 8248, 8760.
2. Apply the sentence edits below (they quote the text as it is now, before step 3).
3. Then replace `820–930` with `999` on lines 124, 244, 253, 1113, 1233, 1242, 2103, 2223, 2233, 2242, 3093, 3213, 3222, 4085, 4205, 4214, 5075, 5195, 5204, 6068, 6188, 6197, 7059, 7179, 7188, 8050, 8170, 8179 (this keeps each locale's "~$" / "約$" / "美元" wrapper).

en:
- L124: `GDDR6 has dodged most of the shortage, making it noticeably cheaper than the RTX 5070 Ti at similar VRAM`
  -> `it sits well above its $599 MSRP but below the RTX 5070 Ti at similar VRAM`
- L244: `GDDR6 has largely dodged the shortage, so it is listed below the RTX 5070 Ti at similar VRAM`
  -> `it is listed below the RTX 5070 Ti at similar VRAM, although also well above its $599 MSRP`
- L263: `AMD\'s GDDR6-based RX 9070 XT is a notable exception: it has largely avoided the price spike.`
  -> `AMD\'s GDDR6-based RX 9070 XT has not escaped the price rise either.`
- L263: after `and of an RTX 5070 Ti at $1,399.` insert ` It lists an RTX 5070 at $919 (MSRP $549) and an RX 9070 XT at $999 (MSRP $599).`
- L263: `Prices for the RTX 5070, RX 9070 XT, RTX 6000 Ada and A100`
  -> `Prices for the RTX 6000 Ada and A100`

es:
- L1113: `la GDDR6 ha esquivado la mayor parte de la escasez, lo que la hace notablemente más barata que la RTX 5070 Ti con una VRAM similar`
  -> `cuesta mucho más que su MSRP de $599, pero menos que la RTX 5070 Ti con una VRAM similar`
- L1233: `la GDDR6 ha esquivado en gran medida la escasez, por lo que figura por debajo de la RTX 5070 Ti con una VRAM similar`
  -> `figura por debajo de la RTX 5070 Ti con una VRAM similar, aunque también muy por encima de su MSRP de $599`
- L1252: `La AMD RX 9070 XT, basada en GDDR6, es una excepción notable: ha evitado en gran medida el pico de precios.`
  -> `La AMD RX 9070 XT, basada en GDDR6, tampoco se ha librado de la subida de precios.`
- L1252: after `RTX 5070 Ti en $1.399.` insert ` El mismo rastreador sitúa la RTX 5070 en $919 (MSRP $549) y la RX 9070 XT en $999 (MSRP $599).`
- L1252: `Los precios de la RTX 5070, la RX 9070 XT, la RTX 6000 Ada y la A100`
  -> `Los precios de la RTX 6000 Ada y la A100`

ar:
- L2103: `بديل أرخص إلى حد كبير غير متأثر تقريبًا بالنقص`
  -> `بديل أرخص، وإن كان أعلى بكثير من MSRP البالغ $599`
- L2223: `تجنّبت GDDR6 معظم النقص، لذا تُدرج بسعر أقل من RTX 5070 Ti عند VRAM مماثلة`
  -> `تُدرج بسعر أقل من RTX 5070 Ti عند VRAM مماثلة، لكنه أعلى بكثير من MSRP البالغ $599`
- L2242: `غير متأثر تقريبًا بالنقص.`
  -> `لم تسلم هي أيضًا من ارتفاع الأسعار.`
- L2242: after `ولبطاقة RTX 5070 Ti $1,399.` insert ` كما يبلغ أدنى سعر لبطاقة RTX 5070 $919 (MSRP $549) ولبطاقة RX 9070 XT $999 (MSRP $599).`
- L2242: `أسعار RTX 5070 وRX 9070 XT وRTX 6000 Ada وA100`
  -> `أسعار RTX 6000 Ada وA100`

pt:
- L3093: `a GDDR6 escapou da maior parte da escassez, o que a deixa listada abaixo da RTX 5070 Ti com VRAM similar`
  -> `ela custa bem acima do MSRP de $599, mas aparece abaixo da RTX 5070 Ti com VRAM similar`
- L3213: `a GDDR6 escapou em grande parte da escassez, então ela aparece listada abaixo da RTX 5070 Ti com VRAM similar`
  -> `ela aparece listada abaixo da RTX 5070 Ti com VRAM similar, embora também bem acima do MSRP de $599`
- L3232: `é uma exceção notável: ela escapou em grande parte do salto de preços.`
  -> `também não escapou da alta de preços.`
- L3232: after `RTX 5070 Ti por $1.399.` insert ` O mesmo rastreador indica a RTX 5070 por $919 (MSRP $549) e a RX 9070 XT por $999 (MSRP $599).`
- L3232: `Os preços da RTX 5070, RX 9070 XT, RTX 6000 Ada e A100`
  -> `Os preços da RTX 6000 Ada e A100`

de:
- L4085: `GDDR6 ist der Knappheit weitgehend entgangen, wodurch sie bei ähnlichem VRAM deutlich günstiger ist als die RTX 5070 Ti`
  -> `sie liegt deutlich über ihrer UVP von $599, ist bei ähnlichem VRAM aber günstiger als die RTX 5070 Ti`
- L4205: `GDDR6 ist der Knappheit weitgehend entgangen, wodurch sie bei ähnlichem VRAM unter der RTX 5070 Ti gelistet ist`
  -> `sie ist bei ähnlichem VRAM unter der RTX 5070 Ti gelistet, aber ebenfalls deutlich über ihrer UVP von $599`
- L4224: `ist eine bemerkenswerte Ausnahme: Sie ist dem Preisanstieg weitgehend entgangen.`
  -> `ist dem Preisanstieg ebenfalls nicht entgangen.`
- L4224: after `RTX 5070 Ti ab $1.399.` insert ` Die RTX 5070 listet er ab $919 (UVP $549), die RX 9070 XT ab $999 (UVP $599).`
- L4224: `Die Preise für RTX 5070, RX 9070 XT, RTX 6000 Ada und A100`
  -> `Die Preise für RTX 6000 Ada und A100`

fr:
- L5075: `est une alternative moins chère largement épargnée par la pénurie de GDDR7`
  -> `est une alternative moins chère que la RTX 5070 Ti, bien qu’elle aussi très au-dessus de son prix conseillé de $599`
- L5195: `et reste largement épargnée par la pénurie de GDDR7`
  -> `pour moins cher que la RTX 5070 Ti, même si elle aussi dépasse nettement son prix conseillé de $599`
- L5214: `Exception notable : la AMD RX 9070 XT (GDDR6) a largement évité la flambée des prix.`
  -> `La AMD RX 9070 XT (GDDR6) n’a pas non plus échappé à la hausse des prix.`
- L5214: after `et la RTX 5070 Ti à $1,399.` insert ` Il place la RTX 5070 à $919 (prix conseillé $549) et la RX 9070 XT à $999 (prix conseillé $599).`
- L5214: `Les prix des RTX 5070, RX 9070 XT, RTX 6000 Ada et A100`
  -> `Les prix des RTX 6000 Ada et A100`

ja:
- L6068: `GDDR6は不足の影響をほとんど受けておらず、GDDR7不足の影響を大きく受けていない分、割安な代替になっています`
  -> `MSRPの$599を大きく上回るものの、同程度のVRAMのRTX 5070 Tiより安価です`
- L6188: `GDDR6はほぼ不足の影響を受けていないため、同程度のVRAMでRTX 5070 Tiより低い価格で掲載されています`
  -> `同程度のVRAMでRTX 5070 Tiより低い価格で掲載されていますが、MSRPの$599は大きく上回っています`
- L6207: `は注目すべき例外で、価格急騰をほぼ回避しています。`
  -> `も値上がりを免れていません。`
- L6207: after `RTX 5070 Tiが$1,399です。` insert `RTX 5070は$919（MSRP $549）、RX 9070 XTは$999（MSRP $599）です。`
- L6207: `RTX 5070、RX 9070 XT、RTX 6000 Ada、A100の価格`
  -> `RTX 6000 AdaとA100の価格`

zh:
- L7059: `GDDR6 基本躲过了此次短缺，价格明显低于同显存的 RTX 5070 Ti`
  -> `价格远高于 $599 的 MSRP，但仍低于同显存的 RTX 5070 Ti`
- L7179: `GDDR6 基本躲过了短缺，因此在相近显存下挂牌价低于 RTX 5070 Ti`
  -> `在相近显存下挂牌价低于 RTX 5070 Ti，但同样远高于 $599 的 MSRP`
- L7198: `是一个明显的例外：它基本未受此次涨价影响。`
  -> `同样未能避开此轮涨价。`
- L7198: after `RTX 5070 Ti 为 $1,399。` insert `RTX 5070 为 $919（MSRP $549），RX 9070 XT 为 $999（MSRP $599）。`
- L7198: `RTX 5070、RX 9070 XT、RTX 6000 Ada 和 A100`
  -> `RTX 6000 Ada 和 A100`

ko:
- L8050: `GDDR6는 공급 부족의 영향을 대체로 피해 비슷한 VRAM의 RTX 5070 Ti보다 눈에 띄게 저렴합니다`
  -> `MSRP $599보다 훨씬 비싸지만 비슷한 VRAM의 RTX 5070 Ti보다는 저렴합니다`
- L8170: `GDDR6는 공급 부족을 대체로 피해 비슷한 VRAM의 RTX 5070 Ti보다 낮은 가격으로 등록되어 있지만`
  -> `비슷한 VRAM의 RTX 5070 Ti보다 낮은 가격으로 등록되어 있으나 MSRP $599보다는 훨씬 높고`
- L8189: `가격 급등을 대체로 피한 주목할 만한 예외입니다.`
  -> `역시 가격 상승을 피하지 못했습니다.`
- L8189: after `RTX 5070 Ti가 $1,399입니다.` insert ` RTX 5070은 $919(MSRP $549), RX 9070 XT는 $999(MSRP $599)입니다.`
- L8189: `RTX 5070, RX 9070 XT, RTX 6000 Ada, A100의`
  -> `RTX 6000 Ada와 A100의`

### MEDIUM: static deck build table (changed file)
public/presentations/local-llm-hardware-guide-2026-static.html lines 510-511, 661-662, 812-813, 963-964, 1114-1115:
"$1500 entry = RTX 4070 Ti" is impossible (the tracker's lowest 4070 Ti is $1,525 for the card alone), and the article's own build
table uses other cards. Older than this branch. On the $1500 lines replace `'RTX 4070 Ti', 'VRAM': '12 GB'` with
`'RTX 5060 Ti', 'VRAM': '16 GB'` (fr: `'12 Go'` -> `'16 Go'`); on the $2500 lines replace `'RTX 4080'` with `'RTX 5070 Ti'`.

### LOW (not blocking)
- Arabic buying guide L4676: add a comma and "ف": `المذكورة أدناه هي أسعار` -> `المذكورة أدناه، فهي أسعار`.
- Deck "Tom’s 12/21" is a US date form in de/fr; use "21.12." / "21/12".
- Older than this branch: hardware guide JSON-LD says the RTX 5070 runs at ~90 tok/s, the table says ~80.
- The round-1 LOWs the worker lists as not done in status-se2.md remain open.

## Round 3 (re-check of ecf501b73)

**RESULT: PASS** for the Round 2 HIGH and MEDIUM.

- All Round 2 replacements are in local-llm-hardware-guide.ts in en, de, fr, es, pt, ar, ja, zh, ko: RTX 5070 $919, RX 9070 XT $999,
  both named with MSRP in the Tom's warning, "not re-tracked" now lists only RTX 6000 Ada and A100, "dodged the shortage" claims gone.
  No ~$880 or $820-930 left.
- Static deck build table (5 languages): $1500 = RTX 5060 Ti 16 GB, $2500 = RTX 5070 Ti; matches the article.
- No contradiction found from the new prices: tiers still ascend (5060 Ti $829, 5070 $919, 5070 Ti $1,399, 5080 $1,999, 5090 $6,999);
  the 9070 XT at $999 remains a cheaper alternative to the 16 GB mid tier, which is how the text frames it.
- The file parses; protected-pages, month drift and test:article-skin pass. No testing wording changed. No full tsc or build.
- Still open, LOW only: as listed under Round 2.
