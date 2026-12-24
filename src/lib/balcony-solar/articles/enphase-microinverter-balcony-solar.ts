// Slug: enphase-microinverter-balcony-solar
// Refreshed 2026-12-23 from primary sources (Enphase country pages, SEC filings and Enphase releases, in the copies named), all read on that date.
// TODO (internal-linking phase): consider reciprocal link to balcony-solar-industry-overview (microinverter/battery-maker layer context) and best-balcony-solar-microinverters; this page stays research-intent and must not duplicate buying-decision framing.
import type { Language } from "@/lib/blog/blogContent";
import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    theme: 'Balcony Solar Money Pages',
    heroImage: '/images/enphase-microinverter-balcony-solar-overview-hero-en.webp',
    title: 'Enphase: Balcony Solar Microinverter Company Profile',
    seoTitle: 'Enphase Profile: IQ Balcony Plug-In Solar Kit Pages',
    metaDescription: 'Enphase profile for balcony solar: Nasdaq listing, Fremont base and the IQ Balcony System, with Enphase country pages and releases read 23 December 2026.',
    publishDate: '2026-07-19',
    dateModified: '2026-12-23',
    audience: 'Readers researching Enphase as a microinverter company',
    intro: `According to Enphase's own country pages, read on 23 December 2026, the IQ Balcony System plug-in kit has product pages for Germany, Belgium, the Netherlands, Austria, Luxembourg and France. Enphase press releases dated 7 May 2025 (Germany) and 12 May 2025 (Belgium) announced the first two launches. PromptQuorum did not test the kit.`,
    leadAnswerBlock: `**According to Enphase's country pages (read 23 December 2026), the IQ Balcony System plug-in kit has product pages for Germany, Belgium, the Netherlands, Austria, Luxembourg and France; releases dated 7 and 12 May 2025 announced Germany and Belgium. PromptQuorum did not test the kit.**`,
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        title: 'Enphase: Key Facts',
        items: [
          `According to Enphase's [Q3 2026 results release](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm) (27 October 2026, read on 23 December 2026), Enphase Energy is a global energy technology company, datelined Fremont, California, listed as NASDAQ: ENPH; its [FY2024 annual report](https://www.sec.gov/Archives/edgar/data/1463101/000146310125000024/enph-20241231.htm) says it was originally founded in March 2006.`,
          `The same release reports about 1.42 million IQ Microinverters and 129.9 MWh of IQ Batteries shipped in the third quarter of 2026 and does not mention balcony or plug-in products, so PromptQuorum has no balcony-specific volume to report.`,
          `Enphase's country sites for Germany, Belgium (Dutch and French), the Netherlands, Austria, Luxembourg (French) and France carry a plug-in kit page; the home pages for Switzerland, the United Kingdom, Spain, Italy, Poland and Japan showed none when read. Stock, prices and shipping were not read.`,
          `Enphase's [German product page](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk) lists two IQ8HC microinverters and an IQ Balcony Gateway per electronics kit, expansion to seven modules with seven microinverters, and 800 W as the maximum fed into the home outlet (VDE 0126-95); the German store also lists complete packages with two 460 W modules.`,
          `Only the German (7 May 2025) and Belgian (12 May 2025) launches have a dated press release that PromptQuorum found; [investor.enphase.com](https://investor.enphase.com) refused PromptQuorum's fetch (HTTP 403), so those dates were read in republished copies.`,
          `PromptQuorum found no Enphase plug-in kit announcement for the United States or Korea; Enphase's Japanese site lists IQ8 microinverters and no plug-in kit.`,
        ],
      },
      snapshot: {
        title: 'Enphase: Company Snapshot',
        content: `According to Enphase's [FY2024 annual report](https://www.sec.gov/Archives/edgar/data/1463101/000146310125000024/enph-20241231.htm) (filed 2025, read on 23 December 2026), Enphase Energy, Inc. is incorporated in Delaware, has its principal executive offices at 47281 Bayside Parkway in Fremont, California, trades as ENPH on the Nasdaq Global Market and was "originally founded in March 2006". Its [Q3 2026 results release](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm) (27 October 2026) says it has shipped approximately 90.8 million microinverters and that over 5.3 million Enphase-based systems are deployed in more than 165 countries, without giving a date for those cumulative figures. PromptQuorum did not read a shareholder list and makes no statement about who holds the shares.`,
        snippetBlocks: [
          { type: 'one-sentence', text: `According to Enphase's filings (read on 23 December 2026), Enphase Energy is a Fremont, California company, originally founded in March 2006 and listed on Nasdaq as ENPH, whose country pages show the IQ Balcony System plug-in kit.` },
          { type: 'plain-terms', text: `Enphase is a US company that ships microinverters and home batteries; its own pages show a plug-in balcony kit in six European markets. PromptQuorum did not test the kit.` },
        ],
      },
      timeline: {
        title: 'Balcony Entry Timeline',
        content: `The dates below come from Enphase's annual report and press releases, read in the copies named on 23 December 2026. [investor.enphase.com](https://investor.enphase.com) returned HTTP 403 to PromptQuorum's fetch, so release dates could not be read there. For the Netherlands, Austria, Luxembourg and France, PromptQuorum found product pages on Enphase's sites but no press release giving a launch date.`,
        items: [
          `March 2006: Enphase originally founded (FY2024 annual report).`,
          `7 May 2025: Enphase announces the IQ Balcony System in Germany (release datelined Fremont, read in a [Finviz copy](https://finviz.com/news/49488/enphase-energy-launches-iq-balcony-solar-system-in-germany)).`,
          `12 May 2025: Enphase announces the system in Belgium; the release says Belgium legalized balcony solar systems for the first time in April 2025 (read in a [Seeking Alpha copy](https://seekingalpha.com/pr/20099652-enphase-energy-expands-in-europe-with-the-iq-balcony-solar-system-in-belgium)).`,
          `27 October 2026: Enphase reports Q3 2026 results; the release does not mention balcony or plug-in products.`,
        ],
      },
      lineup: {
        title: 'IQ Balcony System',
        content: [
          `Enphase's Germany release (7 May 2025, read in a [SolarQuarter copy](https://solarquarter.com/2025/05/08/enphase-energy-launches-plug-and-play-iq-balcony-solar-system-in-germany/) dated 8 May 2025) described a base kit of two IQ8HC microinverters (IP67), one IQ Balcony Gateway (IP65), IQ cables and an AC power cable, with panels and mounting sold separately, expansion to up to seven microinverters and panels, and a 5-year data plan for monitoring.`,
          `Enphase's [German IQ Balkonkraftwerk page](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk) (read on 23 December 2026) lists a complete package with two 460 W "Full Black Aiko" dual-glass modules plus the electronics, and the [German store](https://enphase.com/de-de/store/iq-balkonkraftwerk) lists complete packages and electronics packages, each in a Wi-Fi and a Wi-Fi plus cellular version, and two expansion packages. The page says modules up to 560 W are compatible if their voltage and current match the IQ8HC data sheet (the page links a compatibility calculator), that 800 W is the maximum fed into the home outlet (VDE 0126-95), that an internet connection is needed to set up and monitor the system, and that the cellular version includes a 5-year data plan. Enphase's figures for the extra gateway outlet differ between its country pages (2,760 W on the German, Belgian and French pages; 2,000 W, or 2,760 W off-grid, on the Austrian page), so PromptQuorum gives none.`,
          `Enphase's [Belgian page](https://enphase.com/nl-be/homeowners/iq-balcony-solar-system) (read on 23 December 2026) lists the IQ8HC at 560 W maximum DC input, 384 W maximum AC output and 97.4% peak efficiency, and shows warranty badges of 5 years for the IQ Balcony and 25 years for the IQ Microinverter. PromptQuorum found no price and no local-API documentation on the pages read, and did not test any of these figures.`,
        ],
      },
      markets: {
        title: 'Markets With a Kit Page',
        content: [
          `On 23 December 2026 PromptQuorum read Enphase's country sites. Plug-in kit pages exist for [Germany](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk) (IQ Balkonkraftwerk), [Belgium](https://enphase.com/nl-be/homeowners/iq-balcony-solar-system) (IQ Balcony Solar System, Dutch and French), the [Netherlands](https://enphase.com/nl-nl/homeowners/iq-zonstekker-elektronicapakket) (IQ Zonstekker), [Austria](https://enphase.com/de-at/homeowners/iq-balcony-solar-system) (IQ Balcony Solar System, German), [Luxembourg](https://enphase.com/fr-lu/homeowners/iq-balcony-solar-system) (French) and [France](https://enphase.com/fr-fr/homeowners/iq-kit-solaire-plug-and-play) (IQ Kit solaire plug-and-play). The home pages for Switzerland (German), the United Kingdom, Spain, Italy, Poland and Japan showed no plug-in kit. PromptQuorum did not read every Enphase country site and could not tell from the pages whether each kit is in stock or ships.`,
          `Enphase's Q3 2026 results release does not mention balcony or plug-in products, and PromptQuorum found no Enphase plug-in kit announcement for the United States. UL 3700, the US plug-in-solar standard, was published in December 2025 ([Electrek](https://electrek.co/2026/07/20/us-first-ul-3700-balcony-solar-microinverter-hoymiles/), 20 July 2026); PromptQuorum found no Enphase UL 3700 announcement. Enphase's Japanese site ([enphase.com/ja-jp](https://enphase.com/ja-jp)) lists IQ8 Series microinverters and no plug-in kit; Enphase announced IQ8 shipments in Japan with ITOCHU on 28 April 2025, in a release (read in a [pv magazine copy](https://www.pv-magazine.com/press-releases/enphase-energy-enters-the-solar-market-in-japan-with-iq8-microinverters)) about Tokyo's rooftop-solar requirement that does not mention balcony or plug-in kits. PromptQuorum did not find a Korean-language Enphase site at [enphase.com/ko-kr](https://enphase.com/ko-kr) (HTTP 404 on 23 December 2026); this says nothing about whether Enphase sells in Korea.`,
        ],
        callouts: [
          { type: 'note', text: `Grid-connection, registration and certification rules differ by country, state and utility; this profile is not legal or electrical advice. Check with your utility or a qualified electrician.` },
        ],
      },
      position: {
        title: 'Where Enphase Sits',
        content: `According to the releases read, Enphase sells the kit through its own store and through partners: the German release quotes solago, a German solar product bundler, and the Belgian release quotes the distributor GROEP Alelek and the installer EnergyKing (Seeking Alpha copy). The German guide [solaranlage-tipps.de](https://www.solaranlage-tipps.de/blog/enphase-iq8-mikrowechselrichter-test-2026) (read on 23 December 2026) reviews IQ8 microinverters in general, not the IQ Balcony kit; it places them in the premium price segment, priced above string inverters and above micro-inverters from Hoymiles, Deye and APsystems (guide dated 20 June 2026, page last modified 13 October 2026), and says that in its view cheaper micro-inverters are usually the more sensible choice for a pure balcony system. According to that guide, it earns a commission on purchases through its shop links. Enphase's own German page says users can follow their energy production in real time in the Enphase App, and its Belgian page shows a 25-year microinverter warranty badge. PromptQuorum did not test the kit and compares no prices.`,
      },
      scaleContext: {
        title: 'Scale Context',
        content: `According to Enphase's [Q3 2026 results release](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm) (27 October 2026, read on 23 December 2026), the company shipped about 1.42 million IQ Microinverters (655.2 MW DC) and 129.9 MWh of IQ Batteries in the quarter; revenue in Europe decreased approximately 11% (the release sentence names no comparison period), which Enphase attributes to summer seasonality and weakness in certain solar markets. Its boilerplate gives approximately 90.8 million microinverters shipped in total and over 5.3 million systems in more than 165 countries. These are company-wide figures: the release does not mention balcony or plug-in products, and PromptQuorum found no balcony-specific unit or revenue figure from Enphase.`,
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: `What is Enphase?`, a: `According to its Q3 2026 results release (read on 23 December 2026), Enphase Energy is a global energy technology company in Fremont, California, listed as NASDAQ: ENPH; its FY2024 annual report says it was originally founded in March 2006. The release reports shipments of IQ Microinverters and IQ Batteries.` },
          { q: `Who owns Enphase?`, a: `Enphase Energy trades as ENPH on the Nasdaq Global Market (cover page of the FY2024 annual report, read on 23 December 2026). PromptQuorum did not read a shareholder list, so it gives no ownership breakdown.` },
          { q: `Is Enphase a dedicated balcony-solar company?`, a: `Enphase's Q3 2026 release describes microinverter and battery shipments company-wide and does not mention balcony products; the IQ Balcony System appears as one product page on its country sites. PromptQuorum found no balcony-specific sales figure.` },
          { q: `What is the IQ Balcony System?`, a: `According to Enphase's product pages (read on 23 December 2026), it is a plug-in balcony kit with two IQ8HC microinverters and an IQ Balcony Gateway, expandable to seven modules with seven IQ8HC microinverters, with 800 W as the stated maximum fed into the home outlet.` },
          { q: `Which countries have an IQ Balcony kit page?`, a: `Enphase's own sites carry a plug-in kit page for Germany, Belgium, the Netherlands, Austria, Luxembourg and France (read on 23 December 2026); the home pages for Switzerland, the United Kingdom, Spain, Italy, Poland and Japan showed none. PromptQuorum did not read stock, prices or shipping, and found no Enphase plug-in kit announcement for the United States.` },
          { q: `When did Enphase launch its balcony kit?`, a: `Enphase press releases dated 7 May 2025 (Germany) and 12 May 2025 (Belgium) announced the first launches. PromptQuorum found no dated release for the Netherlands, Austria, Luxembourg or France.` },
          { q: `Does the IQ Balcony System include solar panels?`, a: `It depends on the package and country. Enphase's Belgian page says panels, racks and mounting hardware are not part of the kit, while its German and French pages list two 460 W Aiko modules in the complete package and its Dutch page lists the same modules under a package named Elektronicapakket. Check the product page for your country (read on 23 December 2026).` },
          { q: `Does Enphase report balcony-specific shipment numbers?`, a: `PromptQuorum found none: the Q3 2026 results release gives company-wide microinverter and battery shipments and does not mention balcony or plug-in products.` },
          { q: `Does the IQ Balcony System need an internet connection?`, a: `According to Enphase's German and French product pages (read on 23 December 2026), an internet connection is needed to set up and monitor the system; the Wi-Fi plus cellular version includes an integrated 5-year data plan.` },
        ],
      },
    },
  },
  de: {
    theme: 'Balcony Solar Money Pages',
    heroImage: '/images/enphase-microinverter-balcony-solar-overview-hero-de.webp',
    title: 'Enphase: Firmenprofil zum Balkonkraftwerk-Mikrowechselrichter',
    seoTitle: 'Enphase im Profil: IQ Balcony Balkonkraftwerk-Seiten',
    metaDescription: 'Enphase-Profil zum Balkonkraftwerk: Nasdaq-Notierung, Sitz Fremont, IQ Balcony System; Länderseiten und Mitteilungen von Enphase, gelesen am 23.12.2026.',
    publishDate: '2026-07-19',
    dateModified: '2026-12-23',
    audience: 'Leser, die Enphase als Mikrowechselrichter-Unternehmen recherchieren',
    intro: `Laut den eigenen Länderseiten von Enphase, gelesen am 23. Dezember 2026, hat das Steckerkit IQ Balcony System Produktseiten für Deutschland, Belgien, die Niederlande, Österreich, Luxemburg und Frankreich. Pressemitteilungen von Enphase vom 7. Mai 2025 (Deutschland) und 12. Mai 2025 (Belgien) kündigten die ersten beiden Starts an. PromptQuorum hat das Kit nicht getestet.`,
    leadAnswerBlock: `**Laut den Länderseiten von Enphase (gelesen am 23. Dezember 2026) hat das Steckerkit IQ Balcony System Produktseiten in sechs Ländern; Mitteilungen vom 7. und 12. Mai 2025 kündigten Deutschland und Belgien an. PromptQuorum hat das Kit nicht getestet.**`,
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        title: 'Enphase: Die wichtigsten Fakten',
        items: [
          `Laut Enphases [Mitteilung zum dritten Quartal 2026](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm) (27. Oktober 2026, gelesen am 23. Dezember 2026) ist Enphase Energy ein Energietechnologie-Unternehmen aus Fremont, Kalifornien (NASDAQ: ENPH); der [Jahresbericht 2024](https://www.sec.gov/Archives/edgar/data/1463101/000146310125000024/enph-20241231.htm) nennt März 2006 als Gründung.`,
          `Dieselbe Mitteilung nennt rund 1,42 Millionen ausgelieferte IQ Microinverters und 129,9 MWh IQ Batteries im dritten Quartal 2026 und erwähnt keine Balkon- oder Plug-in-Produkte; PromptQuorum kann daher keine balkonspezifische Menge nennen.`,
          `Auf den Länderseiten von Enphase für Deutschland, Belgien (Niederländisch und Französisch), die Niederlande, Österreich, Luxemburg (Französisch) und Frankreich gibt es eine Seite zum Steckerkit; auf den Startseiten für die Schweiz, das Vereinigte Königreich, Spanien, Italien, Polen und Japan war beim Lesen keine zu sehen. Lagerbestand, Preise und Versand wurden nicht gelesen.`,
          `Enphases [deutsche Produktseite](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk) nennt je Elektronikpaket zwei IQ8HC-Mikrowechselrichter und ein IQ Balcony Gateway, die Erweiterung auf sieben Module mit sieben Mikrowechselrichtern und 800 W als Höchstwert für die Einspeisung in die Steckdose (VDE 0126-95); der deutsche Shop listet außerdem Komplettpakete mit zwei 460-W-Modulen.`,
          `Nur für die Starts in Deutschland (7. Mai 2025) und Belgien (12. Mai 2025) hat PromptQuorum eine datierte Pressemitteilung gefunden; [investor.enphase.com](https://investor.enphase.com) verweigerte den Abruf (HTTP 403), daher wurden diese Daten in weiterveröffentlichten Kopien gelesen.`,
          `PromptQuorum hat keine Ankündigung eines Enphase-Steckerkits für die USA oder Korea gefunden; die japanische Enphase-Seite listet IQ8-Mikrowechselrichter und kein Steckerkit.`,
        ],
      },
      snapshot: {
        title: 'Enphase: Unternehmensüberblick',
        content: `Laut Enphases [Jahresbericht für 2024](https://www.sec.gov/Archives/edgar/data/1463101/000146310125000024/enph-20241231.htm) (2025 eingereicht, gelesen am 23. Dezember 2026) ist Enphase Energy, Inc. in Delaware eingetragen, hat seinen Hauptsitz in 47281 Bayside Parkway in Fremont, Kalifornien, wird unter ENPH am Nasdaq Global Market gehandelt und wurde „originally founded in March 2006“ (ursprünglich im März 2006 gegründet). Die [Mitteilung zum dritten Quartal 2026](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm) (27. Oktober 2026) nennt rund 90,8 Millionen ausgelieferte Mikrowechselrichter und über 5,3 Millionen Enphase-basierte Systeme in mehr als 165 Ländern, ohne Stichtag für diese Gesamtzahlen. PromptQuorum hat keine Aktionärsliste gelesen und trifft keine Aussage dazu, wer die Aktien hält.`,
        snippetBlocks: [
          { type: 'one-sentence', text: `Laut den Unterlagen von Enphase (gelesen am 23. Dezember 2026) ist Enphase Energy ein Unternehmen aus Fremont, Kalifornien, ursprünglich im März 2006 gegründet und an der Nasdaq als ENPH notiert, dessen Länderseiten das Steckerkit IQ Balcony System zeigen.` },
          { type: 'plain-terms', text: `Enphase ist ein US-Unternehmen, das Mikrowechselrichter und Heimspeicher ausliefert; seine eigenen Seiten zeigen ein Steckerkit für den Balkon in sechs europäischen Märkten. PromptQuorum hat das Kit nicht getestet.` },
        ],
      },
      timeline: {
        title: 'Zeitleiste des Balkon-Markteintritts',
        content: `Die folgenden Daten stammen aus Enphases Jahresbericht und Pressemitteilungen, gelesen in den genannten Kopien am 23. Dezember 2026. [investor.enphase.com](https://investor.enphase.com) lieferte beim Abruf durch PromptQuorum HTTP 403, daher konnten die Daten der Mitteilungen dort nicht gelesen werden. Für die Niederlande, Österreich, Luxemburg und Frankreich fand PromptQuorum Produktseiten auf Enphases Websites, aber keine Pressemitteilung mit Starttermin.`,
        items: [
          `März 2006: ursprüngliche Gründung von Enphase (Jahresbericht 2024).`,
          `7. Mai 2025: Enphase kündigt das IQ Balcony System in Deutschland an (Mitteilung mit Ortsangabe Fremont, gelesen in einer [Finviz-Kopie](https://finviz.com/news/49488/enphase-energy-launches-iq-balcony-solar-system-in-germany)).`,
          `12. Mai 2025: Enphase kündigt das System in Belgien an; laut Mitteilung hat Belgien Balkonkraftwerke im April 2025 erstmals legalisiert (gelesen in einer [Seeking-Alpha-Kopie](https://seekingalpha.com/pr/20099652-enphase-energy-expands-in-europe-with-the-iq-balcony-solar-system-in-belgium)).`,
          `27. Oktober 2026: Enphase meldet die Zahlen für das dritte Quartal 2026; die Mitteilung erwähnt keine Balkon- oder Plug-in-Produkte.`,
        ],
      },
      lineup: {
        title: 'IQ Balcony System',
        content: [
          `Enphases Deutschland-Mitteilung (7. Mai 2025, gelesen in einer [SolarQuarter-Kopie](https://solarquarter.com/2025/05/08/enphase-energy-launches-plug-and-play-iq-balcony-solar-system-in-germany/) vom 8. Mai 2025) beschrieb ein Basis-Kit aus zwei IQ8HC-Mikrowechselrichtern (IP67), einem IQ Balcony Gateway (IP65), IQ-Kabeln und einem AC-Kabel; Module und Montage wurden separat verkauft, die Erweiterung ist auf bis zu sieben Mikrowechselrichter und Module möglich, und für die Überwachung gehört ein 5-Jahres-Datentarif dazu.`,
          `Enphases [deutsche Seite zum IQ Balkonkraftwerk](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk) (gelesen am 23. Dezember 2026) nennt ein Komplettpaket mit zwei 460-W-Modulen „Full Black Aiko“ mit Doppelverglasung plus Elektronik, und der [deutsche Shop](https://enphase.com/de-de/store/iq-balkonkraftwerk) listet Komplettpakete und Elektronikpakete, jeweils als WLAN- und als WLAN-plus-Mobilfunk-Version, sowie zwei Erweiterungspakete. Laut Seite sind Module bis 560 W kompatibel, sofern Spannung und Strom zum IQ8HC-Datenblatt passen (die Seite verweist auf einen Kompatibilitätsrechner), 800 W sind der Höchstwert für die Einspeisung in die Steckdose (VDE 0126-95), für Einrichtung und Überwachung ist eine Internetverbindung nötig, und die Mobilfunk-Version enthält einen 5-Jahres-Datentarif. Enphases Angaben zur zusätzlichen Gateway-Steckdose weichen zwischen den Länderseiten ab (2.760 W auf der deutschen, belgischen und französischen Seite; 2.000 W, im Inselbetrieb 2.760 W, auf der österreichischen Seite); PromptQuorum nennt deshalb keinen Wert.`,
          `Enphases [belgische Seite](https://enphase.com/nl-be/homeowners/iq-balcony-solar-system) (gelesen am 23. Dezember 2026) nennt für den IQ8HC höchstens 560 W DC-Eingang, höchstens 384 W AC-Ausgang und 97,4 % Spitzenwirkungsgrad und zeigt Garantie-Hinweise von 5 Jahren für das IQ Balcony und 25 Jahren für den IQ Microinverter. PromptQuorum fand auf den gelesenen Seiten weder einen Preis noch eine Dokumentation einer lokalen API und hat keine dieser Angaben getestet.`,
        ],
      },
      markets: {
        title: 'Märkte mit Seite zum Steckerkit',
        content: [
          `Am 23. Dezember 2026 las PromptQuorum die Länderseiten von Enphase. Seiten zum Steckerkit gibt es für [Deutschland](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk) (IQ Balkonkraftwerk), [Belgien](https://enphase.com/nl-be/homeowners/iq-balcony-solar-system) (IQ Balcony Solar System, Niederländisch und Französisch), die [Niederlande](https://enphase.com/nl-nl/homeowners/iq-zonstekker-elektronicapakket) (IQ Zonstekker), [Österreich](https://enphase.com/de-at/homeowners/iq-balcony-solar-system) (IQ Balcony Solar System, Deutsch), [Luxemburg](https://enphase.com/fr-lu/homeowners/iq-balcony-solar-system) (Französisch) und [Frankreich](https://enphase.com/fr-fr/homeowners/iq-kit-solaire-plug-and-play) (IQ Kit solaire plug-and-play). Die Startseiten für die Schweiz (Deutsch), das Vereinigte Königreich, Spanien, Italien, Polen und Japan zeigten kein Steckerkit. PromptQuorum hat nicht alle Länderseiten von Enphase gelesen und konnte den Seiten nicht entnehmen, ob das jeweilige Kit lieferbar ist.`,
          `Enphases Mitteilung zum dritten Quartal 2026 erwähnt keine Balkon- oder Plug-in-Produkte, und PromptQuorum fand keine Ankündigung eines Enphase-Steckerkits für die USA. UL 3700, der US-Standard für Plug-in-Solar, wurde im Dezember 2025 veröffentlicht ([Electrek](https://electrek.co/2026/07/20/us-first-ul-3700-balcony-solar-microinverter-hoymiles/), 20. Juli 2026); eine Enphase-Ankündigung zu UL 3700 fand PromptQuorum nicht. Enphases japanische Seite ([enphase.com/ja-jp](https://enphase.com/ja-jp)) listet IQ8-Mikrowechselrichter und kein Steckerkit; die Auslieferung der IQ8 in Japan mit ITOCHU kündigte Enphase am 28. April 2025 in einer Mitteilung (gelesen in einer [Kopie von pv magazine](https://www.pv-magazine.com/press-releases/enphase-energy-enters-the-solar-market-in-japan-with-iq8-microinverters)) zur Dachsolarpflicht in Tokio an, die keine Balkon- oder Plug-in-Kits erwähnt. PromptQuorum fand unter [enphase.com/ko-kr](https://enphase.com/ko-kr) keine koreanischsprachige Enphase-Seite (HTTP 404 am 23. Dezember 2026); das sagt nichts darüber aus, ob Enphase in Korea verkauft.`,
        ],
        callouts: [
          { type: 'note', text: `Regeln zu Netzanschluss, Anmeldung und Zertifizierung unterscheiden sich je nach Land, Bundesstaat und Netzbetreiber; dieses Profil ist keine Rechts- oder Elektroberatung. Fragen Sie Ihren Netzbetreiber oder eine Elektrofachkraft.` },
        ],
      },
      position: {
        title: 'Wo Enphase steht',
        content: `Laut den gelesenen Mitteilungen verkauft Enphase das Kit über den eigenen Shop und über Partner: Die deutsche Mitteilung zitiert solago, einen deutschen Anbieter von Solarprodukt-Bundles, die belgische den Großhändler GROEP Alelek und den Installateur EnergyKing (Seeking-Alpha-Kopie). Der deutsche Ratgeber [solaranlage-tipps.de](https://www.solaranlage-tipps.de/blog/enphase-iq8-mikrowechselrichter-test-2026) (gelesen am 23. Dezember 2026) bespricht IQ8-Mikrowechselrichter allgemein, nicht das IQ Balcony Kit; er ordnet sie preislich im Premium-Segment oberhalb von String-Wechselrichtern und von Mikrowechselrichtern von Hoymiles, Deye und APsystems ein (Ratgeber datiert 20. Juni 2026, Seite zuletzt geändert am 13. Oktober 2026) und schreibt, aus seiner Sicht seien für ein reines Balkonkraftwerk seien günstigere Mikrowechselrichter meist die sinnvollere Wahl. Laut diesem Ratgeber erhält er bei Käufen über seine Shop-Links eine Provision. Enphases eigene deutsche Seite sagt, Nutzer könnten ihre Energieerzeugung in der Enphase App in Echtzeit verfolgen, und die belgische Seite zeigt einen Garantie-Hinweis von 25 Jahren für den Mikrowechselrichter. PromptQuorum hat das Kit nicht getestet und vergleicht keine Preise.`,
      },
      scaleContext: {
        title: 'Größenordnung im Kontext',
        content: `Laut Enphases [Mitteilung zum dritten Quartal 2026](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm) (27. Oktober 2026, gelesen am 23. Dezember 2026) lieferte das Unternehmen im Quartal rund 1,42 Millionen IQ Microinverters (655,2 MW DC) und 129,9 MWh IQ Batteries aus; der Umsatz in Europa sank um etwa 11 % (der Satz der Mitteilung nennt keinen Vergleichszeitraum), was Enphase auf saisonale Effekte im Sommer und Schwäche in einzelnen Solarmärkten zurückführt. Der Standardtext der Mitteilung nennt insgesamt rund 90,8 Millionen ausgelieferte Mikrowechselrichter und über 5,3 Millionen Systeme in mehr als 165 Ländern. Das sind unternehmensweite Zahlen: Die Mitteilung erwähnt keine Balkon- oder Plug-in-Produkte, und PromptQuorum fand von Enphase keine balkonspezifische Stück- oder Umsatzzahl.`,
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: `Was ist Enphase?`, a: `Laut seiner Mitteilung zum dritten Quartal 2026 (gelesen am 23. Dezember 2026) ist Enphase Energy ein globales Energietechnologie-Unternehmen in Fremont, Kalifornien, notiert als NASDAQ: ENPH; der Jahresbericht für 2024 nennt März 2006 als ursprüngliche Gründung. Die Mitteilung nennt Auslieferungen von IQ Microinverters und IQ Batteries.` },
          { q: `Wem gehört Enphase?`, a: `Enphase Energy wird unter ENPH am Nasdaq Global Market gehandelt (Titelseite des Jahresberichts 2024, gelesen am 23. Dezember 2026). PromptQuorum hat keine Aktionärsliste gelesen und nennt daher keine Eigentümerstruktur.` },
          { q: `Ist Enphase ein spezialisiertes Balkonkraftwerk-Unternehmen?`, a: `Enphases Mitteilung zum dritten Quartal 2026 beschreibt Auslieferungen von Mikrowechselrichtern und Speichern für das gesamte Unternehmen und erwähnt keine Balkonprodukte; das IQ Balcony System erscheint auf den Länderseiten als eine Produktseite. PromptQuorum fand keine balkonspezifische Verkaufszahl.` },
          { q: `Was ist das IQ Balcony System?`, a: `Laut Enphases Produktseiten (gelesen am 23. Dezember 2026) ist es ein Steckerkit für den Balkon mit zwei IQ8HC-Mikrowechselrichtern und einem IQ Balcony Gateway, erweiterbar auf sieben Module mit sieben IQ8HC-Mikrowechselrichtern; als Höchstwert für die Einspeisung in die Steckdose nennt Enphase 800 W.` },
          { q: `In welchen Ländern gibt es eine Seite zum IQ Balcony Kit?`, a: `Enphases eigene Websites haben eine Seite zum Steckerkit für Deutschland, Belgien, die Niederlande, Österreich, Luxemburg und Frankreich (gelesen am 23. Dezember 2026); auf den Startseiten für die Schweiz, das Vereinigte Königreich, Spanien, Italien, Polen und Japan war keine zu sehen. PromptQuorum hat Lagerbestand, Preise und Versand nicht gelesen und fand keine Ankündigung eines Enphase-Steckerkits für die USA.` },
          { q: `Wann hat Enphase sein Balkonkit eingeführt?`, a: `Pressemitteilungen von Enphase vom 7. Mai 2025 (Deutschland) und 12. Mai 2025 (Belgien) kündigten die ersten Starts an. Für die Niederlande, Österreich, Luxemburg oder Frankreich fand PromptQuorum keine datierte Mitteilung.` },
          { q: `Enthält das IQ Balcony System Solarmodule?`, a: `Das hängt vom Paket und vom Land ab. Enphases belgische Seite sagt, Module, Gestelle und Montagematerial gehörten nicht zum Kit, während die deutsche und die französische Seite zwei 460-W-Aiko-Module im Komplettpaket nennen und die niederländische Seite dieselben Module unter einem Paket namens Elektronicapakket aufführt. Prüfen Sie die Produktseite Ihres Landes (gelesen am 23. Dezember 2026).` },
          { q: `Veröffentlicht Enphase balkonspezifische Auslieferungszahlen?`, a: `PromptQuorum fand keine: Die Mitteilung zum dritten Quartal 2026 nennt unternehmensweite Auslieferungen von Mikrowechselrichtern und Speichern und erwähnt keine Balkon- oder Plug-in-Produkte.` },
          { q: `Braucht das IQ Balcony System eine Internetverbindung?`, a: `Laut Enphases deutscher und französischer Produktseite (gelesen am 23. Dezember 2026) ist für Einrichtung und Überwachung eine Internetverbindung nötig; die Version mit WLAN plus Mobilfunk enthält einen integrierten 5-Jahres-Datentarif.` },
        ],
      },
    },
  },
  fr: {
    theme: 'Balcony Solar Money Pages',
    heroImage: '/images/enphase-microinverter-balcony-solar-overview-hero-fr.webp',
    title: 'Enphase : profil d\'entreprise micro-onduleur solaire pour balcon',
    seoTitle: 'Enphase : profil du kit solaire de balcon IQ Balcony',
    metaDescription: 'Profil d\'Enphase pour le solaire de balcon : Nasdaq, siège à Fremont et IQ Balcony System, avec pages pays et communiqués d\'Enphase lus le 23.12.2026.',
    publishDate: '2026-07-19',
    dateModified: '2026-12-23',
    audience: 'Lecteurs recherchant des informations sur Enphase en tant qu\'entreprise de micro-onduleurs',
    intro: `Selon les pages pays d'Enphase, lues le 23 décembre 2026, le kit enfichable IQ Balcony System a des pages produit pour l'Allemagne, la Belgique, les Pays-Bas, l'Autriche, le Luxembourg et la France. Des communiqués d'Enphase datés du 7 mai 2025 (Allemagne) et du 12 mai 2025 (Belgique) ont annoncé les deux premiers lancements. PromptQuorum n'a pas testé le kit.`,
    leadAnswerBlock: `**Selon les pages pays d'Enphase (lues le 23 décembre 2026), le kit enfichable IQ Balcony System a des pages produit dans six pays d'Europe ; des communiqués des 7 et 12 mai 2025 ont annoncé l'Allemagne et la Belgique. PromptQuorum n'a pas testé le kit.**`,
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        title: 'Enphase : les chiffres clés',
        items: [
          `Selon le [communiqué sur les résultats du troisième trimestre 2026](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm) d'Enphase (27 octobre 2026, lu le 23 décembre 2026), Enphase Energy est une entreprise mondiale de technologies de l'énergie, datée de Fremont (Californie) et cotée sous NASDAQ : ENPH ; son [rapport annuel 2024](https://www.sec.gov/Archives/edgar/data/1463101/000146310125000024/enph-20241231.htm) indique une fondation initiale en mars 2006.`,
          `Le même communiqué fait état d'environ 1,42 million d'IQ Microinverters et de 129,9 MWh d'IQ Batteries expédiés au troisième trimestre 2026 et ne mentionne aucun produit pour balcon ou enfichable ; PromptQuorum n'a donc aucun volume propre au balcon à indiquer.`,
          `Les sites pays d'Enphase pour l'Allemagne, la Belgique (néerlandais et français), les Pays-Bas, l'Autriche, le Luxembourg (français) et la France comportent une page de kit enfichable ; les pages d'accueil de la Suisse, du Royaume-Uni, de l'Espagne, de l'Italie, de la Pologne et du Japon n'en montraient aucune à la lecture. Stocks, prix et livraison n'ont pas été lus.`,
          `La [page produit allemande](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk) d'Enphase indique, par kit électronique, deux micro-onduleurs IQ8HC et une IQ Balcony Gateway, une extension à sept modules avec sept micro-onduleurs et 800 W comme maximum injecté dans la prise de la maison (VDE 0126-95) ; la boutique allemande propose aussi des packs complets avec deux modules de 460 W.`,
          `PromptQuorum n'a trouvé de communiqué daté que pour les lancements en Allemagne (7 mai 2025) et en Belgique (12 mai 2025) ; [investor.enphase.com](https://investor.enphase.com) a refusé la requête de PromptQuorum (HTTP 403), ces dates ont donc été lues dans des copies republiées.`,
          `PromptQuorum n'a trouvé aucune annonce d'un kit enfichable Enphase pour les États-Unis ou la Corée ; le site japonais d'Enphase présente des micro-onduleurs IQ8 et aucun kit enfichable.`,
        ],
      },
      snapshot: {
        title: 'Enphase : aperçu de l\'entreprise',
        content: `Selon le [rapport annuel 2024](https://www.sec.gov/Archives/edgar/data/1463101/000146310125000024/enph-20241231.htm) d'Enphase (déposé en 2025, lu le 23 décembre 2026), Enphase Energy, Inc. est constituée dans le Delaware, a son siège au 47281 Bayside Parkway à Fremont (Californie), est cotée sous ENPH au Nasdaq Global Market et a été « originally founded in March 2006 » (fondée à l'origine en mars 2006). Son [communiqué sur le troisième trimestre 2026](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm) (27 octobre 2026) indique environ 90,8 millions de micro-onduleurs expédiés et plus de 5,3 millions de systèmes basés sur Enphase dans plus de 165 pays, sans date pour ces chiffres cumulés. PromptQuorum n'a pas lu de liste d'actionnaires et ne se prononce pas sur l'identité des détenteurs des actions.`,
        snippetBlocks: [
          { type: 'one-sentence', text: `Selon les documents d'Enphase (lus le 23 décembre 2026), Enphase Energy est une entreprise de Fremont (Californie), fondée à l'origine en mars 2006 et cotée au Nasdaq sous ENPH, dont les pages pays présentent le kit enfichable IQ Balcony System.` },
          { type: 'plain-terms', text: `Enphase est une entreprise américaine qui expédie des micro-onduleurs et des batteries domestiques ; ses propres pages montrent un kit enfichable pour balcon dans six marchés européens. PromptQuorum n'a pas testé le kit.` },
        ],
      },
      timeline: {
        title: 'Chronologie de l\'entrée sur le marché du balcon',
        content: `Les dates ci-dessous proviennent du rapport annuel et des communiqués d'Enphase, lus dans les copies indiquées le 23 décembre 2026. [investor.enphase.com](https://investor.enphase.com) a renvoyé HTTP 403 à la requête de PromptQuorum ; les dates des communiqués n'ont donc pas pu y être lues. Pour les Pays-Bas, l'Autriche, le Luxembourg et la France, PromptQuorum a trouvé des pages produit sur les sites d'Enphase, mais aucun communiqué indiquant une date de lancement.`,
        items: [
          `Mars 2006 : fondation initiale d'Enphase (rapport annuel 2024).`,
          `7 mai 2025 : Enphase annonce l'IQ Balcony System en Allemagne (communiqué daté de Fremont, lu dans une [copie Finviz](https://finviz.com/news/49488/enphase-energy-launches-iq-balcony-solar-system-in-germany)).`,
          `12 mai 2025 : Enphase annonce le système en Belgique ; selon le communiqué, la Belgique a légalisé pour la première fois les systèmes solaires de balcon en avril 2025 (lu dans une [copie Seeking Alpha](https://seekingalpha.com/pr/20099652-enphase-energy-expands-in-europe-with-the-iq-balcony-solar-system-in-belgium)).`,
          `27 octobre 2026 : Enphase publie ses résultats du troisième trimestre 2026 ; le communiqué ne mentionne aucun produit pour balcon ou enfichable.`,
        ],
      },
      lineup: {
        title: 'Système IQ Balcony',
        content: [
          `Le communiqué d'Enphase pour l'Allemagne (7 mai 2025, lu dans une [copie SolarQuarter](https://solarquarter.com/2025/05/08/enphase-energy-launches-plug-and-play-iq-balcony-solar-system-in-germany/) du 8 mai 2025) décrivait un kit de base de deux micro-onduleurs IQ8HC (IP67), d'une IQ Balcony Gateway (IP65), de câbles IQ et d'un câble secteur AC ; panneaux et fixations étaient vendus séparément, avec une extension jusqu'à sept micro-onduleurs et panneaux et un forfait de données de 5 ans pour le suivi.`,
          `La [page allemande IQ Balkonkraftwerk](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk) d'Enphase (lue le 23 décembre 2026) indique un pack complet avec deux modules « Full Black Aiko » de 460 W à double vitrage et l'électronique, et la [boutique allemande](https://enphase.com/de-de/store/iq-balkonkraftwerk) propose des packs complets et des packs électroniques, chacun en version Wi-Fi et Wi-Fi plus cellulaire, ainsi que deux packs d'extension. Selon la page, les modules jusqu'à 560 W sont compatibles si leur tension et leur courant correspondent à la fiche technique de l'IQ8HC (la page renvoie à un calculateur de compatibilité), 800 W est le maximum injecté dans la prise (VDE 0126-95), une connexion Internet est nécessaire pour configurer et suivre le système, et la version cellulaire comprend un forfait de données de 5 ans. Les chiffres d'Enphase pour la prise supplémentaire de la passerelle diffèrent selon les pages pays (2 760 W sur les pages allemande, belge et française ; 2 000 W, ou 2 760 W hors réseau, sur la page autrichienne) ; PromptQuorum n'en donne donc aucun.`,
          `La [page belge](https://enphase.com/nl-be/homeowners/iq-balcony-solar-system) d'Enphase (lue le 23 décembre 2026) indique pour l'IQ8HC 560 W d'entrée CC maximale, 384 W de sortie CA maximale et 97,4 % de rendement de crête, et affiche des pastilles de garantie de 5 ans pour l'IQ Balcony et de 25 ans pour l'IQ Microinverter. PromptQuorum n'a trouvé ni prix ni documentation d'API locale sur les pages lues et n'a testé aucun de ces chiffres.`,
        ],
      },
      markets: {
        title: 'Marchés avec une page de kit',
        content: [
          `Le 23 décembre 2026, PromptQuorum a lu les sites pays d'Enphase. Des pages de kit enfichable existent pour l'[Allemagne](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk) (IQ Balkonkraftwerk), la [Belgique](https://enphase.com/nl-be/homeowners/iq-balcony-solar-system) (IQ Balcony Solar System, néerlandais et français), les [Pays-Bas](https://enphase.com/nl-nl/homeowners/iq-zonstekker-elektronicapakket) (IQ Zonstekker), l'[Autriche](https://enphase.com/de-at/homeowners/iq-balcony-solar-system) (IQ Balcony Solar System, allemand), le [Luxembourg](https://enphase.com/fr-lu/homeowners/iq-balcony-solar-system) (français) et la [France](https://enphase.com/fr-fr/homeowners/iq-kit-solaire-plug-and-play) (IQ Kit solaire plug-and-play). Les pages d'accueil de la Suisse (allemand), du Royaume-Uni, de l'Espagne, de l'Italie, de la Pologne et du Japon ne montraient aucun kit enfichable. PromptQuorum n'a pas lu tous les sites pays d'Enphase et n'a pas pu savoir, d'après les pages, si chaque kit est en stock ou livré.`,
          `Le communiqué d'Enphase sur le troisième trimestre 2026 ne mentionne aucun produit pour balcon ou enfichable, et PromptQuorum n'a trouvé aucune annonce d'un kit enfichable Enphase pour les États-Unis. UL 3700, la norme américaine du solaire enfichable, a été publiée en décembre 2025 ([Electrek](https://electrek.co/2026/07/20/us-first-ul-3700-balcony-solar-microinverter-hoymiles/), 20 juillet 2026) ; PromptQuorum n'a trouvé aucune annonce d'Enphase sur UL 3700. Le site japonais d'Enphase ([enphase.com/ja-jp](https://enphase.com/ja-jp)) présente des micro-onduleurs IQ8 et aucun kit enfichable ; Enphase a annoncé le 28 avril 2025 des expéditions d'IQ8 au Japon avec ITOCHU, dans un communiqué (lu dans une [copie de pv magazine](https://www.pv-magazine.com/press-releases/enphase-energy-enters-the-solar-market-in-japan-with-iq8-microinverters)) sur l'obligation de solaire en toiture à Tokyo, qui ne mentionne aucun kit pour balcon ou enfichable. PromptQuorum n'a pas trouvé de site d'Enphase en coréen à l'adresse [enphase.com/ko-kr](https://enphase.com/ko-kr) (HTTP 404 le 23 décembre 2026) ; cela ne dit rien sur la vente éventuelle d'Enphase en Corée.`,
        ],
        callouts: [
          { type: 'note', text: `Les règles de raccordement, d'enregistrement et de certification varient selon le pays, l'État et le gestionnaire de réseau ; ce profil ne constitue ni un conseil juridique ni un conseil électrique. Renseignez-vous auprès de votre gestionnaire de réseau ou d'un électricien qualifié.` },
        ],
      },
      position: {
        title: 'La place d\'Enphase',
        content: `Selon les communiqués lus, Enphase vend le kit via sa propre boutique et via des partenaires : le communiqué allemand cite solago, un assembleur allemand de lots de produits solaires, et le communiqué belge cite le distributeur GROEP Alelek et l'installateur EnergyKing (copie Seeking Alpha). Le guide allemand [solaranlage-tipps.de](https://www.solaranlage-tipps.de/blog/enphase-iq8-mikrowechselrichter-test-2026) (lu le 23 décembre 2026) examine les micro-onduleurs IQ8 en général, pas le kit IQ Balcony ; il les place, en prix, dans le segment premium, au-dessus des onduleurs string et des micro-onduleurs de Hoymiles, Deye et APsystems (guide daté du 20 juin 2026, page modifiée pour la dernière fois le 13 octobre 2026), et écrit qu'à son avis des micro-onduleurs moins chers sont généralement le choix le plus sensé pour un simple système de balcon. Selon ce guide, il perçoit une commission sur les achats effectués via ses liens vers des boutiques. La page allemande d'Enphase indique que l'on peut suivre sa production d'énergie en temps réel dans l'application Enphase, et sa page belge affiche une pastille de garantie de 25 ans pour le micro-onduleur. PromptQuorum n'a pas testé le kit et ne compare aucun prix.`,
      },
      scaleContext: {
        title: 'Mise en contexte de l\'échelle',
        content: `Selon le [communiqué d'Enphase sur le troisième trimestre 2026](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm) (27 octobre 2026, lu le 23 décembre 2026), l'entreprise a expédié au cours du trimestre environ 1,42 million d'IQ Microinverters (655,2 MW CC) et 129,9 MWh d'IQ Batteries ; le chiffre d'affaires en Europe a reculé d'environ 11 % (la phrase du communiqué ne nomme aucune période de comparaison), ce qu'Enphase attribue à la saisonnalité estivale et à la faiblesse de certains marchés solaires. Son texte de présentation donne environ 90,8 millions de micro-onduleurs expédiés au total et plus de 5,3 millions de systèmes dans plus de 165 pays. Ce sont des chiffres à l'échelle de l'entreprise : le communiqué ne mentionne aucun produit pour balcon ou enfichable, et PromptQuorum n'a trouvé d'Enphase aucun chiffre d'unités ou de revenus propre au balcon.`,
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          { q: `Qu'est-ce qu'Enphase ?`, a: `Selon son communiqué sur le troisième trimestre 2026 (lu le 23 décembre 2026), Enphase Energy est une entreprise mondiale de technologies de l'énergie à Fremont (Californie), cotée sous NASDAQ : ENPH ; son rapport annuel 2024 indique une fondation initiale en mars 2006. Le communiqué fait état d'expéditions d'IQ Microinverters et d'IQ Batteries.` },
          { q: `Qui possède Enphase ?`, a: `Enphase Energy est cotée sous ENPH au Nasdaq Global Market (page de couverture du rapport annuel 2024, lue le 23 décembre 2026). PromptQuorum n'a pas lu de liste d'actionnaires et ne donne donc aucune répartition de l'actionnariat.` },
          { q: `Enphase est-elle une entreprise dédiée au solaire de balcon ?`, a: `Le communiqué d'Enphase sur le troisième trimestre 2026 décrit des expéditions de micro-onduleurs et de batteries à l'échelle de l'entreprise et ne mentionne aucun produit pour balcon ; l'IQ Balcony System apparaît comme une page produit parmi d'autres sur ses sites pays. PromptQuorum n'a trouvé aucun chiffre de ventes propre au balcon.` },
          { q: `Qu'est-ce que l'IQ Balcony System ?`, a: `Selon les pages produit d'Enphase (lues le 23 décembre 2026), c'est un kit enfichable pour balcon avec deux micro-onduleurs IQ8HC et une IQ Balcony Gateway, extensible à sept modules avec sept micro-onduleurs IQ8HC ; Enphase indique 800 W comme maximum injecté dans la prise de la maison.` },
          { q: `Dans quels pays existe-t-il une page du kit IQ Balcony ?`, a: `Les sites d'Enphase comportent une page de kit enfichable pour l'Allemagne, la Belgique, les Pays-Bas, l'Autriche, le Luxembourg et la France (lues le 23 décembre 2026) ; les pages d'accueil de la Suisse, du Royaume-Uni, de l'Espagne, de l'Italie, de la Pologne et du Japon n'en montraient aucune. PromptQuorum n'a pas lu les stocks, les prix ni la livraison, et n'a trouvé aucune annonce d'un kit enfichable Enphase pour les États-Unis.` },
          { q: `Quand Enphase a-t-elle lancé son kit pour balcon ?`, a: `Des communiqués d'Enphase datés du 7 mai 2025 (Allemagne) et du 12 mai 2025 (Belgique) ont annoncé les premiers lancements. PromptQuorum n'a trouvé aucun communiqué daté pour les Pays-Bas, l'Autriche, le Luxembourg ou la France.` },
          { q: `L'IQ Balcony System comprend-il des panneaux solaires ?`, a: `Cela dépend du pack et du pays. La page belge d'Enphase indique que panneaux, supports et fixations ne font pas partie du kit, tandis que ses pages allemande et française mentionnent deux modules Aiko de 460 W dans le pack complet et que sa page néerlandaise cite les mêmes modules dans un pack nommé Elektronicapakket. Consultez la page produit de votre pays (lue le 23 décembre 2026).` },
          { q: `Enphase publie-t-elle des chiffres d'expédition propres au balcon ?`, a: `PromptQuorum n'en a trouvé aucun : le communiqué sur le troisième trimestre 2026 donne les expéditions de micro-onduleurs et de batteries de toute l'entreprise et ne mentionne aucun produit pour balcon ou enfichable.` },
          { q: `L'IQ Balcony System nécessite-t-il une connexion Internet ?`, a: `Selon les pages produit allemande et française d'Enphase (lues le 23 décembre 2026), une connexion Internet est nécessaire pour configurer et suivre le système ; la version Wi-Fi plus cellulaire comprend un forfait de données intégré de 5 ans.` },
        ],
      },
    },
  },
  es: {
    theme: 'Balcony Solar Money Pages',
    heroImage: '/images/enphase-microinverter-balcony-solar-overview-hero-es.webp',
    title: 'Enphase: perfil de empresa de microinversores solares de balcón',
    seoTitle: 'Enphase: perfil del kit solar de balcón IQ Balcony',
    metaDescription: 'Perfil de Enphase para solar de balcón: cotiza en Nasdaq, sede en Fremont e IQ Balcony System, con páginas por país y notas de Enphase leídas 23.12.2026.',
    publishDate: '2026-07-19',
    dateModified: '2026-12-23',
    audience: 'Lectores que investigan a Enphase como empresa de microinversores',
    intro: `Según las páginas por país de Enphase, leídas el 23 de diciembre de 2026, el kit enchufable IQ Balcony System tiene páginas de producto para Alemania, Bélgica, los Países Bajos, Austria, Luxemburgo y Francia. Notas de prensa de Enphase del 7 de mayo de 2025 (Alemania) y del 12 de mayo de 2025 (Bélgica) anunciaron los dos primeros lanzamientos. PromptQuorum no probó el kit.`,
    leadAnswerBlock: `**Según las páginas por país de Enphase (leídas el 23 de diciembre de 2026), el kit enchufable IQ Balcony System tiene páginas de producto en seis países; notas del 7 y el 12 de mayo de 2025 anunciaron Alemania y Bélgica. PromptQuorum no probó el kit.**`,
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        title: 'Enphase: datos clave',
        items: [
          `Según la [nota de resultados del tercer trimestre de 2026](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm) de Enphase (27 de octubre de 2026, leída el 23 de diciembre de 2026), Enphase Energy es una empresa global de tecnología energética, fechada en Fremont (California) y cotizada como NASDAQ: ENPH; su [informe anual de 2024](https://www.sec.gov/Archives/edgar/data/1463101/000146310125000024/enph-20241231.htm) indica que se fundó originalmente en marzo de 2006.`,
          `La misma nota informa de unos 1,42 millones de IQ Microinverters y 129,9 MWh de IQ Batteries enviados en el tercer trimestre de 2026 y no menciona productos de balcón ni enchufables, por lo que PromptQuorum no tiene ningún volumen específico de balcón que indicar.`,
          `Los sitios por país de Enphase para Alemania, Bélgica (neerlandés y francés), los Países Bajos, Austria, Luxemburgo (francés) y Francia incluyen una página del kit enchufable; las páginas de inicio de Suiza, el Reino Unido, España, Italia, Polonia y Japón no mostraban ninguna al leerlas. No se leyeron existencias, precios ni envío.`,
          `La [página de producto alemana](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk) de Enphase indica, por kit electrónico, dos microinversores IQ8HC y una IQ Balcony Gateway, ampliación a siete módulos con siete microinversores y 800 W como máximo inyectado en la toma de la vivienda (VDE 0126-95); la tienda alemana también lista paquetes completos con dos módulos de 460 W.`,
          `PromptQuorum solo encontró una nota de prensa fechada para los lanzamientos de Alemania (7 de mayo de 2025) y Bélgica (12 de mayo de 2025); [investor.enphase.com](https://investor.enphase.com) rechazó la solicitud de PromptQuorum (HTTP 403), por lo que esas fechas se leyeron en copias republicadas.`,
          `PromptQuorum no encontró ningún anuncio de un kit enchufable de Enphase para Estados Unidos o Corea; el sitio japonés de Enphase lista microinversores IQ8 y ningún kit enchufable.`,
        ],
      },
      snapshot: {
        title: 'Enphase: perfil de la empresa',
        content: `Según el [informe anual de 2024](https://www.sec.gov/Archives/edgar/data/1463101/000146310125000024/enph-20241231.htm) de Enphase (presentado en 2025, leído el 23 de diciembre de 2026), Enphase Energy, Inc. está constituida en Delaware, tiene su sede en 47281 Bayside Parkway, Fremont (California), cotiza como ENPH en el Nasdaq Global Market y fue «originally founded in March 2006» (fundada originalmente en marzo de 2006). Su [nota del tercer trimestre de 2026](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm) (27 de octubre de 2026) indica unos 90,8 millones de microinversores enviados y más de 5,3 millones de sistemas basados en Enphase en más de 165 países, sin fecha para esas cifras acumuladas. PromptQuorum no leyó ninguna lista de accionistas y no hace ninguna afirmación sobre quién posee las acciones.`,
        snippetBlocks: [
          { type: 'one-sentence', text: `Según los documentos de Enphase (leídos el 23 de diciembre de 2026), Enphase Energy es una empresa de Fremont (California), fundada originalmente en marzo de 2006 y cotizada en el Nasdaq como ENPH, cuyas páginas por país muestran el kit enchufable IQ Balcony System.` },
          { type: 'plain-terms', text: `Enphase es una empresa estadounidense que envía microinversores y baterías domésticas; sus propias páginas muestran un kit enchufable para balcón en seis mercados europeos. PromptQuorum no probó el kit.` },
        ],
      },
      timeline: {
        title: 'Cronología de entrada al mercado de balcón',
        content: `Las fechas siguientes proceden del informe anual y de las notas de prensa de Enphase, leídos en las copias indicadas el 23 de diciembre de 2026. [investor.enphase.com](https://investor.enphase.com) devolvió HTTP 403 a la solicitud de PromptQuorum, por lo que las fechas de las notas no pudieron leerse allí. Para los Países Bajos, Austria, Luxemburgo y Francia, PromptQuorum encontró páginas de producto en los sitios de Enphase, pero ninguna nota de prensa con fecha de lanzamiento.`,
        items: [
          `Marzo de 2006: fundación original de Enphase (informe anual de 2024).`,
          `7 de mayo de 2025: Enphase anuncia el IQ Balcony System en Alemania (nota fechada en Fremont, leída en una [copia de Finviz](https://finviz.com/news/49488/enphase-energy-launches-iq-balcony-solar-system-in-germany)).`,
          `12 de mayo de 2025: Enphase anuncia el sistema en Bélgica; según la nota, Bélgica legalizó por primera vez los sistemas solares de balcón en abril de 2025 (leída en una [copia de Seeking Alpha](https://seekingalpha.com/pr/20099652-enphase-energy-expands-in-europe-with-the-iq-balcony-solar-system-in-belgium)).`,
          `27 de octubre de 2026: Enphase publica los resultados del tercer trimestre de 2026; la nota no menciona productos de balcón ni enchufables.`,
        ],
      },
      lineup: {
        title: 'Sistema IQ Balcony',
        content: [
          `La nota de Enphase para Alemania (7 de mayo de 2025, leída en una [copia de SolarQuarter](https://solarquarter.com/2025/05/08/enphase-energy-launches-plug-and-play-iq-balcony-solar-system-in-germany/) del 8 de mayo de 2025) describía un kit básico de dos microinversores IQ8HC (IP67), una IQ Balcony Gateway (IP65), cables IQ y un cable de alimentación AC; los paneles y el montaje se vendían por separado, con ampliación hasta siete microinversores y paneles y un plan de datos de 5 años para la monitorización.`,
          `La [página alemana IQ Balkonkraftwerk](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk) de Enphase (leída el 23 de diciembre de 2026) indica un paquete completo con dos módulos «Full Black Aiko» de 460 W con doble vidrio más la electrónica, y la [tienda alemana](https://enphase.com/de-de/store/iq-balkonkraftwerk) lista paquetes completos y paquetes de electrónica, cada uno en versión Wi-Fi y Wi-Fi más móvil, y dos paquetes de ampliación. Según la página, los módulos de hasta 560 W son compatibles si su tensión y su corriente coinciden con la hoja de datos del IQ8HC (la página enlaza una calculadora de compatibilidad), 800 W es el máximo inyectado en la toma (VDE 0126-95), hace falta conexión a Internet para configurar y monitorizar el sistema, y la versión móvil incluye un plan de datos de 5 años. Las cifras de Enphase para la toma adicional de la pasarela difieren entre sus páginas por país (2.760 W en las páginas alemana, belga y francesa; 2.000 W, o 2.760 W fuera de red, en la austriaca); por eso PromptQuorum no da ninguna.`,
          `La [página belga](https://enphase.com/nl-be/homeowners/iq-balcony-solar-system) de Enphase (leída el 23 de diciembre de 2026) indica para el IQ8HC 560 W de entrada CC máxima, 384 W de salida CA máxima y 97,4 % de eficiencia máxima, y muestra distintivos de garantía de 5 años para el IQ Balcony y de 25 años para el IQ Microinverter. PromptQuorum no encontró precio ni documentación de una API local en las páginas leídas y no probó ninguna de estas cifras.`,
        ],
      },
      markets: {
        title: 'Mercados con página del kit',
        content: [
          `El 23 de diciembre de 2026 PromptQuorum leyó los sitios por país de Enphase. Existen páginas del kit enchufable para [Alemania](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk) (IQ Balkonkraftwerk), [Bélgica](https://enphase.com/nl-be/homeowners/iq-balcony-solar-system) (IQ Balcony Solar System, neerlandés y francés), los [Países Bajos](https://enphase.com/nl-nl/homeowners/iq-zonstekker-elektronicapakket) (IQ Zonstekker), [Austria](https://enphase.com/de-at/homeowners/iq-balcony-solar-system) (IQ Balcony Solar System, alemán), [Luxemburgo](https://enphase.com/fr-lu/homeowners/iq-balcony-solar-system) (francés) y [Francia](https://enphase.com/fr-fr/homeowners/iq-kit-solaire-plug-and-play) (IQ Kit solaire plug-and-play). Las páginas de inicio de Suiza (alemán), el Reino Unido, España, Italia, Polonia y Japón no mostraban ningún kit enchufable. PromptQuorum no leyó todos los sitios por país de Enphase y no pudo saber por las páginas si cada kit tiene existencias o se envía.`,
          `La nota de resultados del tercer trimestre de 2026 de Enphase no menciona productos de balcón ni enchufables, y PromptQuorum no encontró ningún anuncio de un kit enchufable de Enphase para Estados Unidos. UL 3700, la norma estadounidense para solar enchufable, se publicó en diciembre de 2025 ([Electrek](https://electrek.co/2026/07/20/us-first-ul-3700-balcony-solar-microinverter-hoymiles/), 20 de julio de 2026); PromptQuorum no encontró ningún anuncio de Enphase sobre UL 3700. El sitio japonés de Enphase ([enphase.com/ja-jp](https://enphase.com/ja-jp)) lista microinversores IQ8 y ningún kit enchufable; Enphase anunció envíos de IQ8 a Japón con ITOCHU el 28 de abril de 2025, en una nota (leída en una [copia de pv magazine](https://www.pv-magazine.com/press-releases/enphase-energy-enters-the-solar-market-in-japan-with-iq8-microinverters)) sobre la exigencia de solar en tejados en Tokio que no menciona kits de balcón ni enchufables. PromptQuorum no encontró un sitio de Enphase en coreano en [enphase.com/ko-kr](https://enphase.com/ko-kr) (HTTP 404 el 23 de diciembre de 2026); esto no dice nada sobre si Enphase vende en Corea.`,
        ],
        callouts: [
          { type: 'note', text: `Las normas de conexión a la red, registro y certificación varían según el país, el estado y la distribuidora; este perfil no constituye asesoramiento legal ni eléctrico. Consulta con tu distribuidora o con un electricista cualificado.` },
        ],
      },
      position: {
        title: 'Dónde se sitúa Enphase',
        content: `Según las notas leídas, Enphase vende el kit a través de su propia tienda y de socios: la nota alemana cita a solago, un proveedor alemán de paquetes de productos solares, y la belga cita al distribuidor GROEP Alelek y al instalador EnergyKing (copia de Seeking Alpha). La guía alemana [solaranlage-tipps.de](https://www.solaranlage-tipps.de/blog/enphase-iq8-mikrowechselrichter-test-2026) (leída el 23 de diciembre de 2026) analiza los microinversores IQ8 en general, no el kit IQ Balcony; los sitúa, por precio, en el segmento premium, por encima de los inversores de string y de los microinversores de Hoymiles, Deye y APsystems (guía fechada el 20 de junio de 2026, página modificada por última vez el 13 de octubre de 2026), y escribe que, a su juicio, los microinversores más baratos suelen ser la opción más sensata para un sistema de balcón puro. Según esa guía, recibe una comisión por las compras hechas a través de sus enlaces a tiendas. La página alemana de Enphase dice que se puede seguir la producción de energía en tiempo real en la app de Enphase, y su página belga muestra un distintivo de garantía de 25 años para el microinversor. PromptQuorum no probó el kit y no compara precios.`,
      },
      scaleContext: {
        title: 'Contexto de escala',
        content: `Según la [nota de resultados del tercer trimestre de 2026](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm) de Enphase (27 de octubre de 2026, leída el 23 de diciembre de 2026), la empresa envió en el trimestre unos 1,42 millones de IQ Microinverters (655,2 MW CC) y 129,9 MWh de IQ Batteries; los ingresos en Europa bajaron aproximadamente un 11 % (la frase de la nota no indica el período de comparación), lo que Enphase atribuye a la estacionalidad del verano y a la debilidad de algunos mercados solares. Su texto de presentación indica unos 90,8 millones de microinversores enviados en total y más de 5,3 millones de sistemas en más de 165 países. Son cifras de toda la empresa: la nota no menciona productos de balcón ni enchufables, y PromptQuorum no encontró de Enphase ninguna cifra de unidades o ingresos específica de balcón.`,
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: `¿Qué es Enphase?`, a: `Según su nota de resultados del tercer trimestre de 2026 (leída el 23 de diciembre de 2026), Enphase Energy es una empresa global de tecnología energética en Fremont (California), cotizada como NASDAQ: ENPH; su informe anual de 2024 indica que se fundó originalmente en marzo de 2006. La nota informa de envíos de IQ Microinverters y IQ Batteries.` },
          { q: `¿Quién es el propietario de Enphase?`, a: `Enphase Energy cotiza como ENPH en el Nasdaq Global Market (portada del informe anual de 2024, leída el 23 de diciembre de 2026). PromptQuorum no leyó ninguna lista de accionistas y por eso no da un desglose de la propiedad.` },
          { q: `¿Es Enphase una empresa dedicada al solar de balcón?`, a: `La nota de Enphase del tercer trimestre de 2026 describe envíos de microinversores y baterías de toda la empresa y no menciona productos de balcón; el IQ Balcony System aparece como una página de producto entre otras en sus sitios por país. PromptQuorum no encontró ninguna cifra de ventas específica de balcón.` },
          { q: `¿Qué es el IQ Balcony System?`, a: `Según las páginas de producto de Enphase (leídas el 23 de diciembre de 2026), es un kit enchufable para balcón con dos microinversores IQ8HC y una IQ Balcony Gateway, ampliable a siete módulos con siete microinversores IQ8HC; Enphase indica 800 W como máximo inyectado en la toma de la vivienda.` },
          { q: `¿En qué países hay una página del kit IQ Balcony?`, a: `Los sitios de Enphase incluyen una página del kit enchufable para Alemania, Bélgica, los Países Bajos, Austria, Luxemburgo y Francia (leídas el 23 de diciembre de 2026); las páginas de inicio de Suiza, el Reino Unido, España, Italia, Polonia y Japón no mostraban ninguna. PromptQuorum no leyó existencias, precios ni envío, y no encontró ningún anuncio de un kit enchufable de Enphase para Estados Unidos.` },
          { q: `¿Cuándo lanzó Enphase su kit de balcón?`, a: `Notas de prensa de Enphase del 7 de mayo de 2025 (Alemania) y del 12 de mayo de 2025 (Bélgica) anunciaron los primeros lanzamientos. PromptQuorum no encontró ninguna nota fechada para los Países Bajos, Austria, Luxemburgo o Francia.` },
          { q: `¿Incluye el IQ Balcony System paneles solares?`, a: `Depende del paquete y del país. La página belga de Enphase dice que paneles, estructuras y montaje no forman parte del kit, mientras que sus páginas alemana y francesa indican dos módulos Aiko de 460 W en el paquete completo y su página neerlandesa cita los mismos módulos en un paquete llamado Elektronicapakket. Consulta la página de producto de tu país (leída el 23 de diciembre de 2026).` },
          { q: `¿Publica Enphase cifras de envíos específicas de balcón?`, a: `PromptQuorum no encontró ninguna: la nota de resultados del tercer trimestre de 2026 da los envíos de microinversores y baterías de toda la empresa y no menciona productos de balcón ni enchufables.` },
          { q: `¿Necesita el IQ Balcony System conexión a Internet?`, a: `Según las páginas de producto alemana y francesa de Enphase (leídas el 23 de diciembre de 2026), hace falta conexión a Internet para configurar y monitorizar el sistema; la versión Wi-Fi más móvil incluye un plan de datos integrado de 5 años.` },
        ],
      },
    },
  },
  pt: {
    theme: 'Balcony Solar Money Pages',
    heroImage: '/images/enphase-microinverter-balcony-solar-overview-hero-pt.webp',
    title: 'Enphase: perfil da empresa de microinversores para energia solar de varanda',
    seoTitle: 'Enphase: perfil do kit solar de varanda IQ Balcony',
    metaDescription: 'Perfil da Enphase para solar de varanda: Nasdaq, sede em Fremont e IQ Balcony System, com páginas por país e comunicados da Enphase lidos em 23.12.2026.',
    publishDate: '2026-07-19',
    dateModified: '2026-12-23',
    audience: 'Leitores que pesquisam a Enphase como empresa de microinversores',
    intro: `Segundo as páginas por país da própria Enphase, lidas em 23 de dezembro de 2026, o kit plug-in IQ Balcony System tem páginas de produto para Alemanha, Bélgica, Países Baixos, Áustria, Luxemburgo e França. Comunicados da Enphase de 7 de maio de 2025 (Alemanha) e 12 de maio de 2025 (Bélgica) anunciaram os dois primeiros lançamentos. A PromptQuorum não testou o kit.`,
    leadAnswerBlock: `**Segundo as páginas por país da Enphase (lidas em 23 de dezembro de 2026), o kit plug-in IQ Balcony System tem páginas de produto em seis países; comunicados de 7 e 12 de maio de 2025 anunciaram Alemanha e Bélgica. A PromptQuorum não testou o kit.**`,
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        title: 'Enphase: principais fatos',
        items: [
          `Segundo o [comunicado de resultados do terceiro trimestre de 2026](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm) da Enphase (27 de outubro de 2026, lido em 23 de dezembro de 2026), a Enphase Energy é uma empresa global de tecnologia de energia, com comunicado emitido em Fremont, Califórnia, listada como NASDAQ: ENPH; o [relatório anual de 2024](https://www.sec.gov/Archives/edgar/data/1463101/000146310125000024/enph-20241231.htm) diz que ela foi fundada originalmente em março de 2006.`,
          `O mesmo comunicado informa cerca de 1,42 milhão de IQ Microinverters e 129,9 MWh de IQ Batteries enviados no terceiro trimestre de 2026 e não menciona produtos de varanda ou plug-in; por isso a PromptQuorum não tem nenhum volume específico de varanda para informar.`,
          `Os sites por país da Enphase para Alemanha, Bélgica (holandês e francês), Países Baixos, Áustria, Luxemburgo (francês) e França trazem uma página do kit plug-in; as páginas iniciais de Suíça, Reino Unido, Espanha, Itália, Polônia e Japão não mostravam nenhuma na leitura. Estoque, preços e envio não foram lidos.`,
          `A [página de produto alemã](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk) da Enphase lista, por kit eletrônico, dois microinversores IQ8HC e um IQ Balcony Gateway, expansão para sete módulos com sete microinversores e 800 W como máximo injetado na tomada da casa (VDE 0126-95); a loja alemã também lista pacotes completos com dois módulos de 460 W.`,
          `A PromptQuorum só encontrou comunicado datado para os lançamentos na Alemanha (7 de maio de 2025) e na Bélgica (12 de maio de 2025); o [investor.enphase.com](https://investor.enphase.com) recusou a requisição da PromptQuorum (HTTP 403), então essas datas foram lidas em cópias republicadas.`,
          `A PromptQuorum não encontrou nenhum anúncio de kit plug-in da Enphase para os Estados Unidos ou a Coreia; o site japonês da Enphase lista microinversores IQ8 e nenhum kit plug-in.`,
        ],
      },
      snapshot: {
        title: 'Enphase: visão geral da empresa',
        content: `Segundo o [relatório anual de 2024](https://www.sec.gov/Archives/edgar/data/1463101/000146310125000024/enph-20241231.htm) da Enphase (arquivado em 2025, lido em 23 de dezembro de 2026), a Enphase Energy, Inc. é constituída em Delaware, tem sede em 47281 Bayside Parkway, Fremont, Califórnia, negocia como ENPH no Nasdaq Global Market e foi "originally founded in March 2006" (fundada originalmente em março de 2006). O [comunicado do terceiro trimestre de 2026](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm) (27 de outubro de 2026) cita cerca de 90,8 milhões de microinversores enviados e mais de 5,3 milhões de sistemas baseados na Enphase em mais de 165 países, sem data para esses números acumulados. A PromptQuorum não leu nenhuma lista de acionistas e não faz afirmação sobre quem detém as ações.`,
        snippetBlocks: [
          { type: 'one-sentence', text: `Segundo os documentos da Enphase (lidos em 23 de dezembro de 2026), a Enphase Energy é uma empresa de Fremont, Califórnia, fundada originalmente em março de 2006 e listada na Nasdaq como ENPH, cujas páginas por país mostram o kit plug-in IQ Balcony System.` },
          { type: 'plain-terms', text: `A Enphase é uma empresa americana que envia microinversores e baterias residenciais; suas próprias páginas mostram um kit plug-in para varanda em seis mercados europeus. A PromptQuorum não testou o kit.` },
        ],
      },
      timeline: {
        title: 'Linha do tempo de entrada no mercado de varanda',
        content: `As datas abaixo vêm do relatório anual e dos comunicados da Enphase, lidos nas cópias indicadas em 23 de dezembro de 2026. O [investor.enphase.com](https://investor.enphase.com) retornou HTTP 403 à requisição da PromptQuorum, então as datas dos comunicados não puderam ser lidas lá. Para Países Baixos, Áustria, Luxemburgo e França, a PromptQuorum encontrou páginas de produto nos sites da Enphase, mas nenhum comunicado com data de lançamento.`,
        items: [
          `Março de 2006: fundação original da Enphase (relatório anual de 2024).`,
          `7 de maio de 2025: a Enphase anuncia o IQ Balcony System na Alemanha (comunicado emitido em Fremont, lido em uma [cópia da Finviz](https://finviz.com/news/49488/enphase-energy-launches-iq-balcony-solar-system-in-germany)).`,
          `12 de maio de 2025: a Enphase anuncia o sistema na Bélgica; segundo o comunicado, a Bélgica legalizou pela primeira vez os sistemas solares de varanda em abril de 2025 (lido em uma [cópia do Seeking Alpha](https://seekingalpha.com/pr/20099652-enphase-energy-expands-in-europe-with-the-iq-balcony-solar-system-in-belgium)).`,
          `27 de outubro de 2026: a Enphase divulga os resultados do terceiro trimestre de 2026; o comunicado não menciona produtos de varanda ou plug-in.`,
        ],
      },
      lineup: {
        title: 'Sistema IQ Balcony',
        content: [
          `O comunicado da Enphase para a Alemanha (7 de maio de 2025, lido em uma [cópia da SolarQuarter](https://solarquarter.com/2025/05/08/enphase-energy-launches-plug-and-play-iq-balcony-solar-system-in-germany/) de 8 de maio de 2025) descrevia um kit básico com dois microinversores IQ8HC (IP67), um IQ Balcony Gateway (IP65), cabos IQ e um cabo de alimentação AC; painéis e fixação eram vendidos separadamente, com expansão para até sete microinversores e painéis e um plano de dados de 5 anos para o monitoramento.`,
          `A [página alemã IQ Balkonkraftwerk](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk) da Enphase (lida em 23 de dezembro de 2026) lista um pacote completo com dois módulos "Full Black Aiko" de 460 W com vidro duplo mais a parte eletrônica, e a [loja alemã](https://enphase.com/de-de/store/iq-balkonkraftwerk) lista pacotes completos e pacotes eletrônicos, cada um em versão Wi-Fi e Wi-Fi mais celular, além de dois pacotes de expansão. Segundo a página, módulos de até 560 W são compatíveis se a tensão e a corrente corresponderem à folha de dados do IQ8HC (a página indica uma calculadora de compatibilidade), 800 W é o máximo injetado na tomada (VDE 0126-95), é preciso uma conexão com a internet para configurar e monitorar o sistema, e a versão celular inclui um plano de dados de 5 anos. Os números da Enphase para a tomada extra do gateway diferem entre as páginas por país (2.760 W nas páginas alemã, belga e francesa; 2.000 W, ou 2.760 W fora da rede, na austríaca); por isso a PromptQuorum não informa nenhum.`,
          `A [página belga](https://enphase.com/nl-be/homeowners/iq-balcony-solar-system) da Enphase (lida em 23 de dezembro de 2026) lista para o IQ8HC 560 W de entrada CC máxima, 384 W de saída CA máxima e 97,4% de eficiência de pico, e mostra selos de garantia de 5 anos para o IQ Balcony e de 25 anos para o IQ Microinverter. A PromptQuorum não encontrou preço nem documentação de API local nas páginas lidas e não testou nenhum desses números.`,
        ],
      },
      markets: {
        title: 'Mercados com página do kit',
        content: [
          `Em 23 de dezembro de 2026, a PromptQuorum leu os sites por país da Enphase. Há páginas do kit plug-in para [Alemanha](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk) (IQ Balkonkraftwerk), [Bélgica](https://enphase.com/nl-be/homeowners/iq-balcony-solar-system) (IQ Balcony Solar System, holandês e francês), [Países Baixos](https://enphase.com/nl-nl/homeowners/iq-zonstekker-elektronicapakket) (IQ Zonstekker), [Áustria](https://enphase.com/de-at/homeowners/iq-balcony-solar-system) (IQ Balcony Solar System, alemão), [Luxemburgo](https://enphase.com/fr-lu/homeowners/iq-balcony-solar-system) (francês) e [França](https://enphase.com/fr-fr/homeowners/iq-kit-solaire-plug-and-play) (IQ Kit solaire plug-and-play). As páginas iniciais de Suíça (alemão), Reino Unido, Espanha, Itália, Polônia e Japão não mostravam nenhum kit plug-in. A PromptQuorum não leu todos os sites por país da Enphase e não conseguiu saber, pelas páginas, se cada kit está em estoque ou é enviado.`,
          `O comunicado de resultados do terceiro trimestre de 2026 da Enphase não menciona produtos de varanda ou plug-in, e a PromptQuorum não encontrou nenhum anúncio de kit plug-in da Enphase para os Estados Unidos. A UL 3700, norma americana para solar plug-in, foi publicada em dezembro de 2025 ([Electrek](https://electrek.co/2026/07/20/us-first-ul-3700-balcony-solar-microinverter-hoymiles/), 20 de julho de 2026); a PromptQuorum não encontrou nenhum anúncio da Enphase sobre a UL 3700. O site japonês da Enphase ([enphase.com/ja-jp](https://enphase.com/ja-jp)) lista microinversores IQ8 e nenhum kit plug-in; a Enphase anunciou envios de IQ8 ao Japão com a ITOCHU em 28 de abril de 2025, em um comunicado (lido em uma [cópia da pv magazine](https://www.pv-magazine.com/press-releases/enphase-energy-enters-the-solar-market-in-japan-with-iq8-microinverters)) sobre a exigência de energia solar em telhados em Tóquio que não menciona kits de varanda ou plug-in. A PromptQuorum não encontrou um site da Enphase em coreano em [enphase.com/ko-kr](https://enphase.com/ko-kr) (HTTP 404 em 23 de dezembro de 2026); isso não diz nada sobre se a Enphase vende na Coreia.`,
        ],
        callouts: [
          { type: 'note', text: `As regras de conexão à rede, registro e certificação variam conforme o país, o estado e a distribuidora; este perfil não constitui aconselhamento jurídico nem elétrico. Consulte sua distribuidora ou um eletricista qualificado.` },
        ],
      },
      position: {
        title: 'Onde a Enphase se posiciona',
        content: `Segundo os comunicados lidos, a Enphase vende o kit pela própria loja e por parceiros: o comunicado alemão cita a solago, uma fornecedora alemã de pacotes de produtos solares, e o belga cita o distribuidor GROEP Alelek e o instalador EnergyKing (cópia do Seeking Alpha). O guia alemão [solaranlage-tipps.de](https://www.solaranlage-tipps.de/blog/enphase-iq8-mikrowechselrichter-test-2026) (lido em 23 de dezembro de 2026) analisa os microinversores IQ8 em geral, não o kit IQ Balcony; ele os coloca, em preço, no segmento premium, acima dos inversores string e dos microinversores da Hoymiles, Deye e APsystems (guia datado de 20 de junho de 2026, página modificada pela última vez em 13 de outubro de 2026), e escreve que, na sua visão, microinversores mais baratos costumam ser a escolha mais sensata para um sistema de varanda puro. Segundo esse guia, ele recebe comissão sobre compras feitas por seus links de lojas. A página alemã da Enphase diz que o usuário pode acompanhar a produção de energia em tempo real no app da Enphase, e sua página belga mostra um selo de garantia de 25 anos para o microinversor. A PromptQuorum não testou o kit e não compara preços.`,
      },
      scaleContext: {
        title: 'Contexto de escala',
        content: `Segundo o [comunicado de resultados do terceiro trimestre de 2026](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm) da Enphase (27 de outubro de 2026, lido em 23 de dezembro de 2026), a empresa enviou no trimestre cerca de 1,42 milhão de IQ Microinverters (655,2 MW CC) e 129,9 MWh de IQ Batteries; a receita na Europa caiu cerca de 11% (a frase do comunicado não indica o período de comparação), o que a Enphase atribui à sazonalidade do verão e à fraqueza de alguns mercados solares. Seu texto institucional cita cerca de 90,8 milhões de microinversores enviados no total e mais de 5,3 milhões de sistemas em mais de 165 países. São números da empresa inteira: o comunicado não menciona produtos de varanda ou plug-in, e a PromptQuorum não encontrou da Enphase nenhum número de unidades ou receita específico de varanda.`,
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: `O que é a Enphase?`, a: `Segundo seu comunicado de resultados do terceiro trimestre de 2026 (lido em 23 de dezembro de 2026), a Enphase Energy é uma empresa global de tecnologia de energia em Fremont, Califórnia, listada como NASDAQ: ENPH; seu relatório anual de 2024 diz que ela foi fundada originalmente em março de 2006. O comunicado informa envios de IQ Microinverters e IQ Batteries.` },
          { q: `Quem é o dono da Enphase?`, a: `A Enphase Energy negocia como ENPH no Nasdaq Global Market (capa do relatório anual de 2024, lida em 23 de dezembro de 2026). A PromptQuorum não leu nenhuma lista de acionistas e por isso não apresenta uma divisão da propriedade.` },
          { q: `A Enphase é uma empresa dedicada à energia solar de varanda?`, a: `O comunicado da Enphase do terceiro trimestre de 2026 descreve envios de microinversores e baterias da empresa inteira e não menciona produtos de varanda; o IQ Balcony System aparece como uma página de produto entre outras em seus sites por país. A PromptQuorum não encontrou nenhum número de vendas específico de varanda.` },
          { q: `O que é o IQ Balcony System?`, a: `Segundo as páginas de produto da Enphase (lidas em 23 de dezembro de 2026), é um kit plug-in para varanda com dois microinversores IQ8HC e um IQ Balcony Gateway, expansível para sete módulos com sete microinversores IQ8HC; a Enphase indica 800 W como máximo injetado na tomada da casa.` },
          { q: `Em quais países há uma página do kit IQ Balcony?`, a: `Os sites da Enphase trazem uma página do kit plug-in para Alemanha, Bélgica, Países Baixos, Áustria, Luxemburgo e França (lidas em 23 de dezembro de 2026); as páginas iniciais de Suíça, Reino Unido, Espanha, Itália, Polônia e Japão não mostravam nenhuma. A PromptQuorum não leu estoque, preços nem envio, e não encontrou nenhum anúncio de kit plug-in da Enphase para os Estados Unidos.` },
          { q: `Quando a Enphase lançou seu kit de varanda?`, a: `Comunicados da Enphase de 7 de maio de 2025 (Alemanha) e 12 de maio de 2025 (Bélgica) anunciaram os primeiros lançamentos. A PromptQuorum não encontrou nenhum comunicado datado para Países Baixos, Áustria, Luxemburgo ou França.` },
          { q: `O IQ Balcony System inclui painéis solares?`, a: `Depende do pacote e do país. A página belga da Enphase diz que painéis, suportes e fixação não fazem parte do kit, enquanto suas páginas alemã e francesa listam dois módulos Aiko de 460 W no pacote completo e sua página holandesa cita os mesmos módulos em um pacote chamado Elektronicapakket. Consulte a página de produto do seu país (lida em 23 de dezembro de 2026).` },
          { q: `A Enphase divulga números de envio específicos de varanda?`, a: `A PromptQuorum não encontrou nenhum: o comunicado de resultados do terceiro trimestre de 2026 traz os envios de microinversores e baterias da empresa inteira e não menciona produtos de varanda ou plug-in.` },
          { q: `O IQ Balcony System precisa de conexão com a internet?`, a: `Segundo as páginas de produto alemã e francesa da Enphase (lidas em 23 de dezembro de 2026), é preciso uma conexão com a internet para configurar e monitorar o sistema; a versão Wi-Fi mais celular inclui um plano de dados integrado de 5 anos.` },
        ],
      },
    },
  },
  ja: {
    theme: 'Balcony Solar Money Pages',
    heroImage: '/images/enphase-microinverter-balcony-solar-overview-hero-ja.webp',
    title: 'Enphase：バルコニー太陽光発電用マイクロインバーター企業プロフィール',
    seoTitle: 'Enphase企業情報：IQ Balconyの国別ページ',
    metaDescription: 'Enphaseの企業プロフィールです。Nasdaq上場、本社所在地、IQ Balcony Systemを、2026年12月23日に読み取った同社の国別ページとリリースに基づいて紹介します。',
    publishDate: '2026-07-19',
    dateModified: '2026-12-23',
    audience: 'Enphaseをマイクロインバーター企業として調査している読者',
    intro: `2026年12月23日に読み取ったEnphase自身の国別ページによると、プラグイン式キットIQ Balcony Systemの製品ページは、ドイツ、ベルギー、オランダ、オーストリア、ルクセンブルク、フランスにあります。2025年5月7日(ドイツ)と2025年5月12日(ベルギー)付のEnphaseのプレスリリースが、最初の2か国での発売を発表しました。PromptQuorumはこのキットをテストしていません。`,
    leadAnswerBlock: `**2026年12月23日に読み取ったEnphaseの国別ページによると、プラグイン式キットIQ Balcony Systemの製品ページは、ドイツ、ベルギー、オランダ、オーストリア、ルクセンブルク、フランスにあります。2025年5月7日と12日付のリリースがドイツとベルギーでの発売を発表しました。PromptQuorumはこのキットをテストしていません。**`,
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        title: 'Enphase：主な事実',
        items: [
          `Enphaseの[2026年第3四半期決算リリース](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm)(2026年10月27日付、2026年12月23日に読み取った)によると、Enphase Energyはグローバルなエネルギー技術企業で、発信地はカリフォルニア州フレモント、NASDAQ: ENPHとして上場しています。[2024年度の年次報告書](https://www.sec.gov/Archives/edgar/data/1463101/000146310125000024/enph-20241231.htm)には、2006年3月に当初創業したと記載されています。`,
          `同リリースは、2026年第3四半期にIQ Microinvertersを約142万個、IQ Batteriesを129.9 MWh出荷したと報告していますが、バルコニー用やプラグイン式の製品には触れていません。そのため、PromptQuorumはバルコニー専用の出荷量を示せません。`,
          `Enphaseの国別サイトのうち、ドイツ、ベルギー(オランダ語・フランス語)、オランダ、オーストリア、ルクセンブルク(フランス語)、フランスにはプラグイン式キットのページがあります。スイス、英国、スペイン、イタリア、ポーランド、日本のトップページには、読み取った時点で見当たりませんでした。在庫、価格、配送は読み取っていません。`,
          `Enphaseの[ドイツ語の製品ページ](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk)には、電子部品パッケージごとにIQ8HCマイクロインバーター2台とIQ Balcony Gateway 1台、モジュール7枚・マイクロインバーター7台までの拡張、コンセントへ送れる最大出力として800 W(VDE 0126-95)が記載されています。ドイツのストアには、460 Wモジュール2枚付きの完全パッケージも掲載されています。`,
          `PromptQuorumが日付入りのプレスリリースを見つけられたのは、ドイツ(2025年5月7日)とベルギー(2025年5月12日)の発売のみです。[investor.enphase.com](https://investor.enphase.com)はPromptQuorumの取得を拒否した(HTTP 403)ため、これらの日付は転載コピーで読み取りました。`,
          `PromptQuorumは、米国または韓国向けのEnphase製プラグイン式キットの発表を見つけられませんでした。Enphaseの日本語サイトにはIQ8マイクロインバーターが掲載され、プラグイン式キットは掲載されていません。`,
        ],
      },
      snapshot: {
        title: 'Enphase：企業スナップショット',
        content: `Enphaseの[2024年度の年次報告書](https://www.sec.gov/Archives/edgar/data/1463101/000146310125000024/enph-20241231.htm)(2025年提出、2026年12月23日に読み取った)によると、Enphase Energy, Inc.はデラウェア州で設立され、本社(principal executive offices)はカリフォルニア州フレモントのBayside Parkway 47281にあり、Nasdaq Global MarketでENPHとして取引され、「originally founded in March 2006」(2006年3月に当初創業)とされています。[2026年第3四半期のリリース](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm)(2026年10月27日付)は、約9,080万個のマイクロインバーターを出荷し、165か国超で530万超のEnphaseベースのシステムが稼働していると記していますが、この累計値の基準日は示していません。PromptQuorumは株主名簿を読み取っておらず、株式の保有者については何も述べません。`,
        snippetBlocks: [
          { type: 'one-sentence', text: `2026年12月23日に読み取ったEnphaseの開示資料によると、Enphase Energyはカリフォルニア州フレモントの企業で、2006年3月に当初創業し、NasdaqにENPHとして上場しており、国別ページにはプラグイン式キットIQ Balcony Systemが掲載されています。` },
          { type: 'plain-terms', text: `Enphaseはマイクロインバーターと家庭用蓄電池を出荷する米国企業で、同社自身のページには、欧州6市場のバルコニー向けプラグイン式キットが載っています。PromptQuorumはこのキットをテストしていません。` },
        ],
      },
      timeline: {
        title: 'バルコニー市場参入の時系列',
        content: `以下の日付は、2026年12月23日に、挙げたコピーで読み取ったEnphaseの年次報告書とプレスリリースによります。[investor.enphase.com](https://investor.enphase.com)はPromptQuorumの取得にHTTP 403を返したため、リリースの日付はそこでは読み取れませんでした。オランダ、オーストリア、ルクセンブルク、フランスについては、Enphaseのサイトに製品ページがあるものの、発売日を記したプレスリリースはPromptQuorumには見つかりませんでした。`,
        items: [
          `2006年3月：Enphaseが当初創業(2024年度年次報告書)。`,
          `2025年5月7日：EnphaseがIQ Balcony Systemをドイツで発表(フレモント発のリリース。[Finvizのコピー](https://finviz.com/news/49488/enphase-energy-launches-iq-balcony-solar-system-in-germany)で読み取った)。`,
          `2025年5月12日：Enphaseがベルギーでの発売を発表。リリースによると、ベルギーは2025年4月に初めてバルコニーソーラーを合法化しました([Seeking Alphaのコピー](https://seekingalpha.com/pr/20099652-enphase-energy-expands-in-europe-with-the-iq-balcony-solar-system-in-belgium)で読み取った)。`,
          `2026年10月27日：Enphaseが2026年第3四半期の決算を発表。リリースにはバルコニー用やプラグイン式の製品への言及はありません。`,
        ],
      },
      lineup: {
        title: 'IQ Balconyシステム',
        content: [
          `Enphaseのドイツ向けリリース(2025年5月7日付、2025年5月8日付の[SolarQuarterのコピー](https://solarquarter.com/2025/05/08/enphase-energy-launches-plug-and-play-iq-balcony-solar-system-in-germany/)で読み取った)は、IQ8HCマイクロインバーター2台(IP67)、IQ Balcony Gateway 1台(IP65)、IQケーブル、ACケーブルからなる基本キットを説明していました。パネルと取り付け部材は別売で、最大でマイクロインバーターとパネル7枚まで拡張でき、モニタリング用に5年間のデータプランが付くとされています。`,
          `Enphaseの[ドイツ語のIQ Balkonkraftwerkページ](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk)(2026年12月23日に読み取った)には、二重ガラスの460 W「Full Black Aiko」モジュール2枚と電子部品を含む完全パッケージが記載され、[ドイツのストア](https://enphase.com/de-de/store/iq-balkonkraftwerk)には、完全パッケージと電子部品パッケージが、それぞれWi-FiとWi-Fi＋モバイル回線の2種類で、さらに拡張パッケージ2種類とともに掲載されています。ページによると、電圧と電流がIQ8HCのデータシートに合致する場合、最大560 Wまでのモジュールに対応し(ページには互換性計算ツールへの案内があります)、コンセントへ送れる最大出力は800 W(VDE 0126-95)で、設定とモニタリングにはインターネット接続が必要です。モバイル回線版には5年間のデータプランが含まれます。ゲートウェイの追加コンセントの数値はEnphaseの国別ページで異なる(ドイツ、ベルギー、フランスのページでは2,760 W、オーストリアのページでは2,000 W、オフグリッド時2,760 W)ため、PromptQuorumは数値を示しません。`,
          `Enphaseの[ベルギーのページ](https://enphase.com/nl-be/homeowners/iq-balcony-solar-system)(2026年12月23日に読み取った)は、IQ8HCについて最大DC入力560 W、最大AC出力384 W、ピーク効率97.4%を記載し、IQ Balconyに5年、IQ Microinverterに25年の保証バッジを表示しています。PromptQuorumは、読み取ったページに価格もローカルAPIの資料も見つけられず、これらの数値はいずれもテストしていません。`,
        ],
      },
      markets: {
        title: 'キットのページがある市場',
        content: [
          `2026年12月23日に、PromptQuorumはEnphaseの国別サイトを読み取りました。プラグイン式キットのページがあるのは、[ドイツ](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk)(IQ Balkonkraftwerk)、[ベルギー](https://enphase.com/nl-be/homeowners/iq-balcony-solar-system)(IQ Balcony Solar System、オランダ語・フランス語)、[オランダ](https://enphase.com/nl-nl/homeowners/iq-zonstekker-elektronicapakket)(IQ Zonstekker)、[オーストリア](https://enphase.com/de-at/homeowners/iq-balcony-solar-system)(IQ Balcony Solar System、ドイツ語)、[ルクセンブルク](https://enphase.com/fr-lu/homeowners/iq-balcony-solar-system)(フランス語)、[フランス](https://enphase.com/fr-fr/homeowners/iq-kit-solaire-plug-and-play)(IQ Kit solaire plug-and-play)です。スイス(ドイツ語)、英国、スペイン、イタリア、ポーランド、日本のトップページには、プラグイン式キットは見当たりませんでした。PromptQuorumはEnphaseのすべての国別サイトを読み取ったわけではなく、各キットの在庫や出荷の有無はページからは分かりませんでした。`,
          `Enphaseの2026年第3四半期決算リリースにはバルコニー用やプラグイン式の製品への言及がなく、PromptQuorumは米国向けのEnphase製プラグイン式キットの発表を見つけられませんでした。米国のプラグイン式太陽光の規格UL 3700は2025年12月に公表されました([Electrek](https://electrek.co/2026/07/20/us-first-ul-3700-balcony-solar-microinverter-hoymiles/)、2026年7月20日付)。EnphaseによるUL 3700の発表は見つかりませんでした。日本については、Enphaseの日本語サイト([enphase.com/ja-jp](https://enphase.com/ja-jp))にIQ8シリーズのマイクロインバーターが掲載され、プラグイン式キットは掲載されていません。Enphaseは2025年4月28日に伊藤忠商事(ITOCHU)を通じた日本でのIQ8出荷開始をリリース([pv magazineのコピー](https://www.pv-magazine.com/press-releases/enphase-energy-enters-the-solar-market-in-japan-with-iq8-microinverters)で読み取った)で発表しましたが、このリリースは東京都の屋根置き太陽光の義務化に関するもので、バルコニー用やプラグイン式キットには触れていません。[enphase.com/ko-kr](https://enphase.com/ko-kr)で韓国語のEnphaseサイトは見つかりませんでした(2026年12月23日にHTTP 404)。これはEnphaseが韓国で販売しているかどうかを示すものではありません。`,
        ],
        callouts: [
          { type: 'note', text: `系統連系・届出・認証に関するルールは国・州・電力会社によって異なります。本プロファイルは法的助言でも電気工事に関する助言でもありません。電力会社または有資格の電気技術者にご相談ください。` },
        ],
      },
      position: {
        title: 'Enphaseの位置付け',
        content: `読み取ったリリースによると、Enphaseはキットを自社ストアとパートナー経由で販売しています。ドイツのリリースはドイツの太陽光製品バンドル提供会社solagoを、ベルギーのリリースは販売代理店GROEP Alelekと施工業者EnergyKingを引用しています(Seeking Alphaのコピー)。ドイツ語のガイド[solaranlage-tipps.de](https://www.solaranlage-tipps.de/blog/enphase-iq8-mikrowechselrichter-test-2026)(2026年12月23日に読み取った)は、IQ Balconyキットではなく、IQ8マイクロインバーター全般を取り上げています。IQ8を価格面で、ストリングインバーターや、Hoymiles、Deye、APsystemsのマイクロインバーターより上のプレミアム帯に位置付け(ガイドの日付は2026年6月20日、ページの最終変更は2026年10月13日)、同ガイドの見方では、バルコニー専用のシステムなら、より安価なマイクロインバーターが賢明な選択であることが多いと書いています。同ガイドによると、ショップへのリンク経由の購入では手数料を受け取っています。Enphase自身のドイツ語ページは、Enphaseアプリで発電量をリアルタイムに追えると述べ、ベルギーのページはマイクロインバーター25年保証のバッジを表示しています。PromptQuorumはこのキットをテストしておらず、価格の比較も行いません。`,
      },
      scaleContext: {
        title: '規模の文脈',
        content: `Enphaseの[2026年第3四半期決算リリース](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm)(2026年10月27日付、2026年12月23日に読み取った)によると、同社は当四半期にIQ Microinvertersを約142万個(655.2 MW DC)、IQ Batteriesを129.9 MWh出荷しました。欧州の売上は約11%減少し(この文には比較期間の記載がありません)、Enphaseはこれを夏季の季節性と一部の太陽光市場の弱さによるものとしています。リリース末尾の会社説明には、累計で約9,080万個のマイクロインバーターを出荷し、165か国超で530万超のシステムが稼働していると記されています。これらは全社の数値です。リリースにはバルコニー用やプラグイン式の製品への言及がなく、PromptQuorumはEnphaseのバルコニー専用の台数や売上の数値を見つけられませんでした。`,
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: `Enphaseとは何ですか？`, a: `2026年第3四半期の決算リリース(2026年12月23日に読み取った)によると、Enphase Energyはカリフォルニア州フレモントのグローバルなエネルギー技術企業で、NASDAQ: ENPHとして上場しています。2024年度の年次報告書には、2006年3月に当初創業したと記載されています。リリースはIQ MicroinvertersとIQ Batteriesの出荷を報告しています。` },
          { q: `Enphaseの所有者は誰ですか？`, a: `Enphase EnergyはNasdaq Global MarketでENPHとして取引されています(2024年度年次報告書の表紙、2026年12月23日に読み取った)。PromptQuorumは株主名簿を読み取っていないため、所有構造の内訳は示しません。` },
          { q: `Enphaseはバルコニーソーラー専業の会社ですか？`, a: `Enphaseの2026年第3四半期リリースは全社のマイクロインバーターと蓄電池の出荷を説明しており、バルコニー用製品には触れていません。IQ Balcony Systemは、同社の国別サイトで製品ページの1つとして載っています。PromptQuorumはバルコニー専用の販売数値を見つけられませんでした。` },
          { q: `IQ Balcony Systemとは何ですか？`, a: `Enphaseの製品ページ(2026年12月23日に読み取った)によると、IQ8HCマイクロインバーター2台とIQ Balcony Gateway 1台からなるバルコニー用のプラグイン式キットで、モジュール7枚・IQ8HCマイクロインバーター7台まで拡張できます。コンセントへ送れる最大出力としてEnphaseは800 Wを挙げています。` },
          { q: `IQ Balconyキットのページがあるのはどの国ですか？`, a: `Enphase自身のサイトには、ドイツ、ベルギー、オランダ、オーストリア、ルクセンブルク、フランスにプラグイン式キットのページがあります(2026年12月23日に読み取った)。スイス、英国、スペイン、イタリア、ポーランド、日本のトップページには見当たりませんでした。PromptQuorumは在庫、価格、配送を読み取っておらず、米国向けのEnphase製プラグイン式キットの発表も見つけられませんでした。` },
          { q: `Enphaseはいつバルコニー用キットを発売しましたか？`, a: `2025年5月7日(ドイツ)と2025年5月12日(ベルギー)付のEnphaseのプレスリリースが、最初の発売を発表しました。オランダ、オーストリア、ルクセンブルク、フランスについては、日付入りのリリースをPromptQuorumは見つけられませんでした。` },
          { q: `IQ Balcony Systemにはソーラーパネルが含まれますか？`, a: `パッケージと国によって異なります。Enphaseのベルギーのページは、パネル、架台、取り付け部材はキットに含まれないとしていますが、ドイツ語とフランス語のページは完全パッケージに460 WのAikoモジュール2枚を挙げ、オランダ語のページは同じモジュールをElektronicapakketという名前のパッケージに載せています。お住まいの国の製品ページをご覧ください(2026年12月23日に読み取った)。` },
          { q: `Enphaseはバルコニー専用の出荷数を公表していますか？`, a: `PromptQuorumは見つけられませんでした。2026年第3四半期の決算リリースは全社のマイクロインバーターと蓄電池の出荷を示しており、バルコニー用やプラグイン式の製品には触れていません。` },
          { q: `IQ Balcony Systemにはインターネット接続が必要ですか？`, a: `Enphaseのドイツ語とフランス語の製品ページ(2026年12月23日に読み取った)によると、設定とモニタリングにはインターネット接続が必要です。Wi-Fi＋モバイル回線版には、5年間のデータプランが組み込まれています。` },
        ],
      },
    },
  },
  zh: {
    theme: 'Balcony Solar Money Pages',
    heroImage: '/images/enphase-microinverter-balcony-solar-overview-hero-zh.webp',
    title: 'Enphase：阳台光伏微型逆变器企业概况',
    seoTitle: 'Enphase概况：IQ Balcony阳台光伏套件',
    metaDescription: 'Enphase企业概况：纳斯达克上市、总部位于弗里蒙特，以及IQ Balcony系统，依据2026年12月23日读取的Enphase各国页面与新闻稿整理，未做实测。',
    publishDate: '2026-07-19',
    dateModified: '2026-12-23',
    audience: '正在研究Enphase作为微型逆变器企业的读者',
    intro: `据读取于2026年12月23日的Enphase各国官方页面，即插即用套件IQ Balcony System在德国、比利时、荷兰、奥地利、卢森堡和法国设有产品页面。Enphase日期为2025年5月7日（德国）和2025年5月12日（比利时）的新闻稿宣布了最先两个国家的发售。PromptQuorum未测试该套件。`,
    leadAnswerBlock: `**据读取于2026年12月23日的Enphase各国页面，即插即用套件IQ Balcony System在德国、比利时、荷兰、奥地利、卢森堡和法国设有产品页面；2025年5月7日和12日的新闻稿宣布了德国和比利时的发售。PromptQuorum未测试该套件。**`,
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        title: 'Enphase：关键事实',
        items: [
          `据Enphase的[2026年第三季度业绩新闻稿](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm)（2026年10月27日，读取于2026年12月23日），Enphase Energy是一家全球能源技术公司，新闻稿发自加利福尼亚州弗里蒙特，股票代码为NASDAQ: ENPH；其[2024年度年报](https://www.sec.gov/Archives/edgar/data/1463101/000146310125000024/enph-20241231.htm)称公司最初成立于2006年3月。`,
          `同一新闻稿称，2026年第三季度出货约142万个IQ Microinverters和129.9 MWh的IQ Batteries，且未提及阳台或即插即用产品，因此PromptQuorum无法给出阳台专属的出货量。`,
          `Enphase的德国、比利时（荷兰语和法语）、荷兰、奥地利、卢森堡（法语）和法国各国站点设有即插即用套件页面；瑞士、英国、西班牙、意大利、波兰和日本的首页在读取时未见此类页面。库存、价格和配送情况未读取。`,
          `Enphase的[德国产品页面](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk)列出每个电子套件含两个IQ8HC微型逆变器和一个IQ Balcony Gateway，可扩展至七块组件配七个微型逆变器，并称馈入家中插座的最大功率为800 W（VDE 0126-95）；德国商店还列出含两块460 W组件的完整套装。`,
          `PromptQuorum只找到德国（2025年5月7日）和比利时（2025年5月12日）发售的带日期新闻稿；[investor.enphase.com](https://investor.enphase.com)拒绝了PromptQuorum的访问（HTTP 403），因此这些日期是在转载副本中读取的。`,
          `PromptQuorum未找到Enphase面向美国或韩国的即插即用套件公告；Enphase日本站点列出IQ8微型逆变器，未列出即插即用套件。`,
        ],
      },
      snapshot: {
        title: 'Enphase：企业概况',
        content: `据Enphase的[2024年度年报](https://www.sec.gov/Archives/edgar/data/1463101/000146310125000024/enph-20241231.htm)（2025年提交，读取于2026年12月23日），Enphase Energy, Inc.在特拉华州注册，主要办公地址为加利福尼亚州弗里蒙特Bayside Parkway 47281号，在Nasdaq Global Market以ENPH交易，并“originally founded in March 2006”（最初成立于2006年3月）。其[2026年第三季度新闻稿](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm)（2026年10月27日）称累计出货约9080万个微型逆变器，在超过165个国家部署了逾530万套基于Enphase的系统，但未给出这些累计数字的截止日期。PromptQuorum未读取股东名单，对谁持有股份不作任何说明。`,
        snippetBlocks: [
          { type: 'one-sentence', text: `据读取于2026年12月23日的Enphase披露文件，Enphase Energy是一家位于加利福尼亚州弗里蒙特的公司，最初成立于2006年3月，在Nasdaq以ENPH上市，其各国页面展示了即插即用套件IQ Balcony System。` },
          { type: 'plain-terms', text: `Enphase是一家美国公司，出货微型逆变器和家用电池；其自有页面显示，该阳台即插即用套件出现在六个欧洲市场。PromptQuorum未测试该套件。` },
        ],
      },
      timeline: {
        title: '阳台市场进入时间线',
        content: `以下日期来自Enphase的年报和新闻稿，于2026年12月23日在所列副本中读取。[investor.enphase.com](https://investor.enphase.com)对PromptQuorum的访问返回HTTP 403，因此无法在该站读取新闻稿日期。对于荷兰、奥地利、卢森堡和法国，PromptQuorum在Enphase站点上找到了产品页面，但未找到注明发售日期的新闻稿。`,
        items: [
          `2006年3月：Enphase最初成立（2024年度年报）。`,
          `2025年5月7日：Enphase在德国宣布IQ Balcony System（新闻稿发自弗里蒙特，在[Finviz副本](https://finviz.com/news/49488/enphase-energy-launches-iq-balcony-solar-system-in-germany)中读取）。`,
          `2025年5月12日：Enphase在比利时宣布该系统；新闻稿称比利时于2025年4月首次将阳台光伏系统合法化（在[Seeking Alpha副本](https://seekingalpha.com/pr/20099652-enphase-energy-expands-in-europe-with-the-iq-balcony-solar-system-in-belgium)中读取）。`,
          `2026年10月27日：Enphase发布2026年第三季度业绩；新闻稿未提及阳台或即插即用产品。`,
        ],
      },
      lineup: {
        title: 'IQ Balcony系统',
        content: [
          `Enphase德国新闻稿（2025年5月7日，在2025年5月8日的[SolarQuarter副本](https://solarquarter.com/2025/05/08/enphase-energy-launches-plug-and-play-iq-balcony-solar-system-in-germany/)中读取）描述的基础套件含两个IQ8HC微型逆变器（IP67）、一个IQ Balcony Gateway（IP65）、IQ电缆和一根交流电源线；光伏组件和安装件另售，最多可扩展至七个微型逆变器和组件，并附带用于监控的5年数据套餐。`,
          `Enphase的[德国IQ Balkonkraftwerk页面](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk)（读取于2026年12月23日）列出含两块460 W“Full Black Aiko”双玻组件及电子部件的完整套装，[德国商店](https://enphase.com/de-de/store/iq-balkonkraftwerk)则列出完整套装和电子套装，各有Wi-Fi版和Wi-Fi加蜂窝网络版，另有两种扩展套装。页面称，电压和电流与IQ8HC数据表相符时，560 W以内的组件兼容（页面提供兼容性计算器），馈入插座的最大功率为800 W（VDE 0126-95），设置和监控需要联网，蜂窝网络版含5年数据套餐。Enphase各国页面对网关额外插座的数值不一致（德国、比利时和法国页面为2,760 W；奥地利页面为2,000 W，离网时2,760 W），因此PromptQuorum不给出该数值。`,
          `Enphase的[比利时页面](https://enphase.com/nl-be/homeowners/iq-balcony-solar-system)（读取于2026年12月23日）列出IQ8HC最大直流输入560 W、最大交流输出384 W、峰值效率97.4%，并显示IQ Balcony 5年、IQ Microinverter 25年的质保标识。PromptQuorum在所读页面上未找到价格或本地API文档，也未测试上述任何数值。`,
        ],
      },
      markets: {
        title: '设有套件页面的市场',
        content: [
          `2026年12月23日，PromptQuorum读取了Enphase的各国站点。设有即插即用套件页面的有：[德国](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk)（IQ Balkonkraftwerk）、[比利时](https://enphase.com/nl-be/homeowners/iq-balcony-solar-system)（IQ Balcony Solar System，荷兰语和法语）、[荷兰](https://enphase.com/nl-nl/homeowners/iq-zonstekker-elektronicapakket)（IQ Zonstekker）、[奥地利](https://enphase.com/de-at/homeowners/iq-balcony-solar-system)（IQ Balcony Solar System，德语）、[卢森堡](https://enphase.com/fr-lu/homeowners/iq-balcony-solar-system)（法语）和[法国](https://enphase.com/fr-fr/homeowners/iq-kit-solaire-plug-and-play)（IQ Kit solaire plug-and-play）。瑞士（德语）、英国、西班牙、意大利、波兰和日本的首页未见即插即用套件。PromptQuorum并未读取Enphase的所有国家站点，也无法从页面判断各套件是否有库存或能否发货。`,
          `Enphase的2026年第三季度业绩新闻稿未提及阳台或即插即用产品，PromptQuorum也未找到Enphase面向美国的即插即用套件公告。美国即插即用光伏标准UL 3700于2025年12月发布（[Electrek](https://electrek.co/2026/07/20/us-first-ul-3700-balcony-solar-microinverter-hoymiles/)，2026年7月20日）；PromptQuorum未找到Enphase关于UL 3700的公告。Enphase的日本站点（[enphase.com/ja-jp](https://enphase.com/ja-jp)）列出IQ8系列微型逆变器，未列出即插即用套件；Enphase于2025年4月28日在一份新闻稿（读取于[pv magazine副本](https://www.pv-magazine.com/press-releases/enphase-energy-enters-the-solar-market-in-japan-with-iq8-microinverters)）中宣布通过ITOCHU在日本开始IQ8出货，该新闻稿涉及东京的屋顶光伏要求，未提及阳台或即插即用套件。PromptQuorum在[enphase.com/ko-kr](https://enphase.com/ko-kr)未找到韩语的Enphase站点（2026年12月23日返回HTTP 404）；这并不说明Enphase是否在韩国销售。`,
        ],
        callouts: [
          { type: 'note', text: `并网、登记和认证规则因国家、州和电力公司而异;本介绍不构成法律或电气方面的建议。请向您的电力公司或有资质的电工咨询。` },
        ],
      },
      position: {
        title: 'Enphase的市场定位',
        content: `据所读新闻稿，Enphase通过自有商店和合作伙伴销售该套件：德国新闻稿引用了德国光伏产品组合商solago，比利时新闻稿引用了分销商GROEP Alelek和安装商EnergyKing（Seeking Alpha副本）。德语指南[solaranlage-tipps.de](https://www.solaranlage-tipps.de/blog/enphase-iq8-mikrowechselrichter-test-2026)（读取于2026年12月23日）评述的是IQ8微型逆变器整体，而不是IQ Balcony套件；它将IQ8归入高端价格档，定价高于组串式逆变器以及Hoymiles、Deye和APsystems的微型逆变器（指南日期为2026年6月20日，页面最后修改于2026年10月13日），并写道在其看来，对于纯阳台系统，更便宜的微型逆变器通常是更明智的选择。据该指南自述，通过其商店链接购买时它会获得佣金。Enphase自己的德国页面称用户可在Enphase应用中实时查看发电量，其比利时页面显示微型逆变器25年质保标识。PromptQuorum未测试该套件，也不比较价格。`,
      },
      scaleContext: {
        title: '规模背景',
        content: `据Enphase的[2026年第三季度业绩新闻稿](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm)（2026年10月27日，读取于2026年12月23日），公司当季出货约142万个IQ Microinverters（655.2 MW DC）和129.9 MWh的IQ Batteries；欧洲收入下降约11%（该句未说明比较期间），Enphase将其归因于夏季季节性因素和部分光伏市场疲软。新闻稿末尾的公司简介称累计出货约9080万个微型逆变器，在超过165个国家部署了逾530万套系统。这些是全公司数字：新闻稿未提及阳台或即插即用产品，PromptQuorum也未找到Enphase公布的阳台专属数量或收入数字。`,
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: `Enphase是什么？`, a: `据其2026年第三季度业绩新闻稿（读取于2026年12月23日），Enphase Energy是一家位于加利福尼亚州弗里蒙特的全球能源技术公司，股票代码为NASDAQ: ENPH；其2024年度年报称公司最初成立于2006年3月。新闻稿报告了IQ Microinverters和IQ Batteries的出货。` },
          { q: `谁拥有Enphase？`, a: `Enphase Energy在Nasdaq Global Market以ENPH交易（2024年度年报封面，读取于2026年12月23日）。PromptQuorum未读取股东名单，因此不提供股权构成。` },
          { q: `Enphase是专注于阳台光伏的公司吗？`, a: `Enphase的2026年第三季度新闻稿描述的是全公司的微型逆变器和电池出货，未提及阳台产品；IQ Balcony System在其各国站点上只是其中一个产品页面。PromptQuorum未找到阳台专属的销售数字。` },
          { q: `IQ Balcony System是什么？`, a: `据Enphase产品页面（读取于2026年12月23日），它是一款阳台即插即用套件，含两个IQ8HC微型逆变器和一个IQ Balcony Gateway，可扩展至七块组件配七个IQ8HC微型逆变器；Enphase给出的馈入家中插座的最大功率为800 W。` },
          { q: `哪些国家有IQ Balcony套件页面？`, a: `Enphase自有站点在德国、比利时、荷兰、奥地利、卢森堡和法国设有即插即用套件页面（读取于2026年12月23日）；瑞士、英国、西班牙、意大利、波兰和日本的首页未见此类页面。PromptQuorum未读取库存、价格和配送情况，也未找到Enphase面向美国的即插即用套件公告。` },
          { q: `Enphase何时推出阳台套件？`, a: `Enphase日期为2025年5月7日（德国）和2025年5月12日（比利时）的新闻稿宣布了最先的发售。对于荷兰、奥地利、卢森堡和法国，PromptQuorum未找到带日期的新闻稿。` },
          { q: `IQ Balcony System包含光伏组件吗？`, a: `视套装和国家而定。Enphase比利时页面称组件、支架和安装件不属于该套件，而其德国和法国页面在完整套装中列出两块460 W的Aiko组件，荷兰页面则把同样的组件列在名为Elektronicapakket的套装下。请查看您所在国家的产品页面（读取于2026年12月23日）。` },
          { q: `Enphase是否公布阳台专属的出货数字？`, a: `PromptQuorum未找到：2026年第三季度业绩新闻稿给出的是全公司微型逆变器和电池出货，未提及阳台或即插即用产品。` },
          { q: `IQ Balcony System需要联网吗？`, a: `据Enphase德国和法国产品页面（读取于2026年12月23日），设置和监控需要联网；Wi-Fi加蜂窝网络版内置5年数据套餐。` },
        ],
      },
    },
  },
  ar: {
    theme: 'Balcony Solar Money Pages',
    heroImage: '/images/enphase-microinverter-balcony-solar-overview-hero-ar.webp',
    title: 'Enphase: ملف الشركة الخاص بالميكرو إنفرتر للطاقة الشمسية للشرفات',
    seoTitle: 'Enphase: ملف شركة ومجموعة IQ Balcony للشرفات',
    metaDescription: 'ملف شركة Enphase للطاقة الشمسية للشرفات: ناسداك ومقر فريمونت ونظام IQ Balcony، من صفحات الدول والبيانات التي قُرئت في 23 ديسمبر 2026.',
    publishDate: '2026-07-19',
    dateModified: '2026-12-23',
    audience: 'القراء الذين يبحثون عن Enphase كشركة متخصصة في الميكرو إنفرتر',
    intro: `وفق صفحات الدول الخاصة بشركة Enphase، التي قُرئت في 23 ديسمبر 2026، توجد صفحات منتج لمجموعة IQ Balcony System القابلة للتوصيل المباشر في ألمانيا وبلجيكا وهولندا والنمسا ولوكسمبورغ وفرنسا. أعلنت بيانات صحفية من Enphase بتاريخ 7 مايو 2025 (ألمانيا) و12 مايو 2025 (بلجيكا) عن أول إطلاقين. لم تختبر PromptQuorum المجموعة.`,
    leadAnswerBlock: `**وفق صفحات الدول الخاصة بشركة Enphase (قُرئت في 23 ديسمبر 2026)، توجد صفحات منتج لمجموعة IQ Balcony System القابلة للتوصيل المباشر في ألمانيا وبلجيكا وهولندا والنمسا ولوكسمبورغ وفرنسا؛ وأعلنت بيانات 7 و12 مايو 2025 عن ألمانيا وبلجيكا. لم تختبر PromptQuorum المجموعة.**`,
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        title: 'Enphase: أهم الحقائق',
        items: [
          `وفق [بيان نتائج الربع الثالث من 2026](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm) الصادر عن Enphase (27 أكتوبر 2026، قُرئ في 23 ديسمبر 2026)، فإن Enphase Energy شركة عالمية لتقنيات الطاقة، صدر البيان من فريمونت بولاية كاليفورنيا، وهي مدرجة بالرمز NASDAQ: ENPH؛ ويذكر [التقرير السنوي لعام 2024](https://www.sec.gov/Archives/edgar/data/1463101/000146310125000024/enph-20241231.htm) أنها تأسست في الأصل في مارس 2006.`,
          `يذكر البيان نفسه شحن نحو 1.42 مليون IQ Microinverters و129.9 MWh من IQ Batteries في الربع الثالث من 2026، ولا يذكر منتجات الشرفات أو المنتجات القابلة للتوصيل المباشر، لذا لا تملك PromptQuorum رقم شحن خاصًا بالشرفات.`,
          `تضم مواقع Enphase في ألمانيا وبلجيكا (الهولندية والفرنسية) وهولندا والنمسا ولوكسمبورغ (الفرنسية) وفرنسا صفحة لمجموعة التوصيل المباشر؛ أما الصفحات الرئيسية لسويسرا والمملكة المتحدة وإسبانيا وإيطاليا وبولندا واليابان فلم تُظهر أي صفحة كهذه عند قراءتها. لم تُقرأ المخزونات ولا الأسعار ولا الشحن.`,
          `تذكر [صفحة المنتج الألمانية](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk) لدى Enphase لكل مجموعة إلكترونيات اثنين من ميكرو إنفرتر IQ8HC وبوابة IQ Balcony Gateway، والتوسعة إلى سبع ألواح مع سبعة ميكرو إنفرتر، و800 W كحد أقصى يُغذّى به مقبس المنزل (VDE 0126-95)؛ كما يعرض المتجر الألماني حزمًا كاملة بلوحين قدرة كل منهما 460 W.`,
          `لم تجد PromptQuorum بيانًا صحفيًا مؤرخًا إلا لإطلاقي ألمانيا (7 مايو 2025) وبلجيكا (12 مايو 2025)؛ ورفض موقع [investor.enphase.com](https://investor.enphase.com) طلب PromptQuorum (HTTP 403)، لذلك قُرئت هذه التواريخ في نسخ أُعيد نشرها.`,
          `لم تجد PromptQuorum إعلانًا عن مجموعة توصيل مباشر من Enphase للولايات المتحدة أو كوريا؛ ويعرض موقع Enphase الياباني ميكرو إنفرتر IQ8 ولا يعرض مجموعة توصيل مباشر.`,
        ],
      },
      snapshot: {
        title: 'Enphase: لمحة عن الشركة',
        content: `وفق [التقرير السنوي لعام 2024](https://www.sec.gov/Archives/edgar/data/1463101/000146310125000024/enph-20241231.htm) لدى Enphase (قُدّم في 2025، وقُرئ في 23 ديسمبر 2026)، فإن Enphase Energy, Inc. مسجلة في ولاية ديلاوير، ومقرها الرئيسي في 47281 Bayside Parkway في فريمونت بولاية كاليفورنيا، وتُتداول بالرمز ENPH في Nasdaq Global Market، وقد "originally founded in March 2006" (تأسست في الأصل في مارس 2006). ويذكر [بيان الربع الثالث من 2026](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm) (27 أكتوبر 2026) أنها شحنت نحو 90.8 مليون ميكرو إنفرتر وأن أكثر من 5.3 مليون نظام مبني على Enphase منتشرة في أكثر من 165 دولة، دون ذكر تاريخ لهذه الأرقام التراكمية. لم تقرأ PromptQuorum قائمة المساهمين ولا تصدر أي حكم عمّن يملك الأسهم.`,
        snippetBlocks: [
          { type: 'one-sentence', text: `وفق وثائق Enphase (قُرئت في 23 ديسمبر 2026)، فإن Enphase Energy شركة في فريمونت بولاية كاليفورنيا، تأسست في الأصل في مارس 2006 ومدرجة في ناسداك بالرمز ENPH، وتعرض صفحات الدول لديها مجموعة التوصيل المباشر IQ Balcony System.` },
          { type: 'plain-terms', text: `Enphase شركة أمريكية تشحن ميكرو إنفرتر وبطاريات منزلية؛ وتعرض صفحاتها مجموعة توصيل مباشر للشرفات في ستة أسواق أوروبية. لم تختبر PromptQuorum المجموعة.` },
        ],
      },
      timeline: {
        title: 'الجدول الزمني لدخول سوق الشرفات',
        content: `التواريخ التالية مأخوذة من التقرير السنوي والبيانات الصحفية لدى Enphase، وقُرئت في النسخ المذكورة في 23 ديسمبر 2026. أعاد موقع [investor.enphase.com](https://investor.enphase.com) الرمز HTTP 403 لطلب PromptQuorum، لذلك تعذّرت قراءة تواريخ البيانات هناك. وبالنسبة إلى هولندا والنمسا ولوكسمبورغ وفرنسا، وجدت PromptQuorum صفحات منتج على مواقع Enphase ولم تجد بيانًا صحفيًا يحدد تاريخ الإطلاق.`,
        items: [
          `مارس 2006: تأسيس Enphase في الأصل (التقرير السنوي لعام 2024).`,
          `7 مايو 2025: Enphase تعلن عن IQ Balcony System في ألمانيا (بيان صادر من فريمونت، قُرئ في [نسخة على Finviz](https://finviz.com/news/49488/enphase-energy-launches-iq-balcony-solar-system-in-germany)).`,
          `12 مايو 2025: Enphase تعلن عن النظام في بلجيكا؛ ويذكر البيان أن بلجيكا أجازت أنظمة الطاقة الشمسية للشرفات لأول مرة في أبريل 2025 (قُرئ في [نسخة على Seeking Alpha](https://seekingalpha.com/pr/20099652-enphase-energy-expands-in-europe-with-the-iq-balcony-solar-system-in-belgium)).`,
          `27 أكتوبر 2026: Enphase تعلن نتائج الربع الثالث من 2026؛ ولا يذكر البيان منتجات الشرفات أو المنتجات القابلة للتوصيل المباشر.`,
        ],
      },
      lineup: {
        title: 'نظام IQ Balcony',
        content: [
          `وصف بيان Enphase الخاص بألمانيا (7 مايو 2025، قُرئ في [نسخة SolarQuarter](https://solarquarter.com/2025/05/08/enphase-energy-launches-plug-and-play-iq-balcony-solar-system-in-germany/) بتاريخ 8 مايو 2025) مجموعة أساسية من ميكرو إنفرتر IQ8HC اثنين (IP67) وبوابة IQ Balcony Gateway واحدة (IP65) وكابلات IQ وكابل طاقة AC؛ وتُباع الألواح ومواد التركيب منفصلة، مع توسعة حتى سبعة ميكرو إنفرتر وألواح، وخطة بيانات لمدة 5 سنوات للمراقبة.`,
          `تذكر [صفحة IQ Balkonkraftwerk الألمانية](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk) لدى Enphase (قُرئت في 23 ديسمبر 2026) حزمة كاملة بلوحين "Full Black Aiko" قدرة كل منهما 460 W بزجاج مزدوج مع الإلكترونيات، ويعرض [المتجر الألماني](https://enphase.com/de-de/store/iq-balkonkraftwerk) حزمًا كاملة وحزم إلكترونيات، كلٌّ منها بنسخة Wi-Fi ونسخة Wi-Fi مع الشبكة الخلوية، إضافة إلى حزمتي توسعة. وتذكر الصفحة أن الألواح حتى 560 W متوافقة إذا طابق جهدها وتيارها ورقة بيانات IQ8HC (وتشير الصفحة إلى حاسبة توافق)، وأن 800 W هو الحد الأقصى الذي يُغذّى به المقبس (VDE 0126-95)، وأن الاتصال بالإنترنت لازم للإعداد والمراقبة، وأن النسخة الخلوية تشمل خطة بيانات لمدة 5 سنوات. وتختلف أرقام Enphase للمقبس الإضافي في البوابة بين صفحات الدول (2,760 W في الصفحات الألمانية والبلجيكية والفرنسية؛ و2,000 W، أو 2,760 W خارج الشبكة، في الصفحة النمساوية)، لذلك لا تذكر PromptQuorum رقمًا.`,
          `تذكر [الصفحة البلجيكية](https://enphase.com/nl-be/homeowners/iq-balcony-solar-system) لدى Enphase (قُرئت في 23 ديسمبر 2026) لجهاز IQ8HC دخلًا أقصى 560 W تيار مستمر وخرجًا أقصى 384 W تيار متردد وكفاءة ذروة 97.4%، وتعرض شارتي ضمان: 5 سنوات لـ IQ Balcony و25 سنة لـ IQ Microinverter. لم تجد PromptQuorum سعرًا ولا توثيقًا لواجهة برمجة محلية في الصفحات المقروءة، ولم تختبر أيًّا من هذه الأرقام.`,
        ],
      },
      markets: {
        title: 'الأسواق التي لها صفحة للمجموعة',
        content: [
          `في 23 ديسمبر 2026 قرأت PromptQuorum مواقع Enphase الخاصة بالدول. توجد صفحات لمجموعة التوصيل المباشر في [ألمانيا](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk) (IQ Balkonkraftwerk) و[بلجيكا](https://enphase.com/nl-be/homeowners/iq-balcony-solar-system) (IQ Balcony Solar System، بالهولندية والفرنسية) و[هولندا](https://enphase.com/nl-nl/homeowners/iq-zonstekker-elektronicapakket) (IQ Zonstekker) و[النمسا](https://enphase.com/de-at/homeowners/iq-balcony-solar-system) (IQ Balcony Solar System، بالألمانية) و[لوكسمبورغ](https://enphase.com/fr-lu/homeowners/iq-balcony-solar-system) (بالفرنسية) و[فرنسا](https://enphase.com/fr-fr/homeowners/iq-kit-solaire-plug-and-play) (IQ Kit solaire plug-and-play). أما الصفحات الرئيسية لسويسرا (بالألمانية) والمملكة المتحدة وإسبانيا وإيطاليا وبولندا واليابان فلم تُظهر مجموعة توصيل مباشر. لم تقرأ PromptQuorum كل مواقع Enphase الخاصة بالدول، ولم تستطع أن تعرف من الصفحات هل كل مجموعة متوفرة في المخزون أو تُشحن.`,
          `لا يذكر بيان نتائج الربع الثالث من 2026 لدى Enphase منتجات الشرفات أو المنتجات القابلة للتوصيل المباشر، ولم تجد PromptQuorum إعلانًا عن مجموعة توصيل مباشر من Enphase للولايات المتحدة. نُشر معيار UL 3700 الأمريكي للطاقة الشمسية القابلة للتوصيل المباشر في ديسمبر 2025 ([Electrek](https://electrek.co/2026/07/20/us-first-ul-3700-balcony-solar-microinverter-hoymiles/)، 20 يوليو 2026)؛ ولم تجد PromptQuorum إعلانًا من Enphase بشأن UL 3700. ويعرض موقع Enphase الياباني ([enphase.com/ja-jp](https://enphase.com/ja-jp)) ميكرو إنفرتر سلسلة IQ8 ولا يعرض مجموعة توصيل مباشر؛ وأعلنت Enphase في 28 أبريل 2025 بدء شحن IQ8 إلى اليابان مع ITOCHU في بيان (قُرئ في [نسخة pv magazine](https://www.pv-magazine.com/press-releases/enphase-energy-enters-the-solar-market-in-japan-with-iq8-microinverters)) عن اشتراط الطاقة الشمسية على الأسطح في طوكيو، لا يذكر مجموعات الشرفات أو التوصيل المباشر. ولم تجد PromptQuorum موقعًا كوريًا لشركة Enphase على [enphase.com/ko-kr](https://enphase.com/ko-kr) (HTTP 404 في 23 ديسمبر 2026)؛ وهذا لا يدل على ما إذا كانت Enphase تبيع في كوريا.`,
        ],
        callouts: [
          { type: 'note', text: `تختلف قواعد الربط بالشبكة والتسجيل والاعتماد باختلاف الدولة والولاية وشركة الكهرباء؛ ولا يُعد هذا الملف استشارة قانونية أو كهربائية. استشر شركة الكهرباء لديك أو كهربائيًا مؤهلًا.` },
        ],
      },
      position: {
        title: 'موقع Enphase في السوق',
        content: `وفق البيانات المقروءة، تبيع Enphase المجموعة عبر متجرها الخاص وعبر شركاء: يقتبس البيان الألماني من solago، وهي جهة ألمانية تجمع منتجات الطاقة الشمسية في حزم، ويقتبس البيان البلجيكي من الموزّع GROEP Alelek والمركِّب EnergyKing (نسخة Seeking Alpha). ويتناول الدليل الألماني [solaranlage-tipps.de](https://www.solaranlage-tipps.de/blog/enphase-iq8-mikrowechselrichter-test-2026) (قُرئ في 23 ديسمبر 2026) ميكرو إنفرتر IQ8 عمومًا لا مجموعة IQ Balcony؛ ويضعها من حيث السعر في الفئة المتميزة فوق العاكسات ذات السلاسل وفوق ميكرو إنفرتر Hoymiles وDeye وAPsystems (الدليل بتاريخ 20 يونيو 2026، وآخر تعديل للصفحة في 13 أكتوبر 2026)، ويكتب، بحسب رأيه، أن الميكرو إنفرتر الأرخص هو عادةً الخيار الأنسب لنظام شرفة بحت. ووفق هذا الدليل، فإنه يتقاضى عمولة على المشتريات عبر روابط المتاجر فيه. وتقول صفحة Enphase الألمانية إن المستخدم يستطيع متابعة إنتاجه من الطاقة لحظيًا في تطبيق Enphase، وتعرض صفحتها البلجيكية شارة ضمان 25 سنة للميكرو إنفرتر. لم تختبر PromptQuorum المجموعة ولا تقارن الأسعار.`,
      },
      scaleContext: {
        title: 'السياق الحجمي',
        content: `وفق [بيان نتائج الربع الثالث من 2026](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm) لدى Enphase (27 أكتوبر 2026، قُرئ في 23 ديسمبر 2026)، شحنت الشركة في الربع نحو 1.42 مليون IQ Microinverters (655.2 MW تيار مستمر) و129.9 MWh من IQ Batteries؛ وانخفضت الإيرادات في أوروبا بنحو 11% (لا تذكر جملة البيان فترة المقارنة)، وتعزو Enphase ذلك إلى الموسمية الصيفية وضعف بعض أسواق الطاقة الشمسية. ويذكر النص التعريفي في البيان شحن نحو 90.8 مليون ميكرو إنفرتر إجمالًا وأكثر من 5.3 مليون نظام في أكثر من 165 دولة. هذه أرقام على مستوى الشركة كلها: فالبيان لا يذكر منتجات الشرفات أو المنتجات القابلة للتوصيل المباشر، ولم تجد PromptQuorum من Enphase رقمًا للوحدات أو الإيرادات خاصًا بالشرفات.`,
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: `ما هي Enphase؟`, a: `وفق بيان نتائج الربع الثالث من 2026 (قُرئ في 23 ديسمبر 2026)، فإن Enphase Energy شركة عالمية لتقنيات الطاقة في فريمونت بولاية كاليفورنيا، مدرجة بالرمز NASDAQ: ENPH؛ ويذكر تقريرها السنوي لعام 2024 أنها تأسست في الأصل في مارس 2006. ويذكر البيان شحنات IQ Microinverters وIQ Batteries.` },
          { q: `من يملك Enphase؟`, a: `تُتداول Enphase Energy بالرمز ENPH في Nasdaq Global Market (غلاف التقرير السنوي لعام 2024، قُرئ في 23 ديسمبر 2026). لم تقرأ PromptQuorum قائمة المساهمين، لذلك لا تقدم تفصيلًا للملكية.` },
          { q: `هل Enphase شركة متخصصة في الطاقة الشمسية للشرفات؟`, a: `يصف بيان Enphase للربع الثالث من 2026 شحنات الميكرو إنفرتر والبطاريات على مستوى الشركة ولا يذكر منتجات الشرفات؛ ويظهر IQ Balcony System كصفحة منتج واحدة بين صفحات على مواقعها الخاصة بالدول. لم تجد PromptQuorum رقم مبيعات خاصًا بالشرفات.` },
          { q: `ما هو IQ Balcony System؟`, a: `وفق صفحات منتجات Enphase (قُرئت في 23 ديسمبر 2026)، هو مجموعة توصيل مباشر للشرفات تضم اثنين من ميكرو إنفرتر IQ8HC وبوابة IQ Balcony Gateway، ويمكن توسيعها إلى سبعة ألواح مع سبعة ميكرو إنفرتر IQ8HC؛ وتذكر Enphase أن 800 W هو الحد الأقصى الذي يُغذّى به مقبس المنزل.` },
          { q: `في أي دول توجد صفحة لمجموعة IQ Balcony؟`, a: `تضم مواقع Enphase صفحة لمجموعة التوصيل المباشر في ألمانيا وبلجيكا وهولندا والنمسا ولوكسمبورغ وفرنسا (قُرئت في 23 ديسمبر 2026)؛ أما الصفحات الرئيسية لسويسرا والمملكة المتحدة وإسبانيا وإيطاليا وبولندا واليابان فلم تُظهر أي صفحة. لم تقرأ PromptQuorum المخزون ولا الأسعار ولا الشحن، ولم تجد إعلانًا عن مجموعة توصيل مباشر من Enphase للولايات المتحدة.` },
          { q: `متى أطلقت Enphase مجموعة الشرفات؟`, a: `أعلنت بيانات صحفية من Enphase بتاريخ 7 مايو 2025 (ألمانيا) و12 مايو 2025 (بلجيكا) عن أول إطلاقين. ولم تجد PromptQuorum بيانًا مؤرخًا لهولندا أو النمسا أو لوكسمبورغ أو فرنسا.` },
          { q: `هل يشمل IQ Balcony System ألواحًا شمسية؟`, a: `يتوقف ذلك على الحزمة والدولة. تقول صفحة Enphase البلجيكية إن الألواح والحوامل ومواد التركيب ليست جزءًا من المجموعة، بينما تذكر صفحتاها الألمانية والفرنسية لوحين من Aiko قدرة كل منهما 460 W في الحزمة الكاملة، وتذكر صفحتها الهولندية اللوحين نفسيهما ضمن حزمة اسمها Elektronicapakket. راجع صفحة المنتج في بلدك (قُرئت في 23 ديسمبر 2026).` },
          { q: `هل تنشر Enphase أرقام شحن خاصة بالشرفات؟`, a: `لم تجد PromptQuorum أي رقم: فبيان نتائج الربع الثالث من 2026 يعرض شحنات الميكرو إنفرتر والبطاريات على مستوى الشركة ولا يذكر منتجات الشرفات أو المنتجات القابلة للتوصيل المباشر.` },
          { q: `هل يحتاج IQ Balcony System إلى اتصال بالإنترنت؟`, a: `وفق صفحتي المنتج الألمانية والفرنسية لدى Enphase (قُرئتا في 23 ديسمبر 2026)، يلزم اتصال بالإنترنت للإعداد والمراقبة؛ وتشمل نسخة Wi-Fi مع الشبكة الخلوية خطة بيانات مدمجة لمدة 5 سنوات.` },
        ],
      },
    },
  },
  ko: {
    theme: 'Balcony Solar Money Pages',
    heroImage: '/images/enphase-microinverter-balcony-solar-overview-hero-ko.webp',
    title: 'Enphase: 발코니 태양광 마이크로인버터 기업 프로필',
    seoTitle: 'Enphase 프로필: IQ Balcony 발코니 태양광 키트',
    metaDescription: 'Enphase의 발코니 태양광 프로필입니다. 나스닥 상장, 프리몬트 본사, IQ Balcony System을 2026년 12월 23일에 읽은 국가별 페이지와 보도자료로 정리했습니다.',
    publishDate: '2026-07-19',
    dateModified: '2026-12-23',
    audience: 'Enphase를 마이크로인버터 기업으로 조사하는 독자',
    intro: `2026년 12월 23일에 읽은 Enphase의 국가별 공식 페이지에 따르면, 플러그인 키트 IQ Balcony System의 제품 페이지는 독일, 벨기에, 네덜란드, 오스트리아, 룩셈부르크, 프랑스에 있습니다. 2025년 5월 7일(독일)과 2025년 5월 12일(벨기에) 자 Enphase 보도자료가 처음 두 나라의 출시를 발표했습니다. PromptQuorum은 이 키트를 테스트하지 않았습니다.`,
    leadAnswerBlock: `**2026년 12월 23일에 읽은 Enphase의 국가별 페이지에 따르면, 플러그인 키트 IQ Balcony System의 제품 페이지는 독일, 벨기에, 네덜란드, 오스트리아, 룩셈부르크, 프랑스에 있습니다. 2025년 5월 7일과 12일 자 보도자료가 독일과 벨기에 출시를 발표했습니다. PromptQuorum은 이 키트를 테스트하지 않았습니다.**`,
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        title: 'Enphase: 주요 사실',
        items: [
          `Enphase의 [2026년 3분기 실적 보도자료](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm)(2026년 10월 27일, 2026년 12월 23일에 읽음)에 따르면 Enphase Energy는 글로벌 에너지 기술 기업으로, 발신지는 캘리포니아주 프리몬트이며 NASDAQ: ENPH로 상장되어 있습니다. [2024 회계연도 연차보고서](https://www.sec.gov/Archives/edgar/data/1463101/000146310125000024/enph-20241231.htm)는 2006년 3월에 처음 설립되었다고 밝힙니다.`,
          `같은 보도자료는 2026년 3분기에 IQ Microinverters 약 142만 개와 IQ Batteries 129.9 MWh를 출하했다고 보고하며, 발코니용이나 플러그인 제품은 언급하지 않습니다. 따라서 PromptQuorum은 발코니 전용 출하량을 제시할 수 없습니다.`,
          `Enphase의 국가별 사이트 가운데 독일, 벨기에(네덜란드어·프랑스어), 네덜란드, 오스트리아, 룩셈부르크(프랑스어), 프랑스에는 플러그인 키트 페이지가 있습니다. 스위스, 영국, 스페인, 이탈리아, 폴란드, 일본의 첫 페이지에서는 읽을 당시 해당 페이지를 찾지 못했습니다. 재고, 가격, 배송은 읽지 않았습니다.`,
          `Enphase의 [독일어 제품 페이지](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk)는 전자부품 패키지마다 IQ8HC 마이크로인버터 2대와 IQ Balcony Gateway 1대, 모듈 7장과 마이크로인버터 7대까지의 확장, 가정용 콘센트로 보낼 수 있는 최대 출력 800 W(VDE 0126-95)를 기재합니다. 독일 스토어에는 460 W 모듈 2장이 포함된 완제품 패키지도 올라와 있습니다.`,
          `PromptQuorum이 날짜가 적힌 보도자료를 찾은 것은 독일(2025년 5월 7일)과 벨기에(2025년 5월 12일) 출시뿐입니다. [investor.enphase.com](https://investor.enphase.com)이 PromptQuorum의 요청을 거부해(HTTP 403) 이 날짜는 재게시된 사본에서 읽었습니다.`,
          `PromptQuorum은 미국이나 한국용 Enphase 플러그인 키트 발표를 찾지 못했습니다. Enphase의 일본 사이트에는 IQ8 마이크로인버터가 올라와 있고 플러그인 키트는 없습니다.`,
        ],
      },
      snapshot: {
        title: 'Enphase: 기업 스냅샷',
        content: `Enphase의 [2024 회계연도 연차보고서](https://www.sec.gov/Archives/edgar/data/1463101/000146310125000024/enph-20241231.htm)(2025년 제출, 2026년 12월 23일에 읽음)에 따르면 Enphase Energy, Inc.는 델라웨어주에 설립되었고, 주된 사무소는 캘리포니아주 프리몬트 Bayside Parkway 47281에 있으며, Nasdaq Global Market에서 ENPH로 거래되고, "originally founded in March 2006"(2006년 3월 처음 설립)이라고 되어 있습니다. [2026년 3분기 보도자료](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm)(2026년 10월 27일)는 누적 약 9,080만 개의 마이크로인버터를 출하했고 165개국 넘게 530만 개 넘는 Enphase 기반 시스템이 설치되어 있다고 밝히지만, 이 누적 수치의 기준일은 제시하지 않습니다. PromptQuorum은 주주 명부를 읽지 않았으며 누가 주식을 보유하는지에 대해 어떤 주장도 하지 않습니다.`,
        snippetBlocks: [
          { type: 'one-sentence', text: `2026년 12월 23일에 읽은 Enphase의 공시 자료에 따르면 Enphase Energy는 캘리포니아주 프리몬트의 기업으로, 2006년 3월에 처음 설립되어 나스닥에 ENPH로 상장되어 있으며, 국가별 페이지에 플러그인 키트 IQ Balcony System이 올라와 있습니다.` },
          { type: 'plain-terms', text: `Enphase는 마이크로인버터와 가정용 배터리를 출하하는 미국 기업이며, 자사 페이지에는 유럽 여섯 시장의 발코니용 플러그인 키트가 나옵니다. PromptQuorum은 이 키트를 테스트하지 않았습니다.` },
        ],
      },
      timeline: {
        title: '발코니 시장 진입 타임라인',
        content: `아래 날짜는 Enphase의 연차보고서와 보도자료에서 가져온 것이며, 2026년 12월 23일에 명시된 사본에서 읽었습니다. [investor.enphase.com](https://investor.enphase.com)은 PromptQuorum의 요청에 HTTP 403을 돌려주어 그곳에서는 보도자료 날짜를 읽을 수 없었습니다. 네덜란드, 오스트리아, 룩셈부르크, 프랑스는 Enphase 사이트에서 제품 페이지를 찾았지만 출시일이 적힌 보도자료는 찾지 못했습니다.`,
        items: [
          `2006년 3월: Enphase 최초 설립(2024 회계연도 연차보고서).`,
          `2025년 5월 7일: Enphase가 독일에서 IQ Balcony System을 발표(프리몬트 발신 보도자료, [Finviz 사본](https://finviz.com/news/49488/enphase-energy-launches-iq-balcony-solar-system-in-germany)에서 읽음).`,
          `2025년 5월 12일: Enphase가 벨기에에서 이 시스템을 발표. 보도자료에 따르면 벨기에는 2025년 4월에 발코니 태양광 시스템을 처음으로 합법화했습니다([Seeking Alpha 사본](https://seekingalpha.com/pr/20099652-enphase-energy-expands-in-europe-with-the-iq-balcony-solar-system-in-belgium)에서 읽음).`,
          `2026년 10월 27일: Enphase가 2026년 3분기 실적을 발표. 보도자료는 발코니용이나 플러그인 제품을 언급하지 않습니다.`,
        ],
      },
      lineup: {
        title: 'IQ Balcony 시스템',
        content: [
          `Enphase의 독일 보도자료(2025년 5월 7일 자, 2025년 5월 8일 자 [SolarQuarter 사본](https://solarquarter.com/2025/05/08/enphase-energy-launches-plug-and-play-iq-balcony-solar-system-in-germany/)에서 읽음)는 IQ8HC 마이크로인버터 2대(IP67), IQ Balcony Gateway 1대(IP65), IQ 케이블, AC 전원 케이블로 이루어진 기본 키트를 설명했습니다. 패널과 설치 부품은 별도 판매이고, 마이크로인버터와 패널 최대 7개까지 확장할 수 있으며, 모니터링용 5년 데이터 요금제가 포함된다고 했습니다.`,
          `Enphase의 [독일어 IQ Balkonkraftwerk 페이지](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk)(2026년 12월 23일에 읽음)에는 이중 유리 460 W "Full Black Aiko" 모듈 2장과 전자부품이 들어 있는 완제품 패키지가 올라 있고, [독일 스토어](https://enphase.com/de-de/store/iq-balkonkraftwerk)에는 완제품 패키지와 전자부품 패키지가 각각 Wi-Fi 버전과 Wi-Fi+셀룰러 버전으로, 그리고 확장 패키지 2종이 올라 있습니다. 페이지에 따르면 전압과 전류가 IQ8HC 데이터시트와 맞는 경우 560 W 이하 모듈과 호환되며(호환성 계산기 안내가 있음), 콘센트로 보낼 수 있는 최대 출력은 800 W(VDE 0126-95)이며, 설정과 모니터링에는 인터넷 연결이 필요하고, 셀룰러 버전에는 5년 데이터 요금제가 포함됩니다. 게이트웨이 추가 콘센트의 수치는 Enphase 국가별 페이지마다 다르므로(독일, 벨기에, 프랑스 페이지는 2,760 W, 오스트리아 페이지는 2,000 W이고 오프그리드 시 2,760 W) PromptQuorum은 수치를 제시하지 않습니다.`,
          `Enphase의 [벨기에 페이지](https://enphase.com/nl-be/homeowners/iq-balcony-solar-system)(2026년 12월 23일에 읽음)는 IQ8HC의 최대 DC 입력 560 W, 최대 AC 출력 384 W, 최고 효율 97.4%를 기재하고, IQ Balcony 5년과 IQ Microinverter 25년 보증 배지를 표시합니다. PromptQuorum은 읽은 페이지에서 가격이나 로컬 API 문서를 찾지 못했고, 이 수치들을 하나도 테스트하지 않았습니다.`,
        ],
      },
      markets: {
        title: '키트 페이지가 있는 시장',
        content: [
          `2026년 12월 23일에 PromptQuorum은 Enphase의 국가별 사이트를 읽었습니다. 플러그인 키트 페이지가 있는 곳은 [독일](https://enphase.com/de-de/homeowners/iq-balkonkraftwerk)(IQ Balkonkraftwerk), [벨기에](https://enphase.com/nl-be/homeowners/iq-balcony-solar-system)(IQ Balcony Solar System, 네덜란드어·프랑스어), [네덜란드](https://enphase.com/nl-nl/homeowners/iq-zonstekker-elektronicapakket)(IQ Zonstekker), [오스트리아](https://enphase.com/de-at/homeowners/iq-balcony-solar-system)(IQ Balcony Solar System, 독일어), [룩셈부르크](https://enphase.com/fr-lu/homeowners/iq-balcony-solar-system)(프랑스어), [프랑스](https://enphase.com/fr-fr/homeowners/iq-kit-solaire-plug-and-play)(IQ Kit solaire plug-and-play)입니다. 스위스(독일어), 영국, 스페인, 이탈리아, 폴란드, 일본의 첫 페이지에는 플러그인 키트가 보이지 않았습니다. PromptQuorum은 Enphase의 모든 국가별 사이트를 읽지는 않았으며, 각 키트의 재고나 배송 여부는 페이지만으로는 알 수 없었습니다.`,
          `Enphase의 2026년 3분기 실적 보도자료는 발코니용이나 플러그인 제품을 언급하지 않으며, PromptQuorum은 미국용 Enphase 플러그인 키트 발표를 찾지 못했습니다. 미국의 플러그인 태양광 표준인 UL 3700은 2025년 12월에 공표되었습니다([Electrek](https://electrek.co/2026/07/20/us-first-ul-3700-balcony-solar-microinverter-hoymiles/), 2026년 7월 20일 자). Enphase의 UL 3700 관련 발표는 찾지 못했습니다. PromptQuorum은 [enphase.com/ko-kr](https://enphase.com/ko-kr)에서 한국어 Enphase 사이트를 찾지 못했습니다(2026년 12월 23일 HTTP 404). 이는 Enphase가 한국에서 판매하는지 여부에 대해서는 아무것도 말해 주지 않습니다. 일본의 경우 Enphase 일본어 사이트([enphase.com/ja-jp](https://enphase.com/ja-jp))에는 IQ8 시리즈 마이크로인버터가 올라 있고 플러그인 키트는 없습니다. Enphase는 2025년 4월 28일에 ITOCHU를 통한 일본 IQ8 출하를 보도자료([pv magazine 사본](https://www.pv-magazine.com/press-releases/enphase-energy-enters-the-solar-market-in-japan-with-iq8-microinverters)에서 읽음)로 발표했는데, 이 자료는 도쿄의 옥상 태양광 의무화에 관한 것으로 발코니용이나 플러그인 키트는 언급하지 않습니다.`,
        ],
        callouts: [
          { type: 'note', text: `계통 연계, 등록 및 인증 규정은 국가, 주, 전력회사마다 다르며, 이 프로필은 법률 또는 전기 관련 자문이 아닙니다. 전력회사나 자격을 갖춘 전기 기사에게 문의하시기 바랍니다.` },
        ],
      },
      position: {
        title: 'Enphase의 시장 위치',
        content: `읽은 보도자료에 따르면 Enphase는 이 키트를 자사 스토어와 파트너를 통해 판매합니다. 독일 보도자료는 독일의 태양광 제품 번들 업체 solago를, 벨기에 보도자료는 유통업체 GROEP Alelek와 설치업체 EnergyKing을 인용합니다(Seeking Alpha 사본). 독일어 가이드 [solaranlage-tipps.de](https://www.solaranlage-tipps.de/blog/enphase-iq8-mikrowechselrichter-test-2026)(2026년 12월 23일에 읽음)는 IQ Balcony 키트가 아니라 IQ8 마이크로인버터 전반을 다룹니다. IQ8을 가격 면에서 스트링 인버터와 Hoymiles, Deye, APsystems의 마이크로인버터보다 높은 프리미엄 구간에 두며(가이드 날짜는 2026년 6월 20일, 페이지 최종 수정은 2026년 10월 13일), 가이드의 견해로는 순수한 발코니 시스템에는 더 저렴한 마이크로인버터가 대체로 합리적인 선택이라고 씁니다. 이 가이드에 따르면 가이드는 쇼핑 링크를 통한 구매에서 수수료를 받습니다. Enphase의 독일어 페이지는 Enphase 앱에서 발전량을 실시간으로 볼 수 있다고 하고, 벨기에 페이지는 마이크로인버터 25년 보증 배지를 표시합니다. PromptQuorum은 이 키트를 테스트하지 않았으며 가격 비교도 하지 않습니다.`,
      },
      scaleContext: {
        title: '규모 맥락',
        content: `Enphase의 [2026년 3분기 실적 보도자료](https://www.sec.gov/Archives/edgar/data/0001463101/000146310126000101/a2026q3exx991pressrelease.htm)(2026년 10월 27일, 2026년 12월 23일에 읽음)에 따르면 회사는 해당 분기에 IQ Microinverters 약 142만 개(655.2 MW DC)와 IQ Batteries 129.9 MWh를 출하했습니다. 유럽 매출은 약 11% 감소했으며(해당 문장에는 비교 기간이 적혀 있지 않음), Enphase는 이를 여름철 계절성과 일부 태양광 시장의 부진 탓으로 설명합니다. 보도자료 말미의 회사 소개에는 누적 약 9,080만 개의 마이크로인버터를 출하했고 165개국 넘게 530만 개 넘는 시스템이 설치되어 있다고 적혀 있습니다. 이는 전사 수치입니다. 보도자료는 발코니용이나 플러그인 제품을 언급하지 않으며, PromptQuorum은 Enphase의 발코니 전용 판매량이나 매출 수치를 찾지 못했습니다.`,
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: `Enphase는 어떤 회사입니까?`, a: `2026년 3분기 실적 보도자료(2026년 12월 23일에 읽음)에 따르면 Enphase Energy는 캘리포니아주 프리몬트의 글로벌 에너지 기술 기업으로 NASDAQ: ENPH로 상장되어 있으며, 2024 회계연도 연차보고서는 2006년 3월에 처음 설립되었다고 밝힙니다. 보도자료는 IQ Microinverters와 IQ Batteries의 출하를 보고합니다.` },
          { q: `Enphase의 소유주는 누구입니까?`, a: `Enphase Energy는 Nasdaq Global Market에서 ENPH로 거래됩니다(2024 회계연도 연차보고서 표지, 2026년 12월 23일에 읽음). PromptQuorum은 주주 명부를 읽지 않았으므로 소유 구조의 내역은 제시하지 않습니다.` },
          { q: `Enphase는 발코니 태양광 전문 기업입니까?`, a: `Enphase의 2026년 3분기 보도자료는 전사 차원의 마이크로인버터와 배터리 출하를 설명하며 발코니 제품은 언급하지 않습니다. IQ Balcony System은 국가별 사이트에서 여러 제품 페이지 가운데 하나로 나타납니다. PromptQuorum은 발코니 전용 판매 수치를 찾지 못했습니다.` },
          { q: `IQ Balcony System은 무엇입니까?`, a: `Enphase 제품 페이지(2026년 12월 23일에 읽음)에 따르면 IQ8HC 마이크로인버터 2대와 IQ Balcony Gateway 1대로 구성된 발코니용 플러그인 키트이며, 모듈 7장과 IQ8HC 마이크로인버터 7대까지 확장할 수 있습니다. 가정용 콘센트로 보낼 수 있는 최대 출력으로 Enphase는 800 W를 제시합니다.` },
          { q: `IQ Balcony 키트 페이지가 있는 나라는 어디입니까?`, a: `Enphase 사이트에는 독일, 벨기에, 네덜란드, 오스트리아, 룩셈부르크, 프랑스에 플러그인 키트 페이지가 있습니다(2026년 12월 23일에 읽음). 스위스, 영국, 스페인, 이탈리아, 폴란드, 일본의 첫 페이지에는 보이지 않았습니다. PromptQuorum은 재고, 가격, 배송을 읽지 않았고, 미국용 Enphase 플러그인 키트 발표도 찾지 못했습니다.` },
          { q: `Enphase는 발코니 키트를 언제 출시했습니까?`, a: `2025년 5월 7일(독일)과 2025년 5월 12일(벨기에) 자 Enphase 보도자료가 처음 출시를 발표했습니다. 네덜란드, 오스트리아, 룩셈부르크, 프랑스에 대해서는 날짜가 적힌 보도자료를 찾지 못했습니다.` },
          { q: `IQ Balcony System에는 태양광 패널이 포함됩니까?`, a: `패키지와 국가에 따라 다릅니다. Enphase의 벨기에 페이지는 패널, 거치대, 설치 부품이 키트에 포함되지 않는다고 하지만, 독일어와 프랑스어 페이지는 완제품 패키지에 460 W Aiko 모듈 2장을 기재하고, 네덜란드어 페이지는 같은 모듈을 Elektronicapakket라는 이름의 패키지에 올려 두었습니다. 사용하시는 국가의 제품 페이지를 직접 살펴보시기 바랍니다(2026년 12월 23일에 읽음).` },
          { q: `Enphase는 발코니 전용 출하 수치를 공개합니까?`, a: `PromptQuorum은 찾지 못했습니다. 2026년 3분기 실적 보도자료는 전사 마이크로인버터와 배터리 출하를 제시하며 발코니용이나 플러그인 제품은 언급하지 않습니다.` },
          { q: `IQ Balcony System에는 인터넷 연결이 필요합니까?`, a: `Enphase의 독일어와 프랑스어 제품 페이지(2026년 12월 23일에 읽음)에 따르면 설정과 모니터링에 인터넷 연결이 필요합니다. Wi-Fi+셀룰러 버전에는 5년 데이터 요금제가 내장되어 있습니다.` },
        ],
      },
    },
  },
};
