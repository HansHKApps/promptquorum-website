# 10-language pilot

State on 2027-01-01: Phase 1, article `best-cpu-only-llm` translated into tr, ru, id, hi, vi, zh-tw, nl, it, pl, th.
**Not on the website yet:** no pilot template, routes, switcher, hreflang, sitemap or preview. Nothing reads these files.

Check: `python3 -I docs/pilot/best-cpu-only-llm/check.py tr ru id hi vi zh-tw nl it pl th`
(the 9 zh-tw hits are the month numbers in Chinese dates).

When importing:
1. Table row keys are still English; rename them to the translated column names, by position.
2. Use only `quickAnswerTop.en` (it holds the translation), under the locale's own key.
3. Prefix internal links only where the target is a pilot page in the same language.
4. Keep the English share image (Hindi and Thai render wrong in the generator).

Owner decisions: keep English prices; publish article 1 in all markets; extend risk-checker to the 10 languages
(not done); slim pilot template proposed, not yet confirmed; no Yandex.
