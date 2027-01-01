# Independent review of improved app reviews (batch 1)

Work only in /Users/hanskuepper/pq-sessions/review-improve-b1. You did not write these pages. No commits, builds, dev servers,
tsc or agents. Edit only the article files and tiles of your own chunks (other agents are editing other files right now).
Read docs/PAGE_UPDATER.md Step 5.7, scripts/review-improve/BRIEF.md (owner rules) and docs/geo-translation.md.

For each page, compare with the version before this work: `git diff d4d145702 -- <file>` or `git show d4d145702:<file>`
(read-only git is fine). Read EN and DE in full; scan the other 7 locales (owner accepts that depth).
Check, and FIX what fails (all 9 locales, whole sentences):
1. Lost information: a security, privacy, licence, maintenance or "user reports a bug" warning removed with no replacement.
2. Claims: nugget/title/lead claims attributed to the maker or verifiable; no unsupported "only/best/offline/free"; verify doubtful
   ones at the primary source. No wording that claims we tested.
3. Sentence fragments or leftovers from disclaimer cuts (especially ar, zh, ja, ko).
4. Title: keeps "Review" in the locale's word, positive, no question, not a warning, matches the body.
5. Run the risk-checker skill on files where you changed text or where you find a CRITICAL/HIGH concern.
Afterwards run scripts/review-improve/verify.sh <slugs>.
Report ONLY findings: slug | severity | what | fixed or not. End with one line: pages reviewed, pages changed.
