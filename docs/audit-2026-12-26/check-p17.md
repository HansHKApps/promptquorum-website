# Check: packet 17, round 1, F0652-F0673 (26 Dec 2026, commit 7846d2053)

**Verdict: FAIL**

22 findings. FIXED 13 (one of them: finding premise wrong), PARTLY 5 (F0655, F0656, F0659, F0671, F0673), SKIPPED WITH GOOD REASON 4, NOT FIXED 0.

## Per finding

| Finding | Verdict | Note |
|---|---|---|
| F0652 | FIXED (finding premise wrong) | Zed README: "licensed primarily under GPL-3.0-or-later, with Apache-2.0 components where marked"; crates/zed/Cargo.toml: license = "GPL-3.0-or-later" (github.com/zed-industries/zed, read 26 Dec 2026). The correction is right. |
| F0653 | FIXED | github.com/continuedev/continue README: no longer actively maintained, read-only, final 2.0.0 release. |
| F0654 | FIXED | cursor.com: "Cursor is now Grok Build". Bare "Cursor" remains only in the keyword "Zed vs Cursor". |
| F0655 | PARTLY | devin.ai/desktop confirms the rename and the entry names are right, but the link text still reads "Windsurf review" and `check:page-updater` fails on zed-review (fix 5). |
| F0656 | PARTLY | "source-available" removed in all languages; ZH and KO sentences are now broken (fixes 2, 3). |
| F0657 | FIXED | All 9 languages. |
| F0658 | FIXED | No Outlook app-password advice left. |
| F0659 | PARTLY | AR still says the script prints the draft (fix 1). |
| F0660 | FIXED | JA wording note (fix 6, optional). |
| F0661 | FIXED | |
| F0662-F0665 | SKIPPED WITH GOOD REASON | mac-vs-windows-vs-linux is a held page (src/data/seo-holdout.json); unchanged. |
| F0666-F0670 | FIXED | All 9 languages. |
| F0671 | PARTLY | Table match is fixed, but "avoid about 4 bits or lower" now contradicts the recommended Q4_K_M ("4-bit version ... small change") (fix 4). |
| F0672 | FIXED | All 9 languages. |
| F0673 | PARTLY: JA and KO JSON-LD sentences broken (fix 6) | Notebookcheck 1264226 (1 GB $45) and OMG! Ubuntu (2 GB $77.50) checked. |

## Required fixes

1. `src/lib/power-local-llm/articles/local-llm-email-and-calendar-automation.ts:3108` (AR): "ويطبع مسودة رد" -> "ويحفظ مسودة الرد في ملف نصي".
2. `src/lib/power-local-llm/articles/zed-review.ts:1774` (ZH): "公开构建、开源项目" -> "公开构建的开源项目".
3. `zed-review.ts:2330` (KO): "빌드 가능하고 오픈소스 프로젝트로" -> "빌드 가능한 오픈소스 프로젝트로".
4. `src/lib/local-llms/articles/quantization-levels-comparison.ts`, step 4 heading, new text:
   - :206 "Step 4, avoid Q3_K_M (4.00 bits per weight) and lower unless forced:"
   - :687 "Paso 4, evita Q3_K_M (4,00 bits por peso) y niveles inferiores salvo necesidad:"
   - :1168 "الخطوة 4، تجنّب Q3_K_M (4.00 بت لكل وزن) وما دونه إلا للضرورة:"
   - :1649 "Schritt 4, Q3_K_M (4,00 Bit pro Gewicht) und darunter nur im Notfall:"
   - :2130 "Étape 4, éviter Q3_K_M (4,00 bits par poids) et en dessous sauf contrainte :"
   - :2611 "手順4、やむを得ない場合を除きQ3_K_M（重みあたり4.00ビット）以下は避ける："
   - :3092 "步骤4，除非迫不得已，避免使用Q3_K_M（每权重4.00比特）及更低级别："
   - :3573 "Passo 4, evitar Q3_K_M (4,00 bits por peso) e abaixo, salvo se forçado:"
   - :4054 "4단계, 불가피한 경우가 아니면 Q3_K_M(가중치당 4.00비트) 이하는 피하기:"
   Keep each file's decimal style. Apply the same wording to the "At about 4 bits and below" bullet (EN :102 "Q3_K_M (4.00 bits per weight) and lower:").
5. `zed-review.ts` link text to the Windsurf review (all 9 languages, lines 222, 500, 778, 1056, 1334, 1612, 1890, 2168, 2446): the text must not start with "[Windsurf", e.g. EN "[Devin Desktop (Windsurf) review]", DE "[Review zu Devin Desktop (Windsurf)]". The link text itself predates the fix; the repo gate fails on it.
6. `src/lib/smart-home/articles/best-hardware-for-local-smart-home.ts`
   - :2359 (JA): "約$180〜385、小容量版はより安価まで上昇し" -> "約$180〜385まで上昇し（小容量版はより安価）"
   - :1685 (KO): "더 작은 모델은 더 저렴로 올랐으며" -> "로 올랐으며(더 작은 모델은 더 저렴)" placed directly after "$180–385".

## Optional

7. Email file: JA :2386 still hold English fragments in changed sentences ("writing quality", "casual registers", "scheduling"); JA :2269 "ドラフトをメール参照の" -> "ドラフトをメールごとの"; ZH :2861 "专用的应用专用密码" -> "应用专用密码". "Shows a draft" -> "saves": DE :467, FR :908, ES :1321, PT :1737, AR :3005.
- Smart home: nested parentheses "(... (smaller boards cost less) ...)" read badly; use a semicolon.
- Older, unchanged text seen while reading: email file :738 "Verpflegen Sie niemals" (mistranslation of "commit"); best-local-tts-mac.ts :563 duplicated "aus einer Textzeichenkette"; loci :1064 "Ein kostenlosen Kauf".

## Title pictures

No conflict with the new text. HiWaifu EN hero says "Rated 18+" while the US Google Play rating is Mature 17+ (18 elsewhere); leave as is, no new pictures.

## Risk gate (EN + DE read in full, other languages changed passages)

| File | Gate | CRITICAL | HIGH |
|---|---|---|---|
| zed-review.ts | Risk gate: PASS | 0 | 0 |
| hiwaifu-review.ts | Risk gate: PASS | 0 | 0 |
| local-llm-email-and-calendar-automation.ts | Risk gate: PASS | 0 | 0 |
| best-local-tts-mac.ts | Risk gate: PASS | 0 | 0 |
| loci-ai-review-offline-local-ai.ts | Risk gate: PASS | 0 | 0 |
| quantization-levels-comparison.ts | Risk gate: PASS | 0 | 0 |
| best-hardware-for-local-smart-home.ts | Risk gate: PASS | 0 | 0 |

Checklist 10/10 per file; LOW notes only. Refresh integrity: N/A (audit fix run). Testing claims not assessed.

## Repo checks

- Parse of the 7 changed .ts files: 0 errors. Internal links: all resolve. `test:article-skin`: pass. Month drift: pass. Localized titles: pass.
- `check:page-updater`: FAILS. Its status-sweep reports 10 open items on files that differ from origin/main; in this packet only zed-review (fix 5). Protected pages: no unrecorded change.
- `validate-local-currency --changed --strict` (run separately): INCOMPLETE for zed-review and best-hardware-for-local-smart-home (USD price without local currency or note in some languages); these prices predate this fix.
