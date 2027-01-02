# gen + register + heroes + gates for one list slug (dev server on 3423 must run)
set -e
S=$1
npx tsx scripts/lists/gen-list.ts $S && npx tsx scripts/lists/register.ts $S && node scripts/lists/heroes.mjs $S | tr '\n' ' ' && echo
npm run generate:image-dimensions 2>&1 | tail -1
node scripts/check-page-updater-complete.mjs 2>&1 | tail -3
node scripts/validate-localized-titles.mjs --changed 2>&1 | tail -1
node scripts/validate-local-currency.mjs --changed --strict | tail -1
npm run test:article-skin 2>&1 | tail -1
