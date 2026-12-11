# Affiliate banner text and position test (designed 2026-12-11)

Owner decision (Hans, 2026-12-11): the banner strip shows a product picture and one small cart icon; the words ("View at <shop>") are screen-reader-only. Inline boxes, which carry text on the picture, get more clicks. Test text and position on the banners. Status: DESIGNED, assignment generated, code NOT built, nothing deployed.

## Baseline (Umami, 28 days to 2026-12-11; pulled 2026-12-11)
- 6,651 banner views and 46 clicks in the last 7 days (0.7%); 8,416 views and 139 clicks in 28 days. In-text and device-card links: 791 clicks in 28 days. Side slot 0.2%, top 0.7%.
- Banner clicks fell from 5-9 a day to about 1 a day after the 2026-12-06 rollout while views rose from about 100 to about 1,000 a day.

## Design
- **Unit:** English page path; all 9 locales share the arm. Pool: the 140 pages that carry banners today (72 treated + 68 rollout). Static seeded assignment, no cookies: `npm run` not wired; run `node scripts/assign-banner-text-test.mjs`, output `scripts/data/aff-banner-text-test.json` (seed 20261211, stratified by cluster and size tier, 23-24 pages per arm).
- **Arms:** C = untouched control. T1 = neutral text on the strip: "Check price on {shop}". T2 = price text: "See today's price on {shop}". T3 = compare text: "Compare prices now". T4 = emotional text, no price (Hans 2026-12-11, "be surprised, realize your dream"): working English "Find the one you will love" / "Be surprised"; the exact lines per locale are written in the build step. P1 = position change only (top strip moves to after the first section), no text.
- **Text rules (T4 included):** emotional wording is allowed, but it must not state a fact: no price, no "best", "cheap", "lowest", "only", "guaranteed", no outcome promise. "Be surprised" or "Find the one you will love" are fine; "Best offer" and "Cheap prices" are not.
- **Text rules (all arms):** text is HTML over the picture (two elements, like the inline boxes), in each locale's language, shop name from the routing result. No "best offer", "cheap", "click here to realise your dream": unverifiable superlatives and price claims are a competition-law and R5 risk (GEO Rule 35b). Keep the existing disclosure line. Text must be visible, not sr-only.
- **Events:** add `test_arm` (C/T1/T2/T3/P1) and `text_variant` to aff_banner_view and aff_banner_click. A view counts only when the strip is rendered and visible (existing 50% / 1 s rule).
- **Size:** about 6,600 banner views a week over 140 pages = about 1,100 views per arm per week. Run 3 weeks (about 3,300 views per arm). Detectable: roughly 0.7% vs 2%; small differences are not readable. Clicks are thin, so judge arms by click rate with intervals, not by single pages.
- **Read-out:** per arm: views, clicks, click rate, 95% range, vs C; per cluster; desktop vs mobile. Same-window comparison only. Stop rule: any arm below C by a clear margin after 1,500 views is switched off.
- **Do not touch:** the 20 hold-out pages of the SEO test (they have no banners edited by this test; keep it that way).

## Built 2026-12-11 (code on main, NOT deployed)
- `src/lib/affiliate-banners/text-test.ts`: arm lookup, 9-locale lines (T1-T4), bare product noun per category. Final lines (English): T1 "Check {product} at {vendor}", T2 "See today's price for {product}", T3 "Compare {product} prices now", T4 "Your next upgrade: {product}".
- `text-test-arms.generated.ts`: 139 pages (internal-category page dropped), C 24 / T1 23 / T2 23 / T3 23 / T4 23 / P1 23. P1 only on pages without an extra ~40% banner. Regenerate: `npm run assign:banner-text-test`.
- `AffiliateBanner.tsx`: text laid over the strip (strip banners only), `lookup.ts`: P1 moves the top banner to the ~40% slot.
- Events: `test_arm` (page arm, or `none`) and `text_variant` (arm only when text was really shown, else `none`) on aff_banner_view and aff_banner_click. Read-outs for T1-T4 must use `text_variant`; photo banners and categories without a noun show no text.
- Test: `npm run test:banner-text-test`.

## Still open
1. Non-EN text has NOT been through a native-quality review; written to the geo-translation rules (formal registers, bare nouns). Please have the 9 lines per arm read once.
2. risk-checker could not be run (skill exists only on the owner's Mac): run it before deploy.
3. Visual check of the text pill on mobile (50 px strip) and desktop, and a Playwright events run: not possible in the cloud session (no browser, `npm run build` not run).
4. Read-out script per arm (aff-banner-report.mjs by `text_variant` / `test_arm`) not yet written.
5. Existing validators `test:affiliate-banner-assignment` / `-rollout` report failures unrelated to this change (ko merchant counts, olares page); not touched.
