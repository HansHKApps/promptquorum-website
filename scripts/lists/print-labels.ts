import { compareStrings } from '../../src/lib/power-local-llm/compare-i18n'
for (const l of ['en','de','fr','ja','zh','es','pt','ar','ko']) {
  const c: any = compareStrings(l)
  console.log(l, JSON.stringify([c.colPrice, c.colLicense, c.colPlatforms, c.colRuns, c.priceFree, c.priceFreemium, c.pricePaid, c.localityLocal, c.localityHybrid, c.tool]))
}
