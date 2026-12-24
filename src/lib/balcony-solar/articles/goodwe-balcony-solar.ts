// Slug: goodwe-balcony-solar
// Refreshed 2026-12-23. Company profile only: no product tests, no affiliate fields. Sibling pages to align later: profile-meta.ts (PVBM wording), priwatt-balcony-solar (insolvency status), hoymiles/deye/apsystems/enphase/growatt profiles (layer framing).
import type { Language } from "@/lib/blog/blogContent";
import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    theme: 'Balcony Solar Money Pages',
    heroImage: '/images/goodwe-balcony-solar-overview-hero-en.webp',
    title: 'GoodWe Profile: Origin, Ownership and Balcony Storage',
    seoTitle: 'GoodWe Profile: Origin, Owner and Balcony Solar Products',
    metaDescription: 'Where GoodWe comes from, who controls it and what it sells for balconies: Suzhou base, Shanghai listing, ESA Athena storage and Suncake kit.',
    publishDate: '2026-07-19',
    dateModified: '2026-12-23',
    audience: 'Readers researching GoodWe as a company and manufacturer, not comparing products to buy',
    intro: 'According to GoodWe\'s own pages and its 2025 annual report (read on 23 December 2026), GoodWe is a China-based company, founded in 2010, that makes inverters and batteries, including balcony products. This profile sets out where it comes from, who controls it, how its ESA Athena models are specified and what rankings and certificates say. PromptQuorum did not test any GoodWe product.',
    leadAnswerBlock: '**According to GoodWe\'s pages and its 2025 annual report (read on 23 December 2026), GoodWe was founded in 2010, is based in Suzhou, China, has been listed in Shanghai since 2020 and sells balcony storage and the Suncake kit. PromptQuorum did not test them.**',
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        title: 'GoodWe: Key Facts',
        items: [
          'According to GoodWe\'s history page and the Shanghai Stock Exchange listing notice (read on 23 December 2026), GoodWe was founded in 2010 (November 2010 according to its 2025 annual report), has its registered address in the Suzhou New District, China, and has been listed on the Shanghai STAR Market since 4 September 2020 (stock code 688390).',
          'According to its 2025 annual report, published on 29 April 2026, the chairman and general manager Huang Min directly holds 30.77% of GoodWe and controls 33.00% together with an employee holding vehicle; the report calls him the controlling shareholder and actual controller.',
          'According to GoodWe\'s history page, it opened a manufacturing base in Guangde in 2017, a European headquarters in Germany in 2018 and a first overseas factory in Vietnam in 2024. PromptQuorum did not find which site builds a given balcony product.',
          'GoodWe lists the ESA-Athena Series (0.8 kW inverter, 1.92 kWh, expandable to 9.6 kWh) and the newer ESA Athena S3 (0.8 kW or 3 kW, 3–15 kWh) as balcony storage; sources name the two differently, so check the datasheet of the exact model.',
          'According to pv magazine (5 January 2026), Wood Mackenzie ranked GoodWe sixth in its H1 2025 inverter ranking; Saur Energy (11 June 2026) places it in the top five of the 2026 ranking. GoodWe also reports Tier 1 listings from S&P Global (2026) and BloombergNEF (Q3 2026). These rate its inverter business, not balcony products.',
          'GoodWe\'s ESA-Athena page cites TÜV Rheinland and does not mention VDE-AR-N 4105; a PVBM FAQ cites CE and VDE 4110. PromptQuorum did not read any certificate, so ask the seller which grid-connection certificate applies in your country.',
        ],
      },
      snapshot: {
        title: 'GoodWe: Origin and Ownership at a Glance',
        content: 'According to the Shanghai Stock Exchange listing notice of 3 September 2020 (read on 23 December 2026), shares of what was then Jiangsu GoodWe Power Supply Technology started trading on the STAR Market on 4 September 2020 under stock code 688390. The 2025 annual report names the company GoodWe Technologies Co., Ltd. and gives Zijin Road 90 in the Suzhou New District as its registered address. It says Huang Min, chairman and general manager since November 2010, directly holds 30.77% and controls 33.00% including an employee holding vehicle, and it lists subsidiaries for production and sales in Guangde (China) and in Vietnam as well as a subsidiary in Germany. GoodWe\'s site lists a "PV Building Material" product line, and the separate PVBM site calls itself "GoodWe PVBM Solutions"; PromptQuorum did not check company registers for the legal relationship between the two.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'According to GoodWe\'s annual report and exchange notice (read on 23 December 2026), GoodWe is a Suzhou-based inverter and battery maker, founded in 2010 and listed in Shanghai since 2020, whose chairman is the controlling shareholder.',
          },
          {
            type: 'plain-terms',
            text: 'GoodWe comes from China, is publicly listed and names one controlling shareholder in its own report; PromptQuorum read the documents and did not test the products.',
          },
        ],
      },
      timeline: {
        title: 'GoodWe Timeline',
        content: 'The dates below come from GoodWe\'s history page, the Shanghai Stock Exchange notice, GoodWe press releases, trade press and the PVBM site, all read on 23 December 2026.',
        items: [
          'November 2010: GoodWe founded; the 2025 annual report says Huang Min started the company in November 2010 and has been chairman and general manager since (the GoodWe history page gives 2010; 2025 annual report).',
          '2017: manufacturing base in Guangde (GoodWe history page).',
          '2018: GoodWe Europe headquarters in Germany (GoodWe history page).',
          '4 September 2020: shares start trading on the Shanghai STAR Market; GoodWe Japan is also set up in 2020 (exchange notice; GoodWe history page).',
          '2024: first overseas factory in Vietnam and new global headquarters (GoodWe history page).',
          '10 June 2026: TaiyangNews reports GoodWe presenting its ESA Athena balcony storage at SNEC 2026.',
          '26 June 2026: PVBM announces the ESA Athena S3 for Intersolar Europe 2026 (PVBM news).',
          '18 August 2026 and 1 September 2026: GoodWe announces its S&P Global and BloombergNEF Tier 1 listings (GoodWe press releases).',
        ],
      },
      lineup: {
        title: 'ESA Athena Models and Specifications',
        content: 'GoodWe\'s pages describe two ESA Athena generations. The ESA-Athena Series (model code GW0.8/1.9-ESA-PS-G10) is listed as a 0.8 kW single-phase balcony all-in-one with a 1.92 kWh battery, expandable to 9.6 kWh, four MPPT inputs for up to 2,400 W of PV, 1,500 W off-grid output, 26 kg, IP65 and a 10-year warranty. The ESA Athena S3 is listed as "0.8kW/3kW", 3–15 kWh, with four MPPT inputs, a fanless design below 20 dB and dual-mode plug-and-play installation; a PVBM FAQ says its backup port reaches 3,000 W against 1,500 W for the original Athena. TaiyangNews (10 June 2026) uses the name "ESA Athena S3" for figures that match the 1.92 kWh series on GoodWe\'s page, and PVBM and priwatt call that unit "S2", so PromptQuorum treats the naming as unsettled: check the datasheet and model code before buying. PromptQuorum did not test either model.',
      },
      position: {
        title: 'Where GoodWe Sits in the Balcony Market',
        content: 'According to its own pages, GoodWe builds inverters for homes, businesses and utility projects and lists balcony products (ESA Athena storage, the Suncake kit, listed at 200 W with PV panels and microinverters) among them. In PromptQuorum\'s classification, the balcony solar supply chain has three layers: panel makers, inverter and battery makers, and kit sellers that package both into a consumer product. Based on GoodWe\'s own pages, PromptQuorum places it in the middle layer, as it does Hoymiles, Deye, APsystems, Enphase and Growatt in their own profiles; shop brands such as Anker SOLIX, EcoFlow and Zendure sell complete kits under their own names. The PVBM reseller-network pages name SolarV, Priwatt and Enerunity GmbH (English page) and also WEECOO GmbH (German page) as distribution partners, and priwatt describes the ESA Athena in a blog post. Verbraucherzentrale Niedersachsen and pv magazine Deutschland (24 November 2026) report insolvency proceedings against Priwatt GmbH (opened at the end of October 2026, according to pv magazine Deutschland) and a stock sale by the administrator, so a reseller listing alone does not show that an order or warranty claim can be handled. GoodWe\'s contact pages list offices in Japan (Chuo-ku, Tokyo) and South Korea (Seocho-gu, Seoul).',
      },
      ranking: {
        title: 'Rankings and Tier 1 Listings',
        content: 'pv magazine reported on 5 January 2026 that Wood Mackenzie ranked GoodWe sixth in its H1 2025 inverter ranking, behind Huawei, Sungrow, SMA, Fronius and Ginlong/Solis. Wood Mackenzie says the ranking covers 23 manufacturers and rates them on eight criteria. Saur Energy (11 June 2026) names GoodWe and Enphase among the top five of the 2026 ranking. GoodWe also states that S&P Global Energy named it a Tier 1 PV inverter supplier for the 2026 reporting year (second year in a row, 18 August 2026) and that BloombergNEF included it in its Tier 1 inverter list for Q3 2026 (1 September 2026). PromptQuorum reads these as company-level ratings of GoodWe\'s inverter business, not as tests of balcony products or of product quality.',
      },
      certification: {
        title: 'Certification Note',
        content: 'GoodWe\'s ESA-Athena page states that the system is certified by TÜV Rheinland and meets European safety standards; it does not mention VDE-AR-N 4105 (read on 23 December 2026). A PVBM FAQ states that Suncake and the micro storage unit meet the main EU safety and grid-connection standards and names CE and VDE 4110. VDE FNN describes VDE-AR-N 4105:2026-03 as the national standard for connecting generation plants to the low-voltage grid and VDE-AR-N 4110 as the technical connection rule for medium-voltage grids. PromptQuorum did not read any certificate for these products. Before buying, ask the seller which grid-connection certificate applies in your country.',
        callouts: [
          {
            type: 'note',
            text: 'Grid-connection, registration and certification rules differ by country, state and utility; this profile is not legal or electrical advice. Check with your utility or a qualified electrician.',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is GoodWe?',
            a: 'According to GoodWe\'s pages and annual report (read on 23 December 2026), GoodWe is an inverter and battery-storage maker founded in 2010 in China and listed on the Shanghai STAR Market since 4 September 2020. Its balcony products include the ESA Athena storage and the Suncake kit. PromptQuorum did not test them.',
          },
          {
            q: 'Where is GoodWe from and where is it made?',
            a: 'According to GoodWe\'s history page and annual report (read on 23 December 2026), GoodWe comes from China: founded in 2010, registered address in the Suzhou New District, listed in Shanghai since 2020. Its history page lists a plant in Guangde (2017) and a first overseas factory in Vietnam (2024). PromptQuorum did not find which site builds a given balcony product.',
          },
          {
            q: 'Who owns GoodWe?',
            a: 'According to its 2025 annual report (published 29 April 2026), GoodWe is a listed company whose chairman and general manager Huang Min directly holds 30.77% and controls 33.00% with an employee holding vehicle; the report calls him the controlling shareholder. Shareholdings change, so check the latest exchange filing.',
          },
          {
            q: 'What is PVBM and how is it related to GoodWe?',
            a: 'According to the PVBM site, PVBM stands for Photovoltaic Building Materials, and it calls itself "GoodWe PVBM Solutions"; GoodWe lists a "PV Building Material" line and the Suncake kit on its own site (read on 23 December 2026). PromptQuorum did not check company registers for the legal relationship.',
          },
          {
            q: 'What is the difference between the ESA-Athena Series and the ESA Athena S3?',
            a: 'GoodWe lists the ESA-Athena Series as a 0.8 kW unit with 1.92 kWh, expandable to 9.6 kWh, and the ESA Athena S3 as a 0.8 kW or 3 kW unit with 3–15 kWh. TaiyangNews uses the S3 name for the 1.92 kWh figures, so names differ between sources; check the model code on the datasheet.',
          },
          {
            q: 'Is GoodWe a balcony kit brand like Anker SOLIX?',
            a: 'No, not mainly. According to its own pages (read on 23 December 2026), GoodWe is mainly an inverter and battery maker that also sells the Suncake plug-and-play kit and ESA Athena storage. Anker SOLIX, EcoFlow and Zendure sell complete kits under their own brand. PromptQuorum did not compare ranges or prices on this page.',
          },
          {
            q: 'Does the shop priwatt sell GoodWe products?',
            a: 'priwatt describes the GoodWe ESA Athena in a blog post, and the PVBM site names Priwatt as a distribution partner (read on 23 December 2026). Verbraucherzentrale Niedersachsen and pv magazine Deutschland report insolvency proceedings against Priwatt GmbH (opened at the end of October 2026, according to pv magazine Deutschland), so check who handles orders and warranty before relying on that listing.',
          },
          {
            q: 'How is GoodWe ranked?',
            a: 'pv magazine (5 January 2026) reports Wood Mackenzie placed GoodWe sixth in H1 2025; Saur Energy (11 June 2026) reports a top-five place in 2026. GoodWe reports S&P Global (2026) and BloombergNEF (Q3 2026) Tier 1 listings. These rate its inverter business as a whole, not its balcony products.',
          },
          {
            q: 'Does the ESA Athena have VDE certification?',
            a: 'GoodWe\'s ESA-Athena page (read on 23 December 2026) cites TÜV Rheinland and does not mention VDE-AR-N 4105; a PVBM FAQ cites CE and VDE 4110. PromptQuorum did not read a certificate. Ask the seller for the grid-connection certificate that applies in your country.',
          },
          {
            q: 'When was GoodWe founded and when did it go public?',
            a: 'According to GoodWe\'s history page, the company was founded in 2010, and its 2025 annual report dates the start to November 2010; the Shanghai Stock Exchange notice says its shares started trading on the STAR Market on 4 September 2020.',
          },
          {
            q: 'Does GoodWe have offices outside China?',
            a: 'According to GoodWe\'s history and contact pages (read on 23 December 2026), it set up GoodWe Europe in Germany in 2018 and GoodWe Japan in 2020 and lists offices in Tokyo (Chuo-ku) and Seoul (Seocho-gu). PromptQuorum did not visit them.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        links: [
          {
            url: 'https://en.goodwe.com/company-profile',
            title: 'GoodWe: Company profile',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/company-history',
            title: 'GoodWe: History',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/contact-us',
            title: 'GoodWe: Contact and regional offices',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/esa-athena',
            title: 'GoodWe: ESA-Athena Series',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/esa-athena-s3',
            title: 'GoodWe: ESA Athena S3',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/suncake',
            title: 'GoodWe: Suncake',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.pvbm.com/',
            title: 'GoodWe PVBM Solutions',
            description: 'en.pvbm.com',
          },
          {
            url: 'https://static.cninfo.com.cn/finalpage/2026-04-29/1225238488.PDF',
            title: 'GoodWe: 2025 annual report (PDF, Chinese)',
            description: 'static.cninfo.com.cn',
          },
          {
            url: 'https://static.cninfo.com.cn/finalpage/2020-09-03/1208379338.PDF',
            title: 'Shanghai Stock Exchange: GoodWe listing notice, 3 September 2020 (PDF, Chinese)',
            description: 'static.cninfo.com.cn',
          },
          {
            url: 'https://en.goodwe.com/goodwe-secures-sp-tier-1-cleantech-status-for-second-consecutive-year-validating-financial-resilience-and-global-scale',
            title: 'GoodWe: S&P Global Tier 1 release, 18 August 2026',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/goodwe-included-in-bloombergnef-tier-1-power-inverter-list-for-sixth-consecutive-quarter',
            title: 'GoodWe: BloombergNEF Tier 1 release, 1 September 2026',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://www.pv-magazine.com/2026/01/05/huawei-sungrow-lead-wood-mackenzies-solar-inverter-market-ranking/',
            title: 'pv magazine: Wood Mackenzie inverter ranking, 5 January 2026',
            description: 'pv-magazine.com',
          },
          {
            url: 'https://www.woodmac.com/press-releases/solar-inverter-ranking-h1-2025/',
            title: 'Wood Mackenzie: H1 2025 inverter ranking release',
            description: 'woodmac.com',
          },
          {
            url: 'https://www.saurenergy.com/solar-energy-news/sungrow-goodwe-hoymiles-and-solis-among-wood-mackenzies-top-10-inverter-brands-12026798',
            title: 'Saur Energy: Wood Mackenzie 2026 ranking, 11 June 2026',
            description: 'saurenergy.com',
          },
          {
            url: 'https://taiyangnews.info/storage/goodwe-snec-2026-esa-balcony-pv-residential-ci',
            title: 'TaiyangNews: GoodWe at SNEC 2026, 10 June 2026',
            description: 'taiyangnews.info',
          },
          {
            url: 'https://www.vde.com/de/fnn/themen/tar/tar-niederspannung/erzeugungsanlagen-am-niederspannungsnetz-vde-ar-n-4105-2026',
            title: 'VDE FNN: VDE-AR-N 4105:2026-03',
            description: 'vde.com',
          },
          {
            url: 'https://www.vde.com/de/fnn/themen/tar/tar-mittelspannung-vde-ar-n-4110',
            title: 'VDE FNN: VDE-AR-N 4110',
            description: 'vde.com',
          },
          {
            url: 'https://en.pvbm.com/resources/reseller-network',
            title: 'PVBM: Reseller network (English page)',
            description: 'en.pvbm.com',
          },
          {
            url: 'https://de.pvbm.com/resources/reseller-network',
            title: 'PVBM: Reseller network (German page)',
            description: 'de.pvbm.com',
          },
          {
            url: 'https://www.verbraucherzentrale-niedersachsen.de/wissen/vertraege-reklamation/kundenrechte/photovoltaikanlagen-anbieter-priwatt-gmbh-muss-vorlaeufige-insolvenz-anmelden-120356',
            title: 'Verbraucherzentrale Niedersachsen: Priwatt GmbH insolvency',
            description: 'verbraucherzentrale-niedersachsen.de',
          },
          {
            url: 'https://www.pv-magazine.de/2026/11/24/insolvenzverwalter-verkauft-lagerbestand-von-priwatt/',
            title: 'pv magazine Deutschland: Priwatt stock sale, 24 November 2026',
            description: 'pv-magazine.de',
          },
          {
            url: 'https://priwatt.de/blog/goodwe-speicher-esa-athena-mit-hybrid-wechselrichter/',
            title: 'priwatt: blog on GoodWe ESA Athena',
            description: 'priwatt.de',
          },
        ],
      },
    },
  },
  de: {
    theme: 'Balcony Solar Money Pages',
    heroImage: '/images/goodwe-balcony-solar-overview-hero-de.webp',
    title: 'GoodWe: Herkunft, Eigentümer und Balkonspeicher im Profil',
    seoTitle: 'GoodWe Herkunft: Hersteller, Eigentümer und Balkonprodukte',
    metaDescription: 'Woher kommt GoodWe, wem gehört es und was bietet es für Balkonkraftwerke? Sitz Suzhou, Börse Shanghai, Eigentümer laut Jahresbericht, ESA Athena, Suncake.',
    publishDate: '2026-07-19',
    dateModified: '2026-12-23',
    audience: 'Leser, die GoodWe als Unternehmen und Hersteller recherchieren und keine Kaufvergleiche suchen',
    intro: 'Laut den eigenen Seiten von GoodWe und dem Jahresbericht 2025 (gelesen am 23. Dezember 2026) ist GoodWe ein 2010 gegründetes Unternehmen aus China, das Wechselrichter und Batterien herstellt, auch für Balkonkraftwerke. Dieses Profil zeigt, woher GoodWe kommt, wer das Unternehmen kontrolliert, wie die ESA-Athena-Modelle angegeben sind und was Rankings und Zertifikate aussagen. PromptQuorum hat kein GoodWe-Produkt getestet.',
    leadAnswerBlock: '**Laut den Seiten von GoodWe und dem Jahresbericht 2025 (gelesen am 23. Dezember 2026) stammt GoodWe aus China: 2010 gegründet, Sitz in Suzhou, seit 2020 in Shanghai börsennotiert, mit Balkonspeichern und dem Suncake-Set im Angebot. PromptQuorum hat sie nicht getestet.**',
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        title: 'GoodWe: Die wichtigsten Fakten',
        items: [
          'Laut der Firmenchronik von GoodWe und der Mitteilung der Shanghaier Börse (gelesen am 23. Dezember 2026) wurde GoodWe 2010 gegründet (laut Jahresbericht 2025 im November 2010), hat seine Anschrift im Suzhou New District in China und ist seit dem 4. September 2020 am STAR Market in Shanghai notiert (Aktiencode 688390).',
          'Laut dem Jahresbericht 2025 vom 29. April 2026 hält der Vorsitzende und Geschäftsführer Huang Min direkt 30,77 % an GoodWe und kontrolliert zusammen mit einer Mitarbeiterbeteiligung 33,00 %; der Bericht nennt ihn beherrschenden Aktionär und tatsächlichen Kontrolleur.',
          'Laut der Firmenchronik eröffnete GoodWe 2017 einen Fertigungsstandort in Guangde, 2018 eine Europazentrale in Deutschland und 2024 die erste Auslandsfabrik in Vietnam. PromptQuorum hat nicht gefunden, an welchem Standort ein bestimmtes Balkonprodukt gebaut wird.',
          'GoodWe führt die ESA-Athena-Serie (0,8-kW-Wechselrichter, 1,92 kWh, erweiterbar auf 9,6 kWh) und den neueren ESA Athena S3 (0,8 kW oder 3 kW, 3–15 kWh) als Balkonspeicher; Quellen benennen beide unterschiedlich, deshalb im Datenblatt das genaue Modell prüfen.',
          'Laut pv magazine (5. Januar 2026) stufte Wood Mackenzie GoodWe im Wechselrichter-Ranking für das erste Halbjahr 2025 auf Platz sechs ein; Saur Energy (11. Juni 2026) nennt GoodWe in den Top fünf des Rankings 2026. GoodWe meldet außerdem Tier-1-Listungen von S&P Global (2026) und BloombergNEF (drittes Quartal 2026). Sie bewerten das Wechselrichtergeschäft, nicht Balkonprodukte.',
          'Die ESA-Athena-Seite von GoodWe nennt TÜV Rheinland und erwähnt VDE-AR-N 4105 nicht; eine FAQ von PVBM nennt CE und VDE 4110. PromptQuorum hat kein Zertifikat gelesen. Fragen Sie den Verkäufer, welches Netzanschlusszertifikat in Ihrem Land gilt.',
        ],
      },
      snapshot: {
        title: 'GoodWe Herkunft: Sitz und Eigentümer im Überblick',
        content: 'Laut der Mitteilung der Shanghaier Börse vom 3. September 2020 (gelesen am 23. Dezember 2026) begann der Handel mit den Aktien der damaligen Jiangsu GoodWe Power Supply Technology am 4. September 2020 am STAR Market unter dem Aktiencode 688390. Der Jahresbericht 2025 nennt das Unternehmen GoodWe Technologies Co., Ltd. und gibt als Anschrift die Zijin Road 90 im Suzhou New District an. Danach hält Huang Min, seit November 2010 Vorsitzender und Geschäftsführer, direkt 30,77 % und kontrolliert 33,00 % einschließlich einer Mitarbeiterbeteiligung; aufgeführt sind Tochterunternehmen für Produktion und Vertrieb in Guangde (China) und in Vietnam sowie eine Tochter in Deutschland. Auf der Website von GoodWe steht eine Produktlinie „PV Building Material“, und die getrennte PVBM-Seite nennt sich „GoodWe PVBM Solutions“; das rechtliche Verhältnis beider hat PromptQuorum nicht in Handelsregistern geprüft.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Laut Jahresbericht und Börsenmitteilung (gelesen am 23. Dezember 2026) ist GoodWe ein Wechselrichter- und Batteriehersteller aus Suzhou, 2010 gegründet, seit 2020 in Shanghai börsennotiert, dessen Vorsitzender der beherrschende Aktionär ist.',
          },
          {
            type: 'plain-terms',
            text: 'GoodWe kommt aus China, ist börsennotiert und nennt in seinem eigenen Bericht einen beherrschenden Aktionär; PromptQuorum hat die Dokumente gelesen und die Produkte nicht getestet.',
          },
        ],
      },
      timeline: {
        title: 'GoodWe im Zeitverlauf',
        content: 'Die folgenden Daten stammen aus der Firmenchronik von GoodWe, der Mitteilung der Shanghaier Börse, Pressemitteilungen von GoodWe, der Fachpresse und der PVBM-Seite, alle gelesen am 23. Dezember 2026.',
        items: [
          'November 2010: Gründung von GoodWe; laut Jahresbericht 2025 gründete Huang Min das Unternehmen im November 2010 und ist seitdem Vorsitzender und Geschäftsführer (die Firmenchronik nennt 2010; Jahresbericht 2025).',
          '2017: Fertigungsstandort in Guangde (Firmenchronik von GoodWe).',
          '2018: Europazentrale GoodWe Europe in Deutschland (Firmenchronik von GoodWe).',
          '4. September 2020: Börsenstart am STAR Market in Shanghai; 2020 entsteht auch GoodWe Japan (Börsenmitteilung; Firmenchronik).',
          '2024: erste Auslandsfabrik in Vietnam und neue Konzernzentrale (Firmenchronik von GoodWe).',
          '10. Juni 2026: TaiyangNews berichtet, GoodWe zeige den Balkonspeicher ESA Athena auf der SNEC 2026.',
          '26. Juni 2026: PVBM meldet den ESA Athena S3 zur Intersolar Europe 2026 (Meldung von PVBM).',
          '18. August 2026 und 1. September 2026: GoodWe meldet die Tier-1-Listungen von S&P Global und BloombergNEF (Pressemitteilungen von GoodWe).',
        ],
      },
      lineup: {
        title: 'ESA Athena: Modelle und technische Angaben',
        content: 'Die Seiten von GoodWe beschreiben zwei Generationen des ESA Athena. Die ESA-Athena-Serie (Modellcode GW0.8/1.9-ESA-PS-G10) ist als einphasiges Balkon-All-in-One mit 0,8 kW, 1,92 kWh Batterie (erweiterbar auf 9,6 kWh), vier MPP-Trackern für bis zu 2.400 W PV, 1.500 W Inselbetrieb-Ausgang, 26 kg, IP65 und 10 Jahren Garantie angegeben. Der ESA Athena S3 steht als „0.8kW/3kW“, 3–15 kWh, mit vier MPP-Trackern, lüfterlosem Betrieb unter 20 dB und Plug-and-play in zwei Modi auf der Seite; laut einer PVBM-FAQ erreicht sein Notstromausgang 3.000 W gegenüber 1.500 W beim ursprünglichen Athena. TaiyangNews (10. Juni 2026) nennt „ESA Athena S3“ für Werte, die zur 1,92-kWh-Serie auf der GoodWe-Seite passen, und PVBM und priwatt nennen dieses Gerät „S2“; PromptQuorum behandelt die Benennung deshalb als nicht einheitlich: Datenblatt und Modellcode vor dem Kauf prüfen. PromptQuorum hat keines der Modelle getestet.',
      },
      position: {
        title: 'Wo GoodWe im Balkonkraftwerk-Markt steht',
        content: 'Laut den eigenen Seiten baut GoodWe Wechselrichter für Haushalte, Gewerbe und Großprojekte und führt Balkonprodukte darunter auf (ESA-Athena-Speicher, das Suncake-Set, bei GoodWe mit 200 W sowie PV-Modulen und Mikrowechselrichtern angegeben). Nach PromptQuorums Einordnung hat die Lieferkette für Balkonkraftwerke drei Ebenen: Modulhersteller, Wechselrichter- und Batteriehersteller sowie Set-Verkäufer, die beides zu einem Verbraucherprodukt bündeln. Auf Grundlage der eigenen Seiten von GoodWe ordnet PromptQuorum GoodWe der mittleren Ebene zu, ebenso Hoymiles, Deye, APsystems, Enphase und Growatt in deren jeweiligen Profilen; Shop-Marken wie Anker SOLIX, EcoFlow und Zendure verkaufen komplette Sets unter eigenem Namen. Die Händlernetzwerk-Seiten von PVBM nennen SolarV, Priwatt und Enerunity GmbH (englische Seite) sowie zusätzlich WEECOO GmbH (deutsche Seite) als Vertriebspartner, und priwatt beschreibt den ESA Athena in einem Blogbeitrag. Die Verbraucherzentrale Niedersachsen und pv magazine Deutschland (24. November 2026) berichten über ein Insolvenzverfahren gegen die Priwatt GmbH (laut pv magazine Deutschland Ende Oktober 2026 eröffnet) und den Verkauf des Lagerbestands durch den Verwalter; ein Händlereintrag allein zeigt daher nicht, dass Bestellung oder Garantiefall abgewickelt werden. Die Kontaktseiten von GoodWe nennen Büros in Japan (Chuo-ku, Tokio) und Südkorea (Seocho-gu, Seoul).',
      },
      ranking: {
        title: 'Rankings und Tier-1-Listungen',
        content: 'pv magazine berichtete am 5. Januar 2026, Wood Mackenzie habe GoodWe im Wechselrichter-Ranking für das erste Halbjahr 2025 auf Platz sechs gesetzt, hinter Huawei, Sungrow, SMA, Fronius und Ginlong/Solis. Laut Wood Mackenzie umfasst das Ranking 23 Hersteller, bewertet nach acht Kriterien. Saur Energy (11. Juni 2026) nennt GoodWe und Enphase unter den Top fünf des Rankings 2026. GoodWe gibt außerdem an, S&P Global Energy habe es für das Berichtsjahr 2026 als Tier-1-Anbieter von PV-Wechselrichtern geführt (zweites Jahr in Folge, 18. August 2026) und BloombergNEF habe es in die Tier-1-Liste für das dritte Quartal 2026 aufgenommen (1. September 2026). PromptQuorum versteht dies als Bewertung des gesamten Wechselrichtergeschäfts von GoodWe, nicht als Test von Balkonprodukten oder Aussage über deren Qualität.',
      },
      certification: {
        title: 'Hinweis zur Zertifizierung',
        content: 'Die ESA-Athena-Seite von GoodWe gibt an, das System sei von TÜV Rheinland zertifiziert und erfülle europäische Sicherheitsstandards; VDE-AR-N 4105 wird dort nicht erwähnt (gelesen am 23. Dezember 2026). Eine PVBM-FAQ gibt an, Suncake und die Mikrospeicher-Einheit erfüllten zentrale EU-Sicherheits- und Netzanschlussnormen, „etwa CE und VDE 4110“. Der VDE FNN beschreibt VDE-AR-N 4105:2026-03 als nationale Norm für den Anschluss von Erzeugungsanlagen am Niederspannungsnetz und VDE-AR-N 4110 als technische Anschlussregel für das Mittelspannungsnetz. PromptQuorum hat kein Zertifikat zu diesen Produkten gelesen. Fragen Sie vor dem Kauf den Verkäufer, welches Netzanschlusszertifikat in Ihrem Land gilt.',
        callouts: [
          {
            type: 'note',
            text: 'Regeln zu Netzanschluss, Anmeldung und Zertifizierung unterscheiden sich je nach Land, Bundesland und Netzbetreiber; dieses Profil ist keine Rechts- oder Elektroberatung. Fragen Sie Ihren Netzbetreiber oder eine Elektrofachkraft.',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was ist GoodWe?',
            a: 'Laut den Seiten und dem Jahresbericht von GoodWe (gelesen am 23. Dezember 2026) ist GoodWe ein Hersteller von Wechselrichtern und Batteriespeichern, 2010 in China gegründet und seit dem 4. September 2020 am STAR Market in Shanghai notiert. Zu den Balkonprodukten zählen der ESA-Athena-Speicher und das Suncake-Set. PromptQuorum hat sie nicht getestet.',
          },
          {
            q: 'Woher kommt GoodWe und wo wird produziert?',
            a: 'Laut der Firmenchronik und dem Jahresbericht von GoodWe (gelesen am 23. Dezember 2026) stammt GoodWe aus China: 2010 gegründet, Anschrift im Suzhou New District, seit 2020 in Shanghai börsennotiert. Die Chronik nennt ein Werk in Guangde (2017) und eine erste Auslandsfabrik in Vietnam (2024). PromptQuorum hat nicht gefunden, an welchem Standort ein bestimmtes Balkonprodukt gebaut wird.',
          },
          {
            q: 'Wem gehört GoodWe?',
            a: 'Laut dem Jahresbericht 2025 (veröffentlicht am 29. April 2026) ist GoodWe ein börsennotiertes Unternehmen, dessen Vorsitzender und Geschäftsführer Huang Min direkt 30,77 % hält und mit einer Mitarbeiterbeteiligung 33,00 % kontrolliert; der Bericht nennt ihn beherrschenden Aktionär. Beteiligungen ändern sich, prüfen Sie daher die neueste Börsenmeldung.',
          },
          {
            q: 'Was ist PVBM und wie hängt es mit GoodWe zusammen?',
            a: 'Laut der PVBM-Seite steht PVBM für Photovoltaic Building Materials, und sie nennt sich „GoodWe PVBM Solutions“; GoodWe führt auf der eigenen Seite eine Linie „PV Building Material“ und das Suncake-Set (gelesen am 23. Dezember 2026). Das rechtliche Verhältnis hat PromptQuorum nicht in Handelsregistern geprüft.',
          },
          {
            q: 'Was unterscheidet die ESA-Athena-Serie vom ESA Athena S3?',
            a: 'GoodWe führt die ESA-Athena-Serie als 0,8-kW-Gerät mit 1,92 kWh, erweiterbar auf 9,6 kWh, und den ESA Athena S3 als 0,8-kW- oder 3-kW-Gerät mit 3–15 kWh. TaiyangNews verwendet den S3-Namen für die 1,92-kWh-Werte, die Benennung weicht also zwischen Quellen ab; den Modellcode im Datenblatt prüfen.',
          },
          {
            q: 'Ist GoodWe eine Balkonkraftwerk-Marke wie Anker SOLIX?',
            a: 'Nein, nicht in erster Linie. Laut den eigenen Seiten (gelesen am 23. Dezember 2026) ist GoodWe vor allem Hersteller von Wechselrichtern und Batterien und verkauft daneben das Suncake-Plug-and-play-Set und den ESA-Athena-Speicher. Anker SOLIX, EcoFlow und Zendure verkaufen komplette Sets unter eigener Marke. PromptQuorum hat Sortimente und Preise auf dieser Seite nicht verglichen.',
          },
          {
            q: 'Verkauft der Shop priwatt GoodWe-Produkte?',
            a: 'priwatt beschreibt den GoodWe ESA Athena in einem Blogbeitrag, und die PVBM-Seite nennt Priwatt als Vertriebspartner (gelesen am 23. Dezember 2026). Die Verbraucherzentrale Niedersachsen und pv magazine Deutschland berichten über ein Insolvenzverfahren gegen die Priwatt GmbH (laut pv magazine Deutschland Ende Oktober 2026 eröffnet); klären Sie daher, wer Bestellung und Garantie abwickelt, bevor Sie sich auf diesen Eintrag verlassen.',
          },
          {
            q: 'Wie wird GoodWe eingestuft?',
            a: 'pv magazine (5. Januar 2026) berichtet, Wood Mackenzie habe GoodWe im ersten Halbjahr 2025 auf Platz sechs gesetzt; Saur Energy (11. Juni 2026) nennt einen Platz in den Top fünf für 2026. GoodWe meldet Tier-1-Listungen von S&P Global (2026) und BloombergNEF (drittes Quartal 2026). Sie bewerten das Wechselrichtergeschäft insgesamt, nicht die Balkonprodukte.',
          },
          {
            q: 'Hat der ESA Athena eine VDE-Zertifizierung?',
            a: 'Die ESA-Athena-Seite von GoodWe (gelesen am 23. Dezember 2026) nennt TÜV Rheinland und erwähnt VDE-AR-N 4105 nicht; eine PVBM-FAQ nennt CE und VDE 4110. PromptQuorum hat kein Zertifikat gelesen. Verlangen Sie vom Verkäufer das Netzanschlusszertifikat, das in Ihrem Land gilt.',
          },
          {
            q: 'Wann wurde GoodWe gegründet und wann ging es an die Börse?',
            a: 'Laut der Firmenchronik von GoodWe wurde das Unternehmen 2010 gegründet, laut Jahresbericht 2025 im November 2010; laut Mitteilung der Shanghaier Börse begann der Aktienhandel am STAR Market am 4. September 2020.',
          },
          {
            q: 'Hat GoodWe Standorte außerhalb Chinas?',
            a: 'Laut Firmenchronik und Kontaktseiten von GoodWe (gelesen am 23. Dezember 2026) entstand 2018 GoodWe Europe in Deutschland und 2020 GoodWe Japan; aufgeführt sind Büros in Tokio (Chuo-ku) und Seoul (Seocho-gu). PromptQuorum hat sie nicht besucht.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        links: [
          {
            url: 'https://de.goodwe.com/company-profile',
            title: 'GoodWe: Unternehmensprofil',
            description: 'de.goodwe.com',
          },
          {
            url: 'https://de.goodwe.com/company-history',
            title: 'GoodWe: Firmenchronik',
            description: 'de.goodwe.com',
          },
          {
            url: 'https://de.goodwe.com/contact-us',
            title: 'GoodWe: Kontakt und Niederlassungen',
            description: 'de.goodwe.com',
          },
          {
            url: 'https://de.goodwe.com/esa-athena',
            title: 'GoodWe: ESA-Athena-Serie',
            description: 'de.goodwe.com',
          },
          {
            url: 'https://de.goodwe.com/esa-athena-s3',
            title: 'GoodWe: ESA Athena S3',
            description: 'de.goodwe.com',
          },
          {
            url: 'https://de.goodwe.com/suncake',
            title: 'GoodWe: Suncake',
            description: 'de.goodwe.com',
          },
          {
            url: 'https://de.pvbm.com/',
            title: 'GoodWe PVBM Solutions',
            description: 'de.pvbm.com',
          },
          {
            url: 'https://static.cninfo.com.cn/finalpage/2026-04-29/1225238488.PDF',
            title: 'GoodWe: Jahresbericht 2025 (PDF, Chinesisch)',
            description: 'static.cninfo.com.cn',
          },
          {
            url: 'https://static.cninfo.com.cn/finalpage/2020-09-03/1208379338.PDF',
            title: 'Shanghaier Börse: Börsenmitteilung zu GoodWe vom 3. September 2020 (PDF, Chinesisch)',
            description: 'static.cninfo.com.cn',
          },
          {
            url: 'https://en.goodwe.com/goodwe-secures-sp-tier-1-cleantech-status-for-second-consecutive-year-validating-financial-resilience-and-global-scale',
            title: 'GoodWe: Meldung zur Tier-1-Listung von S&P Global, 18. August 2026 (englisch)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/goodwe-included-in-bloombergnef-tier-1-power-inverter-list-for-sixth-consecutive-quarter',
            title: 'GoodWe: Meldung zur Tier-1-Listung von BloombergNEF, 1. September 2026 (englisch)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://www.pv-magazine.com/2026/01/05/huawei-sungrow-lead-wood-mackenzies-solar-inverter-market-ranking/',
            title: 'pv magazine: Wechselrichter-Ranking von Wood Mackenzie, 5. Januar 2026 (englisch)',
            description: 'pv-magazine.com',
          },
          {
            url: 'https://www.woodmac.com/press-releases/solar-inverter-ranking-h1-2025/',
            title: 'Wood Mackenzie: Meldung zum Wechselrichter-Ranking H1 2025 (englisch)',
            description: 'woodmac.com',
          },
          {
            url: 'https://www.saurenergy.com/solar-energy-news/sungrow-goodwe-hoymiles-and-solis-among-wood-mackenzies-top-10-inverter-brands-12026798',
            title: 'Saur Energy: Wood-Mackenzie-Ranking 2026, 11. Juni 2026 (englisch)',
            description: 'saurenergy.com',
          },
          {
            url: 'https://taiyangnews.info/storage/goodwe-snec-2026-esa-balcony-pv-residential-ci',
            title: 'TaiyangNews: GoodWe auf der SNEC 2026, 10. Juni 2026 (englisch)',
            description: 'taiyangnews.info',
          },
          {
            url: 'https://www.vde.com/de/fnn/themen/tar/tar-niederspannung/erzeugungsanlagen-am-niederspannungsnetz-vde-ar-n-4105-2026',
            title: 'VDE FNN: VDE-AR-N 4105:2026-03',
            description: 'vde.com',
          },
          {
            url: 'https://www.vde.com/de/fnn/themen/tar/tar-mittelspannung-vde-ar-n-4110',
            title: 'VDE FNN: VDE-AR-N 4110',
            description: 'vde.com',
          },
          {
            url: 'https://en.pvbm.com/resources/reseller-network',
            title: 'PVBM: Händlernetzwerk (englische Seite)',
            description: 'en.pvbm.com',
          },
          {
            url: 'https://de.pvbm.com/resources/reseller-network',
            title: 'PVBM: Händlernetzwerk (deutsche Seite)',
            description: 'de.pvbm.com',
          },
          {
            url: 'https://www.verbraucherzentrale-niedersachsen.de/wissen/vertraege-reklamation/kundenrechte/photovoltaikanlagen-anbieter-priwatt-gmbh-muss-vorlaeufige-insolvenz-anmelden-120356',
            title: 'Verbraucherzentrale Niedersachsen: Insolvenz der Priwatt GmbH',
            description: 'verbraucherzentrale-niedersachsen.de',
          },
          {
            url: 'https://www.pv-magazine.de/2026/11/24/insolvenzverwalter-verkauft-lagerbestand-von-priwatt/',
            title: 'pv magazine Deutschland: Verkauf des Priwatt-Lagerbestands, 24. November 2026',
            description: 'pv-magazine.de',
          },
          {
            url: 'https://priwatt.de/blog/goodwe-speicher-esa-athena-mit-hybrid-wechselrichter/',
            title: 'priwatt: Blog zum GoodWe ESA Athena',
            description: 'priwatt.de',
          },
        ],
      },
    },
  },
  fr: {
    theme: 'Balcony Solar Money Pages',
    heroImage: '/images/goodwe-balcony-solar-overview-hero-fr.webp',
    title: 'GoodWe : origine, propriétaire et stockage pour balcon',
    seoTitle: 'GoodWe : origine, propriétaire et produits solaires balcon',
    metaDescription: 'D\'où vient GoodWe, qui le contrôle et que propose-t-il pour le balcon ? Siège à Suzhou, cotation à Shanghai, stockage ESA Athena et kit Suncake.',
    publishDate: '2026-07-19',
    dateModified: '2026-12-23',
    audience: 'Lecteurs qui se renseignent sur GoodWe comme entreprise et fabricant, sans chercher à comparer des produits à acheter',
    intro: 'Selon les pages de GoodWe et son rapport annuel 2025 (lus le 23 décembre 2026), GoodWe est une entreprise chinoise, fondée en 2010, qui fabrique des onduleurs et des batteries, y compris pour le balcon. Ce profil présente son origine, qui la contrôle, comment les modèles ESA Athena sont décrits et ce que disent les classements et les certificats. PromptQuorum n\'a testé aucun produit GoodWe.',
    leadAnswerBlock: '**Selon les pages de GoodWe et son rapport annuel 2025 (lus le 23 décembre 2026), GoodWe vient de Chine : fondée en 2010, basée à Suzhou, cotée à Shanghai depuis 2020, avec du stockage pour balcon et le kit Suncake. PromptQuorum ne les a pas testés.**',
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        title: 'GoodWe : les chiffres clés',
        items: [
          'Selon la page d\'historique de GoodWe et l\'avis de cotation de la Bourse de Shanghai (lus le 23 décembre 2026), GoodWe a été fondée en 2010 (en novembre 2010 selon son rapport annuel 2025), a son adresse officielle dans le Suzhou New District en Chine et est cotée sur le STAR Market de Shanghai depuis le 4 septembre 2020 (code 688390).',
          'Selon son rapport annuel 2025, publié le 29 avril 2026, le président et directeur général Huang Min détient directement 30,77 % de GoodWe et en contrôle 33,00 % avec un véhicule d\'actionnariat salarié ; le rapport le désigne comme actionnaire de contrôle et contrôleur effectif.',
          'Selon la page d\'historique, GoodWe a ouvert un site de fabrication à Guangde en 2017, un siège européen en Allemagne en 2018 et sa première usine à l\'étranger au Vietnam en 2024. PromptQuorum n\'a pas trouvé quel site fabrique un produit pour balcon donné.',
          'GoodWe présente la série ESA-Athena (onduleur de 0,8 kW, 1,92 kWh, extensible à 9,6 kWh) et l\'ESA Athena S3, plus récent (0,8 kW ou 3 kW, 3 à 15 kWh), comme stockage pour balcon ; les sources les nomment différemment, il faut donc vérifier la fiche technique du modèle exact.',
          'Selon pv magazine (5 janvier 2026), Wood Mackenzie a classé GoodWe sixième de son classement des onduleurs du premier semestre 2025 ; Saur Energy (11 juin 2026) le place dans les cinq premiers du classement 2026. GoodWe annonce aussi des listes Tier 1 de S&P Global (2026) et de BloombergNEF (troisième trimestre 2026). Elles évaluent son activité d\'onduleurs, pas les produits pour balcon.',
          'La page ESA-Athena de GoodWe cite TÜV Rheinland et ne mentionne pas VDE-AR-N 4105 ; une FAQ de PVBM cite CE et VDE 4110. PromptQuorum n\'a lu aucun certificat : demandez au vendeur quel certificat de raccordement au réseau s\'applique dans votre pays.',
        ],
      },
      snapshot: {
        title: 'GoodWe : origine et actionnariat en bref',
        content: 'Selon l\'avis de cotation de la Bourse de Shanghai du 3 septembre 2020 (lu le 23 décembre 2026), les actions de ce qui s\'appelait alors Jiangsu GoodWe Power Supply Technology ont commencé à s\'échanger sur le STAR Market le 4 septembre 2020 sous le code 688390. Le rapport annuel 2025 nomme l\'entreprise GoodWe Technologies Co., Ltd. et indique comme adresse officielle Zijin Road 90, dans le Suzhou New District. Il indique que Huang Min, président et directeur général depuis novembre 2010, détient directement 30,77 % et en contrôle 33,00 % avec un véhicule d\'actionnariat salarié, et il liste des filiales de production et de vente à Guangde (Chine) et au Vietnam ainsi qu\'une filiale en Allemagne. Le site de GoodWe présente une gamme « PV Building Material », et le site distinct PVBM se présente comme « GoodWe PVBM Solutions » ; PromptQuorum n\'a pas consulté les registres du commerce sur le lien juridique entre les deux.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Selon le rapport annuel et l\'avis de cotation (lus le 23 décembre 2026), GoodWe est un fabricant d\'onduleurs et de batteries basé à Suzhou, fondé en 2010, coté à Shanghai depuis 2020, dont le président est l\'actionnaire de contrôle.',
          },
          {
            type: 'plain-terms',
            text: 'GoodWe vient de Chine, est cotée en Bourse et désigne dans son propre rapport un actionnaire de contrôle ; PromptQuorum a lu les documents et n\'a pas testé les produits.',
          },
        ],
      },
      timeline: {
        title: 'GoodWe en dates',
        content: 'Les dates ci-dessous proviennent de la page d\'historique de GoodWe, de l\'avis de la Bourse de Shanghai, des communiqués de GoodWe, de la presse spécialisée et du site PVBM, tous lus le 23 décembre 2026.',
        items: [
          'Novembre 2010 : fondation de GoodWe ; selon le rapport annuel 2025, Huang Min a lancé l\'entreprise en novembre 2010 et en est depuis président et directeur général (la page d\'historique indique 2010 ; rapport annuel 2025).',
          '2017 : site de fabrication à Guangde (page d\'historique de GoodWe).',
          '2018 : siège européen GoodWe Europe en Allemagne (page d\'historique de GoodWe).',
          '4 septembre 2020 : début de la cotation sur le STAR Market de Shanghai ; GoodWe Japan est aussi créée en 2020 (avis de cotation ; page d\'historique).',
          '2024 : première usine à l\'étranger au Vietnam et nouveau siège mondial (page d\'historique de GoodWe).',
          '10 juin 2026 : TaiyangNews rapporte que GoodWe présente son stockage pour balcon ESA Athena au SNEC 2026.',
          '26 juin 2026 : PVBM annonce l\'ESA Athena S3 pour Intersolar Europe 2026 (actualité de PVBM).',
          '18 août 2026 et 1er septembre 2026 : GoodWe annonce ses listes Tier 1 de S&P Global et de BloombergNEF (communiqués de GoodWe).',
        ],
      },
      lineup: {
        title: 'ESA Athena : modèles et caractéristiques',
        content: 'Les pages de GoodWe décrivent deux générations d\'ESA Athena. La série ESA-Athena (code de modèle GW0.8/1.9-ESA-PS-G10) est présentée comme un tout-en-un monophasé pour balcon de 0,8 kW avec une batterie de 1,92 kWh, extensible à 9,6 kWh, quatre entrées MPPT pour jusqu\'à 2 400 W de photovoltaïque, une sortie de secours de 1 500 W, 26 kg, IP65 et 10 ans de garantie. L\'ESA Athena S3 est présenté comme « 0.8kW/3kW », 3 à 15 kWh, avec quatre entrées MPPT, une conception sans ventilateur sous 20 dB et une installation prête à brancher en deux modes ; selon une FAQ de PVBM, sa sortie de secours atteint 3 000 W contre 1 500 W pour l\'Athena d\'origine. TaiyangNews (10 juin 2026) emploie le nom « ESA Athena S3 » pour des valeurs qui correspondent à la série de 1,92 kWh de la page GoodWe, et PVBM et priwatt appellent cet appareil « S2 » ; PromptQuorum considère donc la dénomination comme variable : vérifiez la fiche technique et le code du modèle avant d\'acheter. PromptQuorum n\'a testé aucun des deux modèles.',
      },
      position: {
        title: 'Où se situe GoodWe sur le marché du solaire balcon',
        content: 'Selon ses propres pages, GoodWe construit des onduleurs pour les particuliers, les entreprises et les grands projets, et y range des produits pour balcon (stockage ESA Athena, kit Suncake, indiqué à 200 W avec panneaux photovoltaïques et micro-onduleurs). Selon le classement de PromptQuorum, la chaîne d\'approvisionnement du solaire de balcon compte trois couches : fabricants de panneaux, fabricants d\'onduleurs et de batteries, et vendeurs de kits qui assemblent les deux en produit grand public. D\'après les pages de GoodWe, PromptQuorum le classe dans la couche intermédiaire, comme Hoymiles, Deye, APsystems, Enphase et Growatt dans leurs propres profils ; des marques de boutique comme Anker SOLIX, EcoFlow et Zendure vendent des kits complets sous leur propre nom. Les pages du réseau de revendeurs de PVBM citent SolarV, Priwatt et Enerunity GmbH (page anglaise) ainsi que WEECOO GmbH (page allemande) comme partenaires de distribution, et priwatt décrit l\'ESA Athena dans un article de blog. Verbraucherzentrale Niedersachsen et pv magazine Deutschland (24 novembre 2026) rapportent une procédure d\'insolvabilité contre Priwatt GmbH (ouverte fin octobre 2026 selon pv magazine Deutschland) et la vente de son stock par l\'administrateur ; une fiche chez un revendeur ne prouve donc pas qu\'une commande ou une garantie sera traitée. Les pages de contact de GoodWe indiquent des bureaux au Japon (Chuo-ku, Tokyo) et en Corée du Sud (Seocho-gu, Séoul).',
      },
      ranking: {
        title: 'Classements et listes Tier 1',
        content: 'pv magazine a rapporté le 5 janvier 2026 que Wood Mackenzie avait classé GoodWe sixième de son classement des onduleurs du premier semestre 2025, derrière Huawei, Sungrow, SMA, Fronius et Ginlong/Solis. Selon Wood Mackenzie, le classement couvre 23 fabricants évalués selon huit critères. Saur Energy (11 juin 2026) cite GoodWe et Enphase parmi les cinq premiers du classement 2026. GoodWe déclare aussi que S&P Global Energy l\'a nommé fournisseur Tier 1 d\'onduleurs photovoltaïques pour l\'exercice 2026 (deuxième année consécutive, 18 août 2026) et que BloombergNEF l\'a inclus dans sa liste Tier 1 d\'onduleurs du troisième trimestre 2026 (1er septembre 2026). PromptQuorum y voit des évaluations de l\'activité d\'onduleurs de GoodWe dans son ensemble, pas des tests de produits pour balcon ni une mesure de leur qualité.',
      },
      certification: {
        title: 'Remarque sur la certification',
        content: 'La page ESA-Athena de GoodWe indique que le système est certifié par TÜV Rheinland et respecte les normes de sécurité européennes ; elle ne mentionne pas VDE-AR-N 4105 (lu le 23 décembre 2026). Une FAQ de PVBM indique que Suncake et l\'unité de micro-stockage respectent les principales normes européennes de sécurité et de raccordement au réseau, « telles que CE et VDE 4110 ». VDE FNN décrit VDE-AR-N 4105:2026-03 comme la norme nationale allemande de raccordement des installations de production au réseau basse tension et VDE-AR-N 4110 comme la règle technique de raccordement au réseau moyenne tension. PromptQuorum n\'a lu aucun certificat de ces produits. Avant d\'acheter, demandez au vendeur quel certificat de raccordement au réseau s\'applique dans votre pays.',
        callouts: [
          {
            type: 'note',
            text: 'Les règles de raccordement, de déclaration et de certification varient selon le pays, la région et le gestionnaire de réseau ; ce profil ne constitue ni un conseil juridique ni un conseil électrique. Renseignez-vous auprès de votre gestionnaire de réseau ou d\'un électricien qualifié.',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Qu\'est-ce que GoodWe ?',
            a: 'Selon les pages et le rapport annuel de GoodWe (lus le 23 décembre 2026), GoodWe est un fabricant d\'onduleurs et de stockage par batterie, fondé en 2010 en Chine et coté sur le STAR Market de Shanghai depuis le 4 septembre 2020. Ses produits pour balcon comprennent le stockage ESA Athena et le kit Suncake. PromptQuorum ne les a pas testés.',
          },
          {
            q: 'D\'où vient GoodWe et où est-il fabriqué ?',
            a: 'Selon la page d\'historique et le rapport annuel de GoodWe (lus le 23 décembre 2026), GoodWe vient de Chine : fondée en 2010, adresse dans le Suzhou New District, cotée à Shanghai depuis 2020. L\'historique cite une usine à Guangde (2017) et une première usine à l\'étranger au Vietnam (2024). PromptQuorum n\'a pas trouvé quel site fabrique un produit pour balcon donné.',
          },
          {
            q: 'À qui appartient GoodWe ?',
            a: 'Selon son rapport annuel 2025 (publié le 29 avril 2026), GoodWe est une société cotée dont le président et directeur général Huang Min détient directement 30,77 % et en contrôle 33,00 % avec un véhicule d\'actionnariat salarié ; le rapport le désigne comme actionnaire de contrôle. Les participations évoluent : consultez le dernier document déposé en Bourse.',
          },
          {
            q: 'Qu\'est-ce que PVBM et quel lien avec GoodWe ?',
            a: 'Selon le site PVBM, PVBM signifie Photovoltaic Building Materials, et il se présente comme « GoodWe PVBM Solutions » ; GoodWe présente sur son propre site une gamme « PV Building Material » et le kit Suncake (lus le 23 décembre 2026). PromptQuorum n\'a pas consulté les registres du commerce sur le lien juridique.',
          },
          {
            q: 'Quelle différence entre la série ESA-Athena et l\'ESA Athena S3 ?',
            a: 'GoodWe présente la série ESA-Athena comme un appareil de 0,8 kW avec 1,92 kWh, extensible à 9,6 kWh, et l\'ESA Athena S3 comme un appareil de 0,8 kW ou 3 kW avec 3 à 15 kWh. TaiyangNews emploie le nom S3 pour les valeurs de 1,92 kWh : les noms varient selon les sources, vérifiez le code du modèle sur la fiche technique.',
          },
          {
            q: 'GoodWe est-il une marque de kits pour balcon comme Anker SOLIX ?',
            a: 'Non. Selon ses propres pages (lues le 23 décembre 2026), GoodWe est avant tout un fabricant d\'onduleurs et de batteries, qui vend aussi le kit prêt à brancher Suncake et le stockage ESA Athena. Anker SOLIX, EcoFlow et Zendure vendent des kits complets sous leur propre marque. PromptQuorum n\'a comparé ni les gammes ni les prix sur cette page.',
          },
          {
            q: 'La boutique priwatt vend-elle des produits GoodWe ?',
            a: 'priwatt décrit le GoodWe ESA Athena dans un article de blog, et le site PVBM cite Priwatt comme partenaire de distribution (lus le 23 décembre 2026). Verbraucherzentrale Niedersachsen et pv magazine Deutschland rapportent une procédure d\'insolvabilité contre Priwatt GmbH (ouverte fin octobre 2026 selon pv magazine Deutschland) ; vérifiez qui traite les commandes et la garantie avant de vous fier à cette fiche.',
          },
          {
            q: 'Comment GoodWe est-il classé ?',
            a: 'pv magazine (5 janvier 2026) rapporte que Wood Mackenzie a placé GoodWe sixième au premier semestre 2025 ; Saur Energy (11 juin 2026) indique une place dans les cinq premiers en 2026. GoodWe annonce des listes Tier 1 de S&P Global (2026) et de BloombergNEF (troisième trimestre 2026). Elles évaluent son activité d\'onduleurs dans son ensemble, pas ses produits pour balcon.',
          },
          {
            q: 'L\'ESA Athena a-t-il une certification VDE ?',
            a: 'La page ESA-Athena de GoodWe (lue le 23 décembre 2026) cite TÜV Rheinland et ne mentionne pas VDE-AR-N 4105 ; une FAQ de PVBM cite CE et VDE 4110. PromptQuorum n\'a lu aucun certificat. Demandez au vendeur le certificat de raccordement au réseau qui s\'applique dans votre pays.',
          },
          {
            q: 'Quand GoodWe a-t-il été fondé et introduit en Bourse ?',
            a: 'Selon la page d\'historique de GoodWe, l\'entreprise a été fondée en 2010, en novembre 2010 selon le rapport annuel 2025 ; selon l\'avis de la Bourse de Shanghai, ses actions se sont échangées sur le STAR Market à partir du 4 septembre 2020.',
          },
          {
            q: 'GoodWe a-t-il des bureaux hors de Chine ?',
            a: 'Selon les pages d\'historique et de contact de GoodWe (lues le 23 décembre 2026), GoodWe Europe a été créée en Allemagne en 2018 et GoodWe Japan en 2020 ; des bureaux sont indiqués à Tokyo (Chuo-ku) et à Séoul (Seocho-gu). PromptQuorum ne les a pas visités.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        links: [
          {
            url: 'https://fr.goodwe.com/company-profile',
            title: 'GoodWe : profil de l\'entreprise',
            description: 'fr.goodwe.com',
          },
          {
            url: 'https://fr.goodwe.com/company-history',
            title: 'GoodWe : historique',
            description: 'fr.goodwe.com',
          },
          {
            url: 'https://fr.goodwe.com/contact-us',
            title: 'GoodWe : contact et bureaux régionaux',
            description: 'fr.goodwe.com',
          },
          {
            url: 'https://fr.goodwe.com/esa-athena',
            title: 'GoodWe : série ESA-Athena',
            description: 'fr.goodwe.com',
          },
          {
            url: 'https://fr.goodwe.com/esa-athena-s3',
            title: 'GoodWe : ESA Athena S3',
            description: 'fr.goodwe.com',
          },
          {
            url: 'https://fr.goodwe.com/suncake',
            title: 'GoodWe : Suncake',
            description: 'fr.goodwe.com',
          },
          {
            url: 'https://fr.pvbm.com/',
            title: 'GoodWe PVBM Solutions',
            description: 'fr.pvbm.com',
          },
          {
            url: 'https://static.cninfo.com.cn/finalpage/2026-04-29/1225238488.PDF',
            title: 'GoodWe : rapport annuel 2025 (PDF, chinois)',
            description: 'static.cninfo.com.cn',
          },
          {
            url: 'https://static.cninfo.com.cn/finalpage/2020-09-03/1208379338.PDF',
            title: 'Bourse de Shanghai : avis de cotation de GoodWe du 3 septembre 2020 (PDF, chinois)',
            description: 'static.cninfo.com.cn',
          },
          {
            url: 'https://en.goodwe.com/goodwe-secures-sp-tier-1-cleantech-status-for-second-consecutive-year-validating-financial-resilience-and-global-scale',
            title: 'GoodWe : communiqué sur le Tier 1 de S&P Global, 18 août 2026 (anglais)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/goodwe-included-in-bloombergnef-tier-1-power-inverter-list-for-sixth-consecutive-quarter',
            title: 'GoodWe : communiqué sur le Tier 1 de BloombergNEF, 1er septembre 2026 (anglais)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://www.pv-magazine.com/2026/01/05/huawei-sungrow-lead-wood-mackenzies-solar-inverter-market-ranking/',
            title: 'pv magazine : classement des onduleurs de Wood Mackenzie, 5 janvier 2026 (anglais)',
            description: 'pv-magazine.com',
          },
          {
            url: 'https://www.woodmac.com/press-releases/solar-inverter-ranking-h1-2025/',
            title: 'Wood Mackenzie : communiqué sur le classement des onduleurs H1 2025 (anglais)',
            description: 'woodmac.com',
          },
          {
            url: 'https://www.saurenergy.com/solar-energy-news/sungrow-goodwe-hoymiles-and-solis-among-wood-mackenzies-top-10-inverter-brands-12026798',
            title: 'Saur Energy : classement Wood Mackenzie 2026, 11 juin 2026 (anglais)',
            description: 'saurenergy.com',
          },
          {
            url: 'https://taiyangnews.info/storage/goodwe-snec-2026-esa-balcony-pv-residential-ci',
            title: 'TaiyangNews : GoodWe au SNEC 2026, 10 juin 2026 (anglais)',
            description: 'taiyangnews.info',
          },
          {
            url: 'https://www.vde.com/de/fnn/themen/tar/tar-niederspannung/erzeugungsanlagen-am-niederspannungsnetz-vde-ar-n-4105-2026',
            title: 'VDE FNN : VDE-AR-N 4105:2026-03 (allemand)',
            description: 'vde.com',
          },
          {
            url: 'https://www.vde.com/de/fnn/themen/tar/tar-mittelspannung-vde-ar-n-4110',
            title: 'VDE FNN : VDE-AR-N 4110 (allemand)',
            description: 'vde.com',
          },
          {
            url: 'https://en.pvbm.com/resources/reseller-network',
            title: 'PVBM : réseau de revendeurs (page anglaise)',
            description: 'en.pvbm.com',
          },
          {
            url: 'https://de.pvbm.com/resources/reseller-network',
            title: 'PVBM : réseau de revendeurs (page allemande)',
            description: 'de.pvbm.com',
          },
          {
            url: 'https://www.verbraucherzentrale-niedersachsen.de/wissen/vertraege-reklamation/kundenrechte/photovoltaikanlagen-anbieter-priwatt-gmbh-muss-vorlaeufige-insolvenz-anmelden-120356',
            title: 'Verbraucherzentrale Niedersachsen : insolvabilité de Priwatt GmbH (allemand)',
            description: 'verbraucherzentrale-niedersachsen.de',
          },
          {
            url: 'https://www.pv-magazine.de/2026/11/24/insolvenzverwalter-verkauft-lagerbestand-von-priwatt/',
            title: 'pv magazine Deutschland : vente du stock de Priwatt, 24 novembre 2026 (allemand)',
            description: 'pv-magazine.de',
          },
          {
            url: 'https://priwatt.de/blog/goodwe-speicher-esa-athena-mit-hybrid-wechselrichter/',
            title: 'priwatt : blog sur le GoodWe ESA Athena (allemand)',
            description: 'priwatt.de',
          },
        ],
      },
    },
  },
  ja: {
    theme: 'Balcony Solar Money Pages',
    heroImage: '/images/goodwe-balcony-solar-overview-hero-ja.webp',
    title: 'GoodWe:出身国・オーナー・ベランダ向け蓄電池の概要',
    seoTitle: 'GoodWe:出身国・オーナー・ベランダ向け蓄電池の概要',
    metaDescription: 'GoodWeはどこの国の会社で、誰が支配し、ベランダ向けに何を出しているのか。蘇州の本社、上海上場、ESA Athena蓄電池とSuncakeキットを出典付きで整理します。',
    publishDate: '2026-07-19',
    dateModified: '2026-12-23',
    audience: 'GoodWeを企業・メーカーとして調べたい読者(購入比較が目的ではない方)',
    intro: 'GoodWe自身のページと2025年度年次報告書(2026年12月23日に読み取った)によると、GoodWeは2010年設立の中国の企業で、パワコン(インバーター)と蓄電池を製造し、ベランダ向け製品も扱っています。このプロフィールでは、出身国、支配株主、ESA Athenaの仕様の記載、ランキングと認証の内容を整理します。PromptQuorumはGoodWeの製品を試験していません。',
    leadAnswerBlock: '**GoodWeのページと2025年度年次報告書(2026年12月23日に読み取った)によると、GoodWeは2010年設立の中国企業で、蘇州に拠点を置き、2020年から上海市場に上場し、ベランダ向け蓄電池とSuncakeキットを扱っています。PromptQuorumは試験していません。**',
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        title: '重要ポイント',
        items: [
          'GoodWeの沿革ページと上海証券取引所の上場通知(2026年12月23日に読み取った)によると、GoodWeは2010年(2025年度年次報告書では2010年11月)に設立され、登記住所は中国の蘇州新区にあり、2020年9月4日から上海のSTAR Marketに上場しています(銘柄コード688390)。',
          '2026年4月29日公表の2025年度年次報告書によると、会長兼総経理のHuang Min氏がGoodWe株の30.77%を直接保有し、従業員持株の仕組みを合わせて33.00%を支配しています。報告書は同氏を支配株主かつ実質支配者としています。',
          '沿革ページによると、GoodWeは2017年に広徳の製造拠点、2018年にドイツの欧州本社、2024年にベトナムの初の海外工場を開設しました。特定のベランダ向け製品をどの拠点で造っているかは、PromptQuorumでは確認できませんでした。',
          'GoodWeは、ESA-Athenaシリーズ(0.8 kWインバーター、1.92 kWh、9.6 kWhまで拡張)と、新しいESA Athena S3(0.8 kWまたは3 kW、3~15 kWh)をベランダ向け蓄電池として掲載しています。出典によって呼び名が異なるため、購入前に正確なモデルのデータシートを確認してください。',
          'pv magazine(2026年1月5日)によると、Wood Mackenzieは2025年上期のインバーターランキングでGoodWeを6位としました。Saur Energy(2026年6月11日)は2026年版の上位5社に挙げています。GoodWeはS&P Global(2026年)とBloombergNEF(2026年第3四半期)のTier 1掲載も発表しています。これらはインバーター事業全体の評価で、ベランダ向け製品の評価ではありません。',
          'GoodWeのESA-AthenaページはTÜV Rheinlandに言及し、VDE-AR-N 4105には触れていません。PVBMのFAQはCEとVDE 4110を挙げています。PromptQuorumは認証書を読んでいません。お住まいの国で必要な系統連系の認証書を販売店に確認してください。',
        ],
      },
      snapshot: {
        title: 'GoodWe:出身国と支配株主の概要',
        content: '2020年9月3日付の上海証券取引所の上場通知(2026年12月23日に読み取った)によると、当時の江蘇固徳威電源科技(Jiangsu GoodWe Power Supply Technology)の株式は、2020年9月4日にSTAR Marketで銘柄コード688390として取引が始まりました。2025年度年次報告書は社名をGoodWe Technologies Co., Ltd.とし、登記住所を蘇州新区のZijin Road 90としています。同報告書によると、2010年11月から会長兼総経理を務めるHuang Min氏が30.77%を直接保有し、従業員持株の仕組みを含め33.00%を支配しています。広徳(中国)とベトナムの製造・販売子会社、およびドイツの子会社も記載されています。GoodWeのサイトには「PV Building Material」の製品群があり、別サイトのPVBMは「GoodWe PVBM Solutions」を名乗っています。両者の法的な関係は、PromptQuorumは商業登記で確認していません。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '年次報告書と取引所の通知(2026年12月23日に読み取った)によると、GoodWeは蘇州に拠点を置くインバーター・蓄電池メーカーで、2010年設立、2020年から上海に上場し、会長が支配株主です。',
          },
          {
            type: 'plain-terms',
            text: 'GoodWeは中国の上場企業で、自社の報告書で支配株主を明示しています。PromptQuorumは文書を読んだだけで、製品は試験していません。',
          },
        ],
      },
      timeline: {
        title: 'GoodWeの沿革',
        content: '以下の日付は、GoodWeの沿革ページ、上海証券取引所の通知、GoodWeのプレスリリース、専門メディア、PVBMのサイトによるもので、すべて2026年12月23日に読み取りました。',
        items: [
          '2010年11月:GoodWe設立。2025年度年次報告書によると、Huang Min氏が2010年11月に会社を創業し、以来会長兼総経理を務めています(沿革ページは2010年と記載、2025年度年次報告書)。',
          '2017年:広徳に製造拠点(GoodWe沿革ページ)。',
          '2018年:ドイツにGoodWe Europe本社(GoodWe沿革ページ)。',
          '2020年9月4日:上海STAR Marketで取引開始。同年にGoodWe Japanも設立(取引所の通知、沿革ページ)。',
          '2024年:ベトナムに初の海外工場、新しいグローバル本社(GoodWe沿革ページ)。',
          '2026年6月10日:TaiyangNewsが、GoodWeがSNEC 2026でベランダ向け蓄電池ESA Athenaを展示したと報道。',
          '2026年6月26日:PVBMがIntersolar Europe 2026向けにESA Athena S3を発表(PVBMのニュース)。',
          '2026年8月18日と9月1日:GoodWeがS&P GlobalとBloombergNEFのTier 1掲載を発表(GoodWeのプレスリリース)。',
        ],
      },
      lineup: {
        title: 'ESA Athenaのモデルと仕様',
        content: 'GoodWeのページは、ESA Athenaの2世代を掲載しています。ESA-Athenaシリーズ(型式GW0.8/1.9-ESA-PS-G10)は、0.8 kWの単相ベランダ向けオールインワンで、1.92 kWhのバッテリー(9.6 kWhまで拡張)、最大2,400 WのPV入力に対応する4系統のMPPT、1,500 Wの自立出力、26 kg、IP65、10年保証と記載されています。ESA Athena S3は「0.8kW/3kW」、3~15 kWh、4系統のMPPT、20 dB未満のファンレス設計、2モードのプラグアンドプレイ設置と記載されています。PVBMのFAQによると、バックアップ出力は初代Athenaの1,500 Wに対し3,000 Wです。TaiyangNews(2026年6月10日)はGoodWeのページの1.92 kWhシリーズに一致する数値に「ESA Athena S3」の名称を使い、PVBMとpriwattはその機種を「S2」と呼んでいます。PromptQuorumは名称が統一されていないと考え、購入前にデータシートと型式を確認することを勧めます。PromptQuorumはどちらのモデルも試験していません。',
      },
      position: {
        title: 'ベランダ太陽光市場でのGoodWeの位置',
        content: 'GoodWe自身のページによると、同社は家庭、法人、大規模案件向けのインバーターを造り、ベランダ向け製品(ESA Athena蓄電池、Suncakeキット(200 W、PVパネルとマイクロインバーター付きと記載))もその中に挙げています。PromptQuorumの整理では、バルコニー太陽光のサプライチェーンはパネルメーカー、インバーター・蓄電池メーカー、両者を消費者向け製品にまとめるキット販売業者の3層に分かれます。GoodWe自身のページに基づき、PromptQuorumはGoodWeを中間のインバーター・蓄電池メーカーの層に位置づけ、Hoymiles、Deye、APsystems、Enphase、Growattも各社のプロフィールで同じ層に置いています。Anker SOLIX、EcoFlow、Zendureのような販売ブランドは、完成キットを自社名で売っています。PVBMの販売店ネットワークのページは、SolarV、Priwatt、Enerunity GmbH(英語ページ)に加え、WEECOO GmbH(ドイツ語ページ)を販売パートナーとして挙げ、priwattはブログでESA Athenaを紹介しています。Verbraucherzentrale Niedersachsenとpv magazine Deutschland(2026年11月24日)は、Priwatt GmbHに対する倒産手続き(pv magazine Deutschlandによると2026年10月末に開始)と、管理人による在庫の売却を報じています。そのため、販売店の掲載だけでは注文や保証が処理されるとは言えません。日本向けには、GoodWe Japanが2020年に設立されたと沿革ページに記載があり、日本語サイトの連絡先ページに東京都中央区日本橋小舟町の所在地が載っています。日本語ではインバーターをパワーコンディショナー(パワコン)と呼ぶのが一般的です。',
      },
      ranking: {
        title: 'ランキングとTier 1掲載',
        content: 'pv magazineは2026年1月5日に、Wood Mackenzieが2025年上期のインバーターランキングでGoodWeを、Huawei、Sungrow、SMA、Fronius、Ginlong/Solisに次ぐ6位としたと報じました。Wood Mackenzieによると、このランキングは23社を8つの基準で評価しています。Saur Energy(2026年6月11日)は、GoodWeとEnphaseが2026年版の上位5社に入ったと伝えています。GoodWeはまた、S&P Global Energyが2026年報告年度のTier 1 PVインバーターサプライヤーに選んだ(2年連続、2026年8月18日)こと、BloombergNEFが2026年第3四半期のTier 1インバーターリストに掲載した(2026年9月1日)ことを発表しています。PromptQuorumはこれらを、GoodWeのインバーター事業全体への評価と受け止めており、ベランダ向け製品の試験や品質の指標とは考えていません。',
      },
      certification: {
        title: '認証に関する注記',
        content: 'GoodWeのESA-Athenaページは、システムがTÜV Rheinlandの認証を受け、欧州の安全基準を満たすと記載しています。VDE-AR-N 4105には触れていません(2026年12月23日に読み取った)。PVBMのFAQは、Suncakeとマイクロ蓄電ユニットが「CEやVDE 4110など」EUの主要な安全・系統連系規格を満たすとしています。VDE FNNは、VDE-AR-N 4105:2026-03を低圧系統への発電設備の接続に関するドイツの国内規格、VDE-AR-N 4110を中圧系統の技術的な接続規則と説明しています。PromptQuorumはこれらの製品の認証書を読んでいません。購入前に、お住まいの国で適用される系統連系の認証書を販売店に確認してください。',
        callouts: [
          {
            type: 'note',
            text: '系統連系、届出、認証のルールは国、地域、電力会社によって異なります。このプロフィールは法律・電気工事の助言ではありません。電力会社または有資格の電気工事士にご確認ください。',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'GoodWeとは何ですか?',
            a: 'GoodWeのページと年次報告書(2026年12月23日に読み取った)によると、GoodWeは2010年に中国で設立されたインバーター・蓄電池メーカーで、2020年9月4日から上海のSTAR Marketに上場しています。ベランダ向け製品にはESA Athena蓄電池とSuncakeキットがあります。PromptQuorumは試験していません。',
          },
          {
            q: 'GoodWeはどこの国の会社で、どこで造られていますか?',
            a: 'GoodWeの沿革ページと年次報告書(2026年12月23日に読み取った)によると、GoodWeは中国の企業で、2010年設立、登記住所は蘇州新区、2020年から上海に上場しています。沿革には広徳の工場(2017年)とベトナムの初の海外工場(2024年)が記載されています。特定のベランダ向け製品をどの拠点で造っているかは、PromptQuorumでは確認できませんでした。',
          },
          {
            q: 'GoodWeのオーナーは誰ですか?',
            a: '2025年度年次報告書(2026年4月29日公表)によると、GoodWeは上場企業で、会長兼総経理のHuang Min氏が30.77%を直接保有し、従業員持株の仕組みと合わせて33.00%を支配しています。報告書は同氏を支配株主としています。持株比率は変わるため、最新の開示資料をご確認ください。',
          },
          {
            q: 'PVBMとは何で、GoodWeとどう関係しますか?',
            a: 'PVBMのサイトによると、PVBMはPhotovoltaic Building Materialsの略で、「GoodWe PVBM Solutions」を名乗っています。GoodWeも自社サイトで「PV Building Material」の製品群とSuncakeキットを掲載しています(2026年12月23日に読み取った)。法的な関係は、PromptQuorumは商業登記で確認していません。',
          },
          {
            q: 'ESA-AthenaシリーズとESA Athena S3の違いは何ですか?',
            a: 'GoodWeは、ESA-Athenaシリーズを0.8 kW・1.92 kWh(9.6 kWhまで拡張)、ESA Athena S3を0.8 kWまたは3 kW・3~15 kWhとして掲載しています。TaiyangNewsは1.92 kWhの数値にS3の名称を使っており、出典によって呼び名が違います。データシートの型式を確認してください。',
          },
          {
            q: 'GoodWeはAnker SOLIXのようなベランダキットのブランドですか?',
            a: 'いいえ。GoodWe自身のページ(2026年12月23日に読み取った)によると、同社は主にインバーターと蓄電池のメーカーで、そのほかにプラグアンドプレイのSuncakeキットとESA Athena蓄電池も販売しています。Anker SOLIX、EcoFlow、Zendureは完成キットを自社ブランドで販売しています。PromptQuorumはこのページで製品ラインや価格を比較していません。',
          },
          {
            q: '販売店のpriwattはGoodWe製品を扱っていますか?',
            a: 'priwattはブログでGoodWe ESA Athenaを紹介し、PVBMのサイトはPriwattを販売パートナーとして挙げています(2026年12月23日に読み取った)。Verbraucherzentrale Niedersachsenとpv magazine DeutschlandはPriwatt GmbHに対する倒産手続き(pv magazine Deutschlandによると2026年10月末に開始)を報じているため、この掲載に頼る前に、注文と保証を誰が扱うかを確認してください。',
          },
          {
            q: 'GoodWeのランキングはどうですか?',
            a: 'pv magazine(2026年1月5日)は、Wood Mackenzieが2025年上期にGoodWeを6位としたと報じ、Saur Energy(2026年6月11日)は2026年に上位5社に入ったと伝えています。GoodWeはS&P Global(2026年)とBloombergNEF(2026年第3四半期)のTier 1掲載を発表しています。これらはインバーター事業全体の評価で、ベランダ向け製品の評価ではありません。',
          },
          {
            q: 'ESA AthenaにVDE認証はありますか?',
            a: 'GoodWeのESA-Athenaページ(2026年12月23日に読み取った)はTÜV Rheinlandに言及し、VDE-AR-N 4105には触れていません。PVBMのFAQはCEとVDE 4110を挙げています。PromptQuorumは認証書を読んでいません。お住まいの国で適用される系統連系の認証書を販売店に確認してください。',
          },
          {
            q: 'GoodWeはいつ設立され、いつ上場しましたか?',
            a: 'GoodWeの沿革ページによると、同社は2010年に設立され、2025年度年次報告書では2010年11月とされています。上海証券取引所の通知によると、株式は2020年9月4日にSTAR Marketで取引が始まりました。',
          },
          {
            q: 'GoodWeは中国以外に拠点がありますか?',
            a: 'GoodWeの沿革ページと連絡先ページ(2026年12月23日に読み取った)によると、2018年にドイツでGoodWe Europe、2020年にGoodWe Japanが設立され、東京(中央区)とソウル(瑞草区)の拠点が掲載されています。PromptQuorumは訪問していません。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '情報源',
        links: [
          {
            url: 'https://jp.goodwe.com/company-profile',
            title: 'GoodWe:会社概要',
            description: 'jp.goodwe.com',
          },
          {
            url: 'https://jp.goodwe.com/company-history',
            title: 'GoodWe:沿革',
            description: 'jp.goodwe.com',
          },
          {
            url: 'https://jp.goodwe.com/contact-us',
            title: 'GoodWe:連絡先と各国拠点',
            description: 'jp.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/esa-athena',
            title: 'GoodWe:ESA-Athenaシリーズ(英語)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/esa-athena-s3',
            title: 'GoodWe:ESA Athena S3(英語)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/suncake',
            title: 'GoodWe:Suncake(英語)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://jp.pvbm.com/',
            title: 'GoodWe PVBM Solutions',
            description: 'jp.pvbm.com',
          },
          {
            url: 'https://static.cninfo.com.cn/finalpage/2026-04-29/1225238488.PDF',
            title: 'GoodWe:2025年度年次報告書(PDF、中国語)',
            description: 'static.cninfo.com.cn',
          },
          {
            url: 'https://static.cninfo.com.cn/finalpage/2020-09-03/1208379338.PDF',
            title: '上海証券取引所:GoodWe上場通知、2020年9月3日(PDF、中国語)',
            description: 'static.cninfo.com.cn',
          },
          {
            url: 'https://en.goodwe.com/goodwe-secures-sp-tier-1-cleantech-status-for-second-consecutive-year-validating-financial-resilience-and-global-scale',
            title: 'GoodWe:S&P Global Tier 1のリリース、2026年8月18日(英語)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/goodwe-included-in-bloombergnef-tier-1-power-inverter-list-for-sixth-consecutive-quarter',
            title: 'GoodWe:BloombergNEF Tier 1のリリース、2026年9月1日(英語)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://www.pv-magazine.com/2026/01/05/huawei-sungrow-lead-wood-mackenzies-solar-inverter-market-ranking/',
            title: 'pv magazine:Wood Mackenzieのインバーターランキング、2026年1月5日(英語)',
            description: 'pv-magazine.com',
          },
          {
            url: 'https://www.woodmac.com/ja/press-releases/solar-inverter-ranking-h1-2025/',
            title: 'Wood Mackenzie:2025年上期インバーターランキングのリリース',
            description: 'woodmac.com',
          },
          {
            url: 'https://www.saurenergy.com/solar-energy-news/sungrow-goodwe-hoymiles-and-solis-among-wood-mackenzies-top-10-inverter-brands-12026798',
            title: 'Saur Energy:Wood Mackenzie 2026年ランキング、2026年6月11日(英語)',
            description: 'saurenergy.com',
          },
          {
            url: 'https://taiyangnews.info/storage/goodwe-snec-2026-esa-balcony-pv-residential-ci',
            title: 'TaiyangNews:SNEC 2026のGoodWe、2026年6月10日(英語)',
            description: 'taiyangnews.info',
          },
          {
            url: 'https://www.vde.com/de/fnn/themen/tar/tar-niederspannung/erzeugungsanlagen-am-niederspannungsnetz-vde-ar-n-4105-2026',
            title: 'VDE FNN:VDE-AR-N 4105:2026-03(ドイツ語)',
            description: 'vde.com',
          },
          {
            url: 'https://www.vde.com/de/fnn/themen/tar/tar-mittelspannung-vde-ar-n-4110',
            title: 'VDE FNN:VDE-AR-N 4110(ドイツ語)',
            description: 'vde.com',
          },
          {
            url: 'https://en.pvbm.com/resources/reseller-network',
            title: 'PVBM:販売店ネットワーク(英語ページ)',
            description: 'en.pvbm.com',
          },
          {
            url: 'https://de.pvbm.com/resources/reseller-network',
            title: 'PVBM:販売店ネットワーク(ドイツ語ページ)',
            description: 'de.pvbm.com',
          },
          {
            url: 'https://www.verbraucherzentrale-niedersachsen.de/wissen/vertraege-reklamation/kundenrechte/photovoltaikanlagen-anbieter-priwatt-gmbh-muss-vorlaeufige-insolvenz-anmelden-120356',
            title: 'Verbraucherzentrale Niedersachsen:Priwatt GmbHの倒産(ドイツ語)',
            description: 'verbraucherzentrale-niedersachsen.de',
          },
          {
            url: 'https://www.pv-magazine.de/2026/11/24/insolvenzverwalter-verkauft-lagerbestand-von-priwatt/',
            title: 'pv magazine Deutschland:Priwatt在庫の売却、2026年11月24日(ドイツ語)',
            description: 'pv-magazine.de',
          },
          {
            url: 'https://priwatt.de/blog/goodwe-speicher-esa-athena-mit-hybrid-wechselrichter/',
            title: 'priwatt:GoodWe ESA Athenaのブログ(ドイツ語)',
            description: 'priwatt.de',
          },
        ],
      },
    },
  },
  zh: {
    theme: 'Balcony Solar Money Pages',
    heroImage: '/images/goodwe-balcony-solar-overview-hero-zh.webp',
    title: 'GoodWe公司简介:来历、控股股东与阳台储能产品',
    seoTitle: 'GoodWe公司简介:来历、控股股东与阳台储能产品',
    metaDescription: 'GoodWe来自哪里、由谁控制、为阳台提供什么产品?苏州总部、上海上市、ESA Athena储能和Suncake套件,并附资料来源和读取日期。',
    publishDate: '2026-07-19',
    dateModified: '2026-12-23',
    audience: '想把GoodWe当作公司和制造商来了解的读者,而不是做购买比较',
    intro: '根据GoodWe自己的页面和2025年年度报告(读取于2026年12月23日),GoodWe是一家2010年成立的中国公司,生产逆变器和电池,也包括阳台产品。本简介说明它来自哪里、由谁控制、ESA Athena型号如何标注,以及排名和认证怎么说。PromptQuorum没有测试任何GoodWe产品。',
    leadAnswerBlock: '**根据GoodWe页面和2025年年度报告(读取于2026年12月23日),GoodWe成立于2010年,总部位于中国苏州,2020年起在上海上市,提供阳台储能和Suncake套件。PromptQuorum没有测试这些产品。**',
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        title: '核心要点',
        items: [
          '根据GoodWe的发展历程页面和上海证券交易所上市公告(读取于2026年12月23日),GoodWe成立于2010年(2025年年度报告称为2010年11月),注册地址在中国苏州高新区,自2020年9月4日起在上海证券交易所科创板上市(股票代码688390)。',
          '根据2026年4月29日发布的2025年年度报告,董事长兼总经理黄敏直接持有GoodWe 30.77%的股份,连同员工持股平台共控制33.00%;报告称他是控股股东和实际控制人。',
          '根据发展历程页面,GoodWe于2017年建成广德制造基地,2018年在德国设立欧洲总部,2024年在越南开设首家海外工厂。PromptQuorum没有查到某款阳台产品具体在哪个基地生产。',
          'GoodWe将ESA-Athena系列(0.8 kW逆变器,1.92 kWh,可扩展到9.6 kWh)和较新的ESA Athena S3(0.8 kW或3 kW,3–15 kWh)列为阳台储能;不同来源的叫法不一致,购买前请核对具体型号的数据手册。',
          '据pv magazine(2026年1月5日)报道,Wood Mackenzie在2025年上半年逆变器排名中将GoodWe列为第六;Saur Energy(2026年6月11日)称其进入2026年排名前五。GoodWe还公布了S&P Global(2026年)和BloombergNEF(2026年第三季度)的Tier 1名单。这些评价针对其逆变器业务,而非阳台产品。',
          'GoodWe的ESA-Athena页面提到TÜV Rheinland,没有提到VDE-AR-N 4105;PVBM的常见问题提到CE和VDE 4110。PromptQuorum没有读取任何证书,请向卖家询问您所在国家适用的并网证书。',
        ],
      },
      snapshot: {
        title: 'GoodWe:来历与控股情况概览',
        content: '根据上海证券交易所2020年9月3日的上市公告(读取于2026年12月23日),当时名为江苏固德威电源科技(Jiangsu GoodWe Power Supply Technology)的公司股票于2020年9月4日在科创板开始交易,股票代码688390。2025年年度报告将公司名称写为固德威技术股份有限公司(GoodWe Technologies Co., Ltd.),注册地址为苏州高新区紫金路90号。报告称,自2010年11月起担任董事长兼总经理的黄敏直接持股30.77%,连同员工持股平台共控制33.00%,并列出了广德(中国)和越南的生产销售子公司,以及一家德国子公司。GoodWe网站设有“PV Building Material”产品线,独立的PVBM网站自称“GoodWe PVBM Solutions”;两者的法律关系,PromptQuorum没有通过商业登记核实。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '根据年度报告和交易所公告(读取于2026年12月23日),GoodWe是总部位于苏州的逆变器和电池制造商,2010年成立,2020年起在上海上市,其董事长是控股股东。',
          },
          {
            type: 'plain-terms',
            text: 'GoodWe来自中国,是上市公司,并在自己的报告中点明了控股股东;PromptQuorum读取了这些文件,没有测试产品。',
          },
        ],
      },
      timeline: {
        title: 'GoodWe发展历程',
        content: '以下日期来自GoodWe的发展历程页面、上海证券交易所公告、GoodWe新闻稿、行业媒体和PVBM网站,均读取于2026年12月23日。',
        items: [
          '2010年11月:GoodWe成立;据2025年年度报告,黄敏于2010年11月创办公司,此后一直担任董事长兼总经理(发展历程页面记为2010年;2025年年度报告)。',
          '2017年:广德制造基地(GoodWe发展历程页面)。',
          '2018年:德国GoodWe Europe欧洲总部(GoodWe发展历程页面)。',
          '2020年9月4日:在上海科创板开始交易;同年成立GoodWe Japan(交易所公告;发展历程页面)。',
          '2024年:越南首家海外工厂和新的全球总部(GoodWe发展历程页面)。',
          '2026年6月10日:TaiyangNews报道GoodWe在SNEC 2026展示ESA Athena阳台储能。',
          '2026年6月26日:PVBM为Intersolar Europe 2026发布ESA Athena S3(PVBM新闻)。',
          '2026年8月18日和9月1日:GoodWe宣布入选S&P Global和BloombergNEF的Tier 1名单(GoodWe新闻稿)。',
        ],
      },
      lineup: {
        title: 'ESA Athena的型号与规格',
        content: 'GoodWe页面描述了两代ESA Athena。ESA-Athena系列(型号GW0.8/1.9-ESA-PS-G10)标注为0.8 kW单相阳台一体机,电池1.92 kWh(可扩展到9.6 kWh),四路MPPT输入,光伏输入最高2,400 W,离网输出1,500 W,重26 kg,防护等级IP65,质保10年。ESA Athena S3标注为“0.8kW/3kW”,3–15 kWh,四路MPPT,无风扇设计,噪声低于20 dB,支持两种模式的即插即用安装;据PVBM的常见问题,其备用输出为3,000 W,初代Athena为1,500 W。TaiyangNews(2026年6月10日)用“ESA Athena S3”这一名称描述与GoodWe页面中1.92 kWh系列相符的数据,而PVBM和priwatt把那款设备称为“S2”;因此PromptQuorum认为命名并不统一,购买前请核对数据手册和型号代码。PromptQuorum没有测试这两款产品。',
      },
      position: {
        title: 'GoodWe在阳台光伏市场中的位置',
        content: '根据自己的页面,GoodWe为家庭、企业和大型项目制造逆变器,并把阳台产品(ESA Athena储能、Suncake套件,标注200 W,含光伏组件和微型逆变器)列在其中。按PromptQuorum的划分,阳台光伏供应链分为三层:组件制造商、逆变器和电池制造商,以及把二者组合成消费品的套件销售商。依据GoodWe自己的页面,PromptQuorum把它归入中间的逆变器和电池制造商层,Hoymiles、Deye、APsystems、Enphase和Growatt在各自的简介中也被归入同一层;Anker SOLIX、EcoFlow和Zendure等店铺品牌则以自有品牌销售完整套件。PVBM经销商网络页面列出SolarV、Priwatt和Enerunity GmbH(英文页面),并在德文页面另列WEECOO GmbH,均为分销伙伴,priwatt在博客中介绍了ESA Athena。Verbraucherzentrale Niedersachsen和pv magazine Deutschland(2026年11月24日)报道了针对Priwatt GmbH的破产程序(据pv magazine Deutschland,2026年10月底开始)以及管理人出售库存,因此仅凭经销商页面上有商品,不能说明订单或保修能够得到处理。GoodWe的联系页面列出了日本(东京中央区)和韩国(首尔瑞草区)的办公室。',
      },
      ranking: {
        title: '排名与Tier 1名单',
        content: 'pv magazine在2026年1月5日报道,Wood Mackenzie在2025年上半年逆变器排名中把GoodWe列为第六,排在华为、阳光电源、SMA、Fronius和锦浪科技之后。Wood Mackenzie表示,该排名涵盖23家制造商,依据八项标准评分。Saur Energy(2026年6月11日)称,GoodWe和Enphase位列2026年排名前五。GoodWe还表示,S&P Global Energy将其列为2026报告年度的Tier 1光伏逆变器供应商(连续第二年,2026年8月18日),BloombergNEF将其列入2026年第三季度Tier 1逆变器名单(2026年9月1日)。PromptQuorum把这些视为对GoodWe整体逆变器业务的评价,而不是对阳台产品的测试或质量结论。',
      },
      certification: {
        title: '认证说明',
        content: 'GoodWe的ESA-Athena页面称该系统获得TÜV Rheinland认证并符合欧洲安全标准;页面没有提到VDE-AR-N 4105(读取于2026年12月23日)。PVBM的常见问题称,Suncake和微储能单元符合欧盟主要的安全与并网标准,“如CE和VDE 4110”。VDE FNN将VDE-AR-N 4105:2026-03描述为发电设备接入低压电网的德国国家标准,将VDE-AR-N 4110描述为中压电网的技术接入规则。PromptQuorum没有读取这些产品的任何证书。购买前,请向卖家询问您所在国家适用的并网证书。',
        callouts: [
          {
            type: 'note',
            text: '并网、登记和认证规则因国家、地区和电网公司而异;本简介不构成法律或电气方面的建议。请咨询您的电网公司或有资质的电工。',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'GoodWe是什么公司?',
            a: '根据GoodWe的页面和年度报告(读取于2026年12月23日),GoodWe是2010年在中国成立的逆变器和储能电池制造商,自2020年9月4日起在上海证券交易所科创板上市。其阳台产品包括ESA Athena储能和Suncake套件。PromptQuorum没有测试这些产品。',
          },
          {
            q: 'GoodWe来自哪里,在哪里生产?',
            a: '根据GoodWe的发展历程页面和年度报告(读取于2026年12月23日),GoodWe来自中国:2010年成立,注册地址在苏州高新区,2020年起在上海上市。发展历程提到广德工厂(2017年)和越南首家海外工厂(2024年)。PromptQuorum没有查到某款阳台产品具体在哪个基地生产。',
          },
          {
            q: 'GoodWe归谁所有?',
            a: '根据2025年年度报告(2026年4月29日发布),GoodWe是上市公司,董事长兼总经理黄敏直接持股30.77%,连同员工持股平台共控制33.00%;报告称他是控股股东。持股会变化,请查看最新的交易所披露文件。',
          },
          {
            q: 'PVBM是什么,与GoodWe是什么关系?',
            a: '根据PVBM网站,PVBM是Photovoltaic Building Materials的缩写,并自称“GoodWe PVBM Solutions”;GoodWe在自己的网站上列有“PV Building Material”产品线和Suncake套件(读取于2026年12月23日)。两者的法律关系,PromptQuorum没有通过商业登记核实。',
          },
          {
            q: 'ESA-Athena系列与ESA Athena S3有什么区别?',
            a: 'GoodWe把ESA-Athena系列列为0.8 kW、1.92 kWh(可扩展到9.6 kWh),把ESA Athena S3列为0.8 kW或3 kW、3–15 kWh。TaiyangNews用S3的名称描述1.92 kWh的数据,不同来源叫法不一,请核对数据手册上的型号代码。',
          },
          {
            q: 'GoodWe是像Anker SOLIX那样的阳台套件品牌吗?',
            a: '不是。根据自己的页面(读取于2026年12月23日),GoodWe主要是逆变器和电池制造商,此外还销售即插即用的Suncake套件和ESA Athena储能。Anker SOLIX、EcoFlow和Zendure则以自有品牌销售完整套件。PromptQuorum在本页没有比较产品线或价格。',
          },
          {
            q: 'priwatt商店销售GoodWe产品吗?',
            a: 'priwatt在博客中介绍了GoodWe ESA Athena,PVBM网站把Priwatt列为分销伙伴(读取于2026年12月23日)。Verbraucherzentrale Niedersachsen和pv magazine Deutschland报道了针对Priwatt GmbH的破产程序(据pv magazine Deutschland,2026年10月底开始);在依赖该商品页面之前,请先弄清楚由谁处理订单和保修。',
          },
          {
            q: 'GoodWe的排名如何?',
            a: 'pv magazine(2026年1月5日)报道Wood Mackenzie在2025年上半年将GoodWe列为第六;Saur Energy(2026年6月11日)称其在2026年进入前五。GoodWe公布了S&P Global(2026年)和BloombergNEF(2026年第三季度)的Tier 1名单。这些评价针对其整体逆变器业务,而非阳台产品。',
          },
          {
            q: 'ESA Athena有VDE认证吗?',
            a: 'GoodWe的ESA-Athena页面(读取于2026年12月23日)提到TÜV Rheinland,没有提到VDE-AR-N 4105;PVBM的常见问题提到CE和VDE 4110。PromptQuorum没有读取任何证书。请向卖家索取您所在国家适用的并网证书。',
          },
          {
            q: 'GoodWe何时成立,何时上市?',
            a: '根据GoodWe的发展历程页面,公司成立于2010年,2025年年度报告记为2010年11月;根据上海证券交易所公告,其股票自2020年9月4日起在科创板交易。',
          },
          {
            q: 'GoodWe在中国以外有办公室吗?',
            a: '根据GoodWe的发展历程和联系页面(读取于2026年12月23日),2018年在德国成立GoodWe Europe,2020年成立GoodWe Japan,并列出了东京(中央区)和首尔(瑞草区)的办公室。PromptQuorum没有实地走访。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        links: [
          {
            url: 'https://en.goodwe.com/company-profile',
            title: 'GoodWe:公司简介(英文)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/company-history',
            title: 'GoodWe:发展历程(英文)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/contact-us',
            title: 'GoodWe:联系方式与各地办公室(英文)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/esa-athena',
            title: 'GoodWe:ESA-Athena系列(英文)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/esa-athena-s3',
            title: 'GoodWe:ESA Athena S3(英文)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/suncake',
            title: 'GoodWe:Suncake(英文)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.pvbm.com/',
            title: 'GoodWe PVBM Solutions(英文)',
            description: 'en.pvbm.com',
          },
          {
            url: 'https://static.cninfo.com.cn/finalpage/2026-04-29/1225238488.PDF',
            title: 'GoodWe:2025年年度报告(PDF,中文)',
            description: 'static.cninfo.com.cn',
          },
          {
            url: 'https://static.cninfo.com.cn/finalpage/2020-09-03/1208379338.PDF',
            title: '上海证券交易所:GoodWe上市公告,2020年9月3日(PDF,中文)',
            description: 'static.cninfo.com.cn',
          },
          {
            url: 'https://en.goodwe.com/goodwe-secures-sp-tier-1-cleantech-status-for-second-consecutive-year-validating-financial-resilience-and-global-scale',
            title: 'GoodWe:S&P Global Tier 1新闻稿,2026年8月18日(英文)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/goodwe-included-in-bloombergnef-tier-1-power-inverter-list-for-sixth-consecutive-quarter',
            title: 'GoodWe:BloombergNEF Tier 1新闻稿,2026年9月1日(英文)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://www.pv-magazine.com/2026/01/05/huawei-sungrow-lead-wood-mackenzies-solar-inverter-market-ranking/',
            title: 'pv magazine:Wood Mackenzie逆变器排名,2026年1月5日(英文)',
            description: 'pv-magazine.com',
          },
          {
            url: 'https://www.woodmac.com/zh/press-releases/solar-inverter-ranking-h1-2025/',
            title: 'Wood Mackenzie:2025年上半年逆变器排名新闻稿',
            description: 'woodmac.com',
          },
          {
            url: 'https://www.saurenergy.com/solar-energy-news/sungrow-goodwe-hoymiles-and-solis-among-wood-mackenzies-top-10-inverter-brands-12026798',
            title: 'Saur Energy:Wood Mackenzie 2026年排名,2026年6月11日(英文)',
            description: 'saurenergy.com',
          },
          {
            url: 'https://taiyangnews.info/storage/goodwe-snec-2026-esa-balcony-pv-residential-ci',
            title: 'TaiyangNews:SNEC 2026上的GoodWe,2026年6月10日(英文)',
            description: 'taiyangnews.info',
          },
          {
            url: 'https://www.vde.com/de/fnn/themen/tar/tar-niederspannung/erzeugungsanlagen-am-niederspannungsnetz-vde-ar-n-4105-2026',
            title: 'VDE FNN:VDE-AR-N 4105:2026-03(德文)',
            description: 'vde.com',
          },
          {
            url: 'https://www.vde.com/de/fnn/themen/tar/tar-mittelspannung-vde-ar-n-4110',
            title: 'VDE FNN:VDE-AR-N 4110(德文)',
            description: 'vde.com',
          },
          {
            url: 'https://en.pvbm.com/resources/reseller-network',
            title: 'PVBM:经销商网络(英文页面)',
            description: 'en.pvbm.com',
          },
          {
            url: 'https://de.pvbm.com/resources/reseller-network',
            title: 'PVBM:经销商网络(德文页面)',
            description: 'de.pvbm.com',
          },
          {
            url: 'https://www.verbraucherzentrale-niedersachsen.de/wissen/vertraege-reklamation/kundenrechte/photovoltaikanlagen-anbieter-priwatt-gmbh-muss-vorlaeufige-insolvenz-anmelden-120356',
            title: 'Verbraucherzentrale Niedersachsen:Priwatt GmbH破产(德文)',
            description: 'verbraucherzentrale-niedersachsen.de',
          },
          {
            url: 'https://www.pv-magazine.de/2026/11/24/insolvenzverwalter-verkauft-lagerbestand-von-priwatt/',
            title: 'pv magazine Deutschland:Priwatt库存出售,2026年11月24日(德文)',
            description: 'pv-magazine.de',
          },
          {
            url: 'https://priwatt.de/blog/goodwe-speicher-esa-athena-mit-hybrid-wechselrichter/',
            title: 'priwatt:GoodWe ESA Athena博客(德文)',
            description: 'priwatt.de',
          },
        ],
      },
    },
  },
  es: {
    theme: 'Balcony Solar Money Pages',
    heroImage: '/images/goodwe-balcony-solar-overview-hero-es.webp',
    title: 'GoodWe: origen, propietario y almacenamiento para balcón',
    seoTitle: 'GoodWe: origen, propietario y productos solares de balcón',
    metaDescription: 'De dónde es GoodWe, quién lo controla y qué ofrece para balcones: sede en Suzhou, cotización en Shanghái, almacenamiento ESA Athena y kit Suncake.',
    publishDate: '2026-07-19',
    dateModified: '2026-12-23',
    audience: 'Lectores que investigan a GoodWe como empresa y fabricante, sin buscar comparar productos para comprar',
    intro: 'Según las páginas de GoodWe y su informe anual de 2025 (leídos el 23 de diciembre de 2026), GoodWe es una empresa china, fundada en 2010, que fabrica inversores y baterías, también para balcones. Este perfil explica de dónde procede, quién la controla, cómo se describen los modelos ESA Athena y qué dicen los rankings y los certificados. PromptQuorum no probó ningún producto de GoodWe.',
    leadAnswerBlock: '**Según las páginas de GoodWe y su informe anual de 2025 (leídos el 23 de diciembre de 2026), GoodWe procede de China: fundada en 2010, con sede en Suzhou, cotiza en Shanghái desde 2020 y ofrece almacenamiento para balcón y el kit Suncake. PromptQuorum no los probó.**',
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        title: 'GoodWe: datos clave',
        items: [
          'Según la página de historia de GoodWe y el aviso de cotización de la Bolsa de Shanghái (leídos el 23 de diciembre de 2026), GoodWe se fundó en 2010 (en noviembre de 2010 según su informe anual de 2025), tiene su domicilio en el Suzhou New District, en China, y cotiza en el STAR Market de Shanghái desde el 4 de septiembre de 2020 (código 688390).',
          'Según su informe anual de 2025, publicado el 29 de abril de 2026, el presidente y director general Huang Min posee directamente el 30,77 % de GoodWe y controla el 33,00 % junto con un vehículo de participación de empleados; el informe lo describe como accionista de control y controlador real.',
          'Según la página de historia, GoodWe abrió una base de fabricación en Guangde en 2017, una sede europea en Alemania en 2018 y su primera fábrica en el extranjero, en Vietnam, en 2024. PromptQuorum no encontró en qué planta se fabrica un producto concreto para balcón.',
          'GoodWe presenta la serie ESA-Athena (inversor de 0,8 kW, 1,92 kWh, ampliable a 9,6 kWh) y el más reciente ESA Athena S3 (0,8 kW o 3 kW, 3–15 kWh) como almacenamiento para balcón; las fuentes los nombran de forma distinta, así que revisa la ficha técnica del modelo exacto.',
          'Según pv magazine (5 de enero de 2026), Wood Mackenzie colocó a GoodWe en sexto lugar de su ranking de inversores del primer semestre de 2025; Saur Energy (11 de junio de 2026) lo sitúa entre los cinco primeros del ranking de 2026. GoodWe también comunica listados Tier 1 de S&P Global (2026) y BloombergNEF (tercer trimestre de 2026). Valoran su negocio de inversores, no los productos de balcón.',
          'La página ESA-Athena de GoodWe cita a TÜV Rheinland y no menciona VDE-AR-N 4105; una FAQ de PVBM cita CE y VDE 4110. PromptQuorum no leyó ningún certificado: pregunta al vendedor qué certificado de conexión a red se aplica en tu país.',
        ],
      },
      snapshot: {
        title: 'GoodWe: origen y propiedad de un vistazo',
        content: 'Según el aviso de cotización de la Bolsa de Shanghái del 3 de septiembre de 2020 (leído el 23 de diciembre de 2026), las acciones de la entonces Jiangsu GoodWe Power Supply Technology empezaron a negociarse en el STAR Market el 4 de septiembre de 2020 con el código 688390. El informe anual de 2025 llama a la empresa GoodWe Technologies Co., Ltd. y da como domicilio Zijin Road 90, en el Suzhou New District. Indica que Huang Min, presidente y director general desde noviembre de 2010, posee directamente el 30,77 % y controla el 33,00 % con un vehículo de participación de empleados, y enumera filiales de producción y venta en Guangde (China) y en Vietnam, además de una filial en Alemania. El sitio de GoodWe muestra una línea «PV Building Material», y el sitio aparte de PVBM se presenta como «GoodWe PVBM Solutions»; PromptQuorum no consultó registros mercantiles sobre la relación jurídica entre ambos.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Según el informe anual y el aviso bursátil (leídos el 23 de diciembre de 2026), GoodWe es un fabricante de inversores y baterías con sede en Suzhou, fundado en 2010 y cotizado en Shanghái desde 2020, cuyo presidente es el accionista de control.',
          },
          {
            type: 'plain-terms',
            text: 'GoodWe procede de China, cotiza en bolsa y nombra en su propio informe a un accionista de control; PromptQuorum leyó los documentos y no probó los productos.',
          },
        ],
      },
      timeline: {
        title: 'GoodWe en el tiempo',
        content: 'Las fechas siguientes proceden de la página de historia de GoodWe, el aviso de la Bolsa de Shanghái, comunicados de GoodWe, prensa especializada y el sitio de PVBM, todos leídos el 23 de diciembre de 2026.',
        items: [
          'Noviembre de 2010: se funda GoodWe; según el informe anual de 2025, Huang Min puso en marcha la empresa en noviembre de 2010 y es desde entonces presidente y director general (la página de historia indica 2010; informe anual de 2025).',
          '2017: base de fabricación en Guangde (página de historia de GoodWe).',
          '2018: sede europea GoodWe Europe en Alemania (página de historia de GoodWe).',
          '4 de septiembre de 2020: comienza la cotización en el STAR Market de Shanghái; en 2020 también se crea GoodWe Japan (aviso bursátil; página de historia).',
          '2024: primera fábrica en el extranjero, en Vietnam, y nueva sede global (página de historia de GoodWe).',
          '10 de junio de 2026: TaiyangNews informa de que GoodWe presenta su almacenamiento de balcón ESA Athena en SNEC 2026.',
          '26 de junio de 2026: PVBM anuncia el ESA Athena S3 para Intersolar Europe 2026 (noticia de PVBM).',
          '18 de agosto de 2026 y 1 de septiembre de 2026: GoodWe anuncia sus listados Tier 1 de S&P Global y BloombergNEF (comunicados de GoodWe).',
        ],
      },
      lineup: {
        title: 'ESA Athena: modelos y especificaciones',
        content: 'Las páginas de GoodWe describen dos generaciones del ESA Athena. La serie ESA-Athena (código de modelo GW0.8/1.9-ESA-PS-G10) figura como un todo en uno monofásico para balcón de 0,8 kW con batería de 1,92 kWh, ampliable a 9,6 kWh, cuatro entradas MPPT para hasta 2.400 W de fotovoltaica, salida aislada de 1.500 W, 26 kg, IP65 y 10 años de garantía. El ESA Athena S3 figura como «0.8kW/3kW», 3–15 kWh, con cuatro entradas MPPT, diseño sin ventilador por debajo de 20 dB e instalación plug-and-play en dos modos; según una FAQ de PVBM, su salida de respaldo llega a 3.000 W frente a 1.500 W del Athena original. TaiyangNews (10 de junio de 2026) usa el nombre «ESA Athena S3» para cifras que coinciden con la serie de 1,92 kWh de la página de GoodWe, y PVBM y priwatt llaman «S2» a ese equipo; por eso PromptQuorum considera que los nombres no son uniformes: revisa la ficha técnica y el código del modelo antes de comprar. PromptQuorum no probó ninguno de los dos modelos.',
      },
      position: {
        title: 'Dónde se sitúa GoodWe en el mercado de solar de balcón',
        content: 'Según sus propias páginas, GoodWe fabrica inversores para hogares, empresas y grandes proyectos y incluye entre ellos productos de balcón (almacenamiento ESA Athena y el kit Suncake, indicado con 200 W y con paneles fotovoltaicos y microinversores). Según la clasificación de PromptQuorum, la cadena de suministro de la energía solar de balcón tiene tres capas: fabricantes de paneles, fabricantes de inversores y baterías, y vendedores de kits que unen ambos en un producto de consumo. Según las propias páginas de GoodWe, PromptQuorum lo sitúa en la capa intermedia, igual que a Hoymiles, Deye, APsystems, Enphase y Growatt en sus perfiles; marcas de tienda como Anker SOLIX, EcoFlow y Zendure venden kits completos con su propio nombre. Las páginas de la red de distribuidores de PVBM nombran a SolarV, Priwatt y Enerunity GmbH (página en inglés) y, además, a WEECOO GmbH (página en alemán) como socios de distribución, y priwatt describe el ESA Athena en una entrada de blog. Verbraucherzentrale Niedersachsen y pv magazine Deutschland (24 de noviembre de 2026) informan de un procedimiento de insolvencia contra Priwatt GmbH (abierto a finales de octubre de 2026, según pv magazine Deutschland) y de la venta de su stock por el administrador, así que un listado en una tienda no demuestra por sí solo que un pedido o una garantía se tramiten. Las páginas de contacto de GoodWe indican oficinas en Japón (Chuo-ku, Tokio) y Corea del Sur (Seocho-gu, Seúl).',
      },
      ranking: {
        title: 'Rankings y listados Tier 1',
        content: 'pv magazine informó el 5 de enero de 2026 de que Wood Mackenzie colocó a GoodWe en sexto lugar de su ranking de inversores del primer semestre de 2025, tras Huawei, Sungrow, SMA, Fronius y Ginlong/Solis. Según Wood Mackenzie, el ranking abarca 23 fabricantes valorados con ocho criterios. Saur Energy (11 de junio de 2026) cita a GoodWe y Enphase entre los cinco primeros del ranking de 2026. GoodWe también afirma que S&P Global Energy lo nombró proveedor Tier 1 de inversores fotovoltaicos para el ejercicio 2026 (segundo año consecutivo, 18 de agosto de 2026) y que BloombergNEF lo incluyó en su lista Tier 1 de inversores del tercer trimestre de 2026 (1 de septiembre de 2026). PromptQuorum lo entiende como valoraciones del negocio de inversores de GoodWe en conjunto, no como pruebas de productos de balcón ni medida de su calidad.',
      },
      certification: {
        title: 'Nota sobre certificación',
        content: 'La página ESA-Athena de GoodWe indica que el sistema está certificado por TÜV Rheinland y cumple normas europeas de seguridad; no menciona VDE-AR-N 4105 (leído el 23 de diciembre de 2026). Una FAQ de PVBM afirma que Suncake y la unidad de microalmacenamiento cumplen normas clave de seguridad y conexión a red de la UE, «como CE y VDE 4110». VDE FNN describe VDE-AR-N 4105:2026-03 como la norma nacional alemana para conectar instalaciones de generación a la red de baja tensión y VDE-AR-N 4110 como la regla técnica de conexión a la red de media tensión. PromptQuorum no leyó ningún certificado de estos productos. Antes de comprar, pregunta al vendedor qué certificado de conexión a red se aplica en tu país.',
        callouts: [
          {
            type: 'note',
            text: 'Las reglas de conexión a red, registro y certificación varían según el país, la región y la distribuidora; este perfil no es asesoramiento jurídico ni eléctrico. Consulta con tu distribuidora o con un electricista cualificado.',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué es GoodWe?',
            a: 'Según las páginas y el informe anual de GoodWe (leídos el 23 de diciembre de 2026), GoodWe es un fabricante de inversores y almacenamiento con baterías, fundado en 2010 en China y cotizado en el STAR Market de Shanghái desde el 4 de septiembre de 2020. Sus productos de balcón incluyen el almacenamiento ESA Athena y el kit Suncake. PromptQuorum no los probó.',
          },
          {
            q: '¿De dónde es GoodWe y dónde se fabrica?',
            a: 'Según la página de historia y el informe anual de GoodWe (leídos el 23 de diciembre de 2026), GoodWe procede de China: fundada en 2010, domicilio en el Suzhou New District y cotizada en Shanghái desde 2020. La historia cita una planta en Guangde (2017) y una primera fábrica en el extranjero, en Vietnam (2024). PromptQuorum no encontró en qué planta se fabrica un producto concreto para balcón.',
          },
          {
            q: '¿Quién es el propietario de GoodWe?',
            a: 'Según su informe anual de 2025 (publicado el 29 de abril de 2026), GoodWe es una empresa cotizada cuyo presidente y director general, Huang Min, posee directamente el 30,77 % y controla el 33,00 % con un vehículo de participación de empleados; el informe lo describe como accionista de control. Las participaciones cambian, así que consulta el último documento presentado a la bolsa.',
          },
          {
            q: '¿Qué es PVBM y qué relación tiene con GoodWe?',
            a: 'Según el sitio de PVBM, PVBM significa Photovoltaic Building Materials y se presenta como «GoodWe PVBM Solutions»; GoodWe muestra en su propio sitio una línea «PV Building Material» y el kit Suncake (leídos el 23 de diciembre de 2026). PromptQuorum no consultó registros mercantiles sobre la relación jurídica.',
          },
          {
            q: '¿Qué diferencia hay entre la serie ESA-Athena y el ESA Athena S3?',
            a: 'GoodWe presenta la serie ESA-Athena como un equipo de 0,8 kW con 1,92 kWh, ampliable a 9,6 kWh, y el ESA Athena S3 como un equipo de 0,8 kW o 3 kW con 3–15 kWh. TaiyangNews usa el nombre S3 para las cifras de 1,92 kWh, de modo que los nombres varían según la fuente; revisa el código del modelo en la ficha técnica.',
          },
          {
            q: '¿Es GoodWe una marca de kits de balcón como Anker SOLIX?',
            a: 'No. Según sus propias páginas (leídas el 23 de diciembre de 2026), GoodWe es sobre todo un fabricante de inversores y baterías que también vende el kit plug-and-play Suncake y el almacenamiento ESA Athena. Anker SOLIX, EcoFlow y Zendure venden kits completos con su propia marca. PromptQuorum no comparó gamas ni precios en esta página.',
          },
          {
            q: '¿Vende la tienda priwatt productos de GoodWe?',
            a: 'priwatt describe el GoodWe ESA Athena en una entrada de blog, y el sitio de PVBM nombra a Priwatt como socio de distribución (leídos el 23 de diciembre de 2026). Verbraucherzentrale Niedersachsen y pv magazine Deutschland informan de un procedimiento de insolvencia contra Priwatt GmbH (abierto a finales de octubre de 2026, según pv magazine Deutschland); averigua quién gestiona pedidos y garantía antes de fiarte de ese listado.',
          },
          {
            q: '¿Cómo está clasificado GoodWe?',
            a: 'pv magazine (5 de enero de 2026) informa de que Wood Mackenzie lo colocó en sexto lugar en el primer semestre de 2025; Saur Energy (11 de junio de 2026) indica un puesto entre los cinco primeros en 2026. GoodWe comunica listados Tier 1 de S&P Global (2026) y BloombergNEF (tercer trimestre de 2026). Valoran su negocio de inversores en conjunto, no sus productos de balcón.',
          },
          {
            q: '¿Tiene el ESA Athena certificación VDE?',
            a: 'La página ESA-Athena de GoodWe (leída el 23 de diciembre de 2026) cita a TÜV Rheinland y no menciona VDE-AR-N 4105; una FAQ de PVBM cita CE y VDE 4110. PromptQuorum no leyó ningún certificado. Pide al vendedor el certificado de conexión a red que se aplique en tu país.',
          },
          {
            q: '¿Cuándo se fundó GoodWe y cuándo salió a bolsa?',
            a: 'Según la página de historia de GoodWe, la empresa se fundó en 2010, y el informe anual de 2025 sitúa el inicio en noviembre de 2010; según el aviso de la Bolsa de Shanghái, sus acciones empezaron a negociarse en el STAR Market el 4 de septiembre de 2020.',
          },
          {
            q: '¿Tiene GoodWe oficinas fuera de China?',
            a: 'Según las páginas de historia y contacto de GoodWe (leídas el 23 de diciembre de 2026), GoodWe Europe se creó en Alemania en 2018 y GoodWe Japan en 2020; figuran oficinas en Tokio (Chuo-ku) y Seúl (Seocho-gu). PromptQuorum no las visitó.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        links: [
          {
            url: 'https://es.goodwe.com/company-profile',
            title: 'GoodWe: perfil de la empresa',
            description: 'es.goodwe.com',
          },
          {
            url: 'https://es.goodwe.com/company-history',
            title: 'GoodWe: historia',
            description: 'es.goodwe.com',
          },
          {
            url: 'https://es.goodwe.com/contact-us',
            title: 'GoodWe: contacto y oficinas regionales',
            description: 'es.goodwe.com',
          },
          {
            url: 'https://es.goodwe.com/esa-athena',
            title: 'GoodWe: serie ESA-Athena',
            description: 'es.goodwe.com',
          },
          {
            url: 'https://es.goodwe.com/esa-athena-s3',
            title: 'GoodWe: ESA Athena S3',
            description: 'es.goodwe.com',
          },
          {
            url: 'https://es.goodwe.com/suncake',
            title: 'GoodWe: Suncake',
            description: 'es.goodwe.com',
          },
          {
            url: 'https://es.pvbm.com/',
            title: 'GoodWe PVBM Solutions',
            description: 'es.pvbm.com',
          },
          {
            url: 'https://static.cninfo.com.cn/finalpage/2026-04-29/1225238488.PDF',
            title: 'GoodWe: informe anual de 2025 (PDF, chino)',
            description: 'static.cninfo.com.cn',
          },
          {
            url: 'https://static.cninfo.com.cn/finalpage/2020-09-03/1208379338.PDF',
            title: 'Bolsa de Shanghái: aviso de cotización de GoodWe del 3 de septiembre de 2020 (PDF, chino)',
            description: 'static.cninfo.com.cn',
          },
          {
            url: 'https://en.goodwe.com/goodwe-secures-sp-tier-1-cleantech-status-for-second-consecutive-year-validating-financial-resilience-and-global-scale',
            title: 'GoodWe: comunicado sobre el Tier 1 de S&P Global, 18 de agosto de 2026 (inglés)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/goodwe-included-in-bloombergnef-tier-1-power-inverter-list-for-sixth-consecutive-quarter',
            title: 'GoodWe: comunicado sobre el Tier 1 de BloombergNEF, 1 de septiembre de 2026 (inglés)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://www.pv-magazine.com/2026/01/05/huawei-sungrow-lead-wood-mackenzies-solar-inverter-market-ranking/',
            title: 'pv magazine: ranking de inversores de Wood Mackenzie, 5 de enero de 2026 (inglés)',
            description: 'pv-magazine.com',
          },
          {
            url: 'https://www.woodmac.com/es/press-releases/solar-inverter-ranking-h1-2025/',
            title: 'Wood Mackenzie: comunicado del ranking de inversores H1 2025',
            description: 'woodmac.com',
          },
          {
            url: 'https://www.saurenergy.com/solar-energy-news/sungrow-goodwe-hoymiles-and-solis-among-wood-mackenzies-top-10-inverter-brands-12026798',
            title: 'Saur Energy: ranking de Wood Mackenzie 2026, 11 de junio de 2026 (inglés)',
            description: 'saurenergy.com',
          },
          {
            url: 'https://taiyangnews.info/storage/goodwe-snec-2026-esa-balcony-pv-residential-ci',
            title: 'TaiyangNews: GoodWe en SNEC 2026, 10 de junio de 2026 (inglés)',
            description: 'taiyangnews.info',
          },
          {
            url: 'https://www.vde.com/de/fnn/themen/tar/tar-niederspannung/erzeugungsanlagen-am-niederspannungsnetz-vde-ar-n-4105-2026',
            title: 'VDE FNN: VDE-AR-N 4105:2026-03 (alemán)',
            description: 'vde.com',
          },
          {
            url: 'https://www.vde.com/de/fnn/themen/tar/tar-mittelspannung-vde-ar-n-4110',
            title: 'VDE FNN: VDE-AR-N 4110 (alemán)',
            description: 'vde.com',
          },
          {
            url: 'https://en.pvbm.com/resources/reseller-network',
            title: 'PVBM: red de distribuidores (página en inglés)',
            description: 'en.pvbm.com',
          },
          {
            url: 'https://de.pvbm.com/resources/reseller-network',
            title: 'PVBM: red de distribuidores (página en alemán)',
            description: 'de.pvbm.com',
          },
          {
            url: 'https://www.verbraucherzentrale-niedersachsen.de/wissen/vertraege-reklamation/kundenrechte/photovoltaikanlagen-anbieter-priwatt-gmbh-muss-vorlaeufige-insolvenz-anmelden-120356',
            title: 'Verbraucherzentrale Niedersachsen: insolvencia de Priwatt GmbH (alemán)',
            description: 'verbraucherzentrale-niedersachsen.de',
          },
          {
            url: 'https://www.pv-magazine.de/2026/11/24/insolvenzverwalter-verkauft-lagerbestand-von-priwatt/',
            title: 'pv magazine Deutschland: venta del stock de Priwatt, 24 de noviembre de 2026 (alemán)',
            description: 'pv-magazine.de',
          },
          {
            url: 'https://priwatt.de/blog/goodwe-speicher-esa-athena-mit-hybrid-wechselrichter/',
            title: 'priwatt: blog sobre el GoodWe ESA Athena (alemán)',
            description: 'priwatt.de',
          },
        ],
      },
    },
  },
  pt: {
    theme: 'Balcony Solar Money Pages',
    heroImage: '/images/goodwe-balcony-solar-overview-hero-pt.webp',
    title: 'GoodWe: origem, proprietário e armazenamento para varanda',
    seoTitle: 'GoodWe: origem, proprietário e produtos solares de varanda',
    metaDescription: 'De onde é a GoodWe, quem a controla e o que oferece para varandas: sede em Suzhou, listagem em Xangai, armazenamento ESA Athena e kit Suncake.',
    publishDate: '2026-07-19',
    dateModified: '2026-12-23',
    audience: 'Leitores que pesquisam a GoodWe como empresa e fabricante, sem buscar comparar produtos para comprar',
    intro: 'Segundo as páginas da GoodWe e seu relatório anual de 2025 (lidos em 23 de dezembro de 2026), a GoodWe é uma empresa chinesa, fundada em 2010, que fabrica inversores e baterias. Este perfil mostra a origem, o controle, os modelos ESA Athena e o que dizem rankings e certificados. A PromptQuorum não testou nenhum produto.',
    leadAnswerBlock: '**Segundo a GoodWe e seu relatório anual de 2025 (lidos em 23 de dezembro de 2026), a empresa vem da China: fundada em 2010, sediada em Suzhou, listada em Xangai desde 2020, com armazenamento para varanda e o kit Suncake. A PromptQuorum não os testou.**',
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        title: 'GoodWe: principais fatos',
        items: [
          'Segundo a página de história e o aviso da Bolsa de Xangai (lidos em 23 de dezembro de 2026), a GoodWe foi fundada em 2010 (em novembro de 2010, segundo seu relatório anual de 2025), tem endereço em Suzhou, na China, e é listada no STAR Market de Xangai desde 4 de setembro de 2020 (código 688390).',
          'Segundo seu relatório anual de 2025, publicado em 29 de abril de 2026, o presidente e diretor-geral Huang Min detém diretamente 30,77 % da GoodWe e controla 33,00 % junto com um veículo de participação de funcionários; o relatório o descreve como acionista controlador e controlador efetivo.',
          'Segundo a página de história, a GoodWe abriu uma base de fabricação em Guangde em 2017, uma sede europeia na Alemanha em 2018 e sua primeira fábrica no exterior, no Vietnã, em 2024. A PromptQuorum não encontrou em qual unidade um produto específico para varanda é fabricado.',
          'A GoodWe apresenta a série ESA-Athena (inversor de 0,8 kW, 1,92 kWh, expansível até 9,6 kWh) e o mais novo ESA Athena S3 (0,8 kW ou 3 kW, 3 a 15 kWh) como armazenamento para varanda; as fontes os nomeiam de formas diferentes, por isso confira a ficha técnica do modelo exato.',
          'Segundo a pv magazine (5 de janeiro de 2026), a Wood Mackenzie colocou a GoodWe em sexto lugar no ranking de inversores do primeiro semestre de 2025; a Saur Energy (11 de junho de 2026) a situa entre os cinco primeiros do ranking de 2026. A GoodWe também divulga listagens Tier 1 da S&P Global (2026) e da BloombergNEF (terceiro trimestre de 2026). Elas avaliam o negócio de inversores, não os produtos para varanda.',
          'A página ESA-Athena da GoodWe cita a TÜV Rheinland e não menciona a VDE-AR-N 4105; uma FAQ da PVBM cita CE e VDE 4110. A PromptQuorum não leu nenhum certificado: pergunte ao vendedor qual certificado de conexão à rede vale no seu país.',
        ],
      },
      snapshot: {
        title: 'GoodWe: origem e propriedade em resumo',
        content: 'Segundo o aviso de listagem da Bolsa de Xangai de 3 de setembro de 2020 (lido em 23 de dezembro de 2026), as ações da então Jiangsu GoodWe Power Supply Technology começaram a ser negociadas no STAR Market em 4 de setembro de 2020 com o código 688390. O relatório anual de 2025 chama a empresa de GoodWe Technologies Co., Ltd. e informa como endereço Zijin Road 90, no Suzhou New District. Ele diz que Huang Min, presidente e diretor-geral desde novembro de 2010, detém diretamente 30,77 % e controla 33,00 % com um veículo de participação de funcionários, e lista subsidiárias de produção e vendas em Guangde (China) e no Vietnã, além de uma subsidiária na Alemanha. O site da GoodWe mostra uma linha «PV Building Material», e o site separado da PVBM se apresenta como «GoodWe PVBM Solutions»; a PromptQuorum não consultou registros empresariais sobre a relação jurídica entre os dois.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Segundo o relatório anual e o aviso da bolsa (lidos em 23 de dezembro de 2026), a GoodWe é uma fabricante de inversores e baterias sediada em Suzhou, fundada em 2010 e listada em Xangai desde 2020, cujo presidente é o acionista controlador.',
          },
          {
            type: 'plain-terms',
            text: 'A GoodWe vem da China, tem capital aberto e nomeia no próprio relatório um acionista controlador; a PromptQuorum leu os documentos e não testou os produtos.',
          },
        ],
      },
      timeline: {
        title: 'GoodWe ao longo do tempo',
        content: 'As datas abaixo vêm da página de história da GoodWe, do aviso da Bolsa de Xangai, de comunicados da GoodWe, da imprensa especializada e do site da PVBM, todos lidos em 23 de dezembro de 2026.',
        items: [
          'Novembro de 2010: fundação da GoodWe; segundo o relatório anual de 2025, Huang Min iniciou a empresa em novembro de 2010 e é desde então presidente e diretor-geral (a página de história indica 2010; relatório anual de 2025).',
          '2017: base de fabricação em Guangde (página de história da GoodWe).',
          '2018: sede europeia GoodWe Europe na Alemanha (página de história da GoodWe).',
          '4 de setembro de 2020: início da negociação no STAR Market de Xangai; em 2020 também surge a GoodWe Japan (aviso da bolsa; página de história).',
          '2024: primeira fábrica no exterior, no Vietnã, e nova sede global (página de história da GoodWe).',
          '10 de junho de 2026: a TaiyangNews relata que a GoodWe apresenta seu armazenamento para varanda ESA Athena na SNEC 2026.',
          '26 de junho de 2026: a PVBM anuncia o ESA Athena S3 para a Intersolar Europe 2026 (notícia da PVBM).',
          '18 de agosto de 2026 e 1º de setembro de 2026: a GoodWe anuncia as listagens Tier 1 da S&P Global e da BloombergNEF (comunicados da GoodWe).',
        ],
      },
      lineup: {
        title: 'ESA Athena: modelos e especificações',
        content: 'As páginas da GoodWe descrevem duas gerações do ESA Athena. A série ESA-Athena (código do modelo GW0.8/1.9-ESA-PS-G10) é listada como um tudo-em-um monofásico para varanda de 0,8 kW com bateria de 1,92 kWh, expansível até 9,6 kWh, quatro entradas MPPT para até 2.400 W de fotovoltaico, saída off-grid de 1.500 W, 26 kg, IP65 e 10 anos de garantia. O ESA Athena S3 é listado como «0.8kW/3kW», 3 a 15 kWh, com quatro entradas MPPT, projeto sem ventilador abaixo de 20 dB e instalação plug-and-play em dois modos; segundo uma FAQ da PVBM, sua saída de backup chega a 3.000 W, contra 1.500 W do Athena original. A TaiyangNews (10 de junho de 2026) usa o nome «ESA Athena S3» para valores que correspondem à série de 1,92 kWh da página da GoodWe, e a PVBM e a priwatt chamam esse equipamento de «S2»; por isso a PromptQuorum considera a nomenclatura instável: confira a ficha técnica e o código do modelo antes de comprar. A PromptQuorum não testou nenhum dos dois modelos.',
      },
      position: {
        title: 'Onde a GoodWe se posiciona no mercado de solar de varanda',
        content: 'Segundo as próprias páginas, a GoodWe fabrica inversores para residências, empresas e grandes projetos e inclui entre eles produtos para varanda (armazenamento ESA Athena e o kit Suncake, indicado com 200 W e com painéis fotovoltaicos e microinversores). Na classificação da PromptQuorum, a cadeia de suprimentos de energia solar de varanda tem três camadas: fabricantes de painéis, fabricantes de inversores e baterias e vendedores de kits que unem os dois em um produto de consumo. Com base nas próprias páginas da GoodWe, a PromptQuorum a coloca na camada intermediária, assim como Hoymiles, Deye, APsystems, Enphase e Growatt em seus perfis; marcas de loja como Anker SOLIX, EcoFlow e Zendure vendem kits completos com o próprio nome. As páginas da rede de revendedores da PVBM citam SolarV, Priwatt e Enerunity GmbH (página em inglês) e também a WEECOO GmbH (página em alemão) como parceiros de distribuição, e a priwatt descreve o ESA Athena em um post de blog. A Verbraucherzentrale Niedersachsen e a pv magazine Deutschland (24 de novembro de 2026) relatam um processo de insolvência contra a Priwatt GmbH (aberto no fim de outubro de 2026, segundo a pv magazine Deutschland) e a venda de seu estoque pelo administrador; por isso, um anúncio em loja não mostra, por si só, que pedido ou garantia serão atendidos. As páginas de contato da GoodWe listam escritórios no Japão (Chuo-ku, Tóquio) e na Coreia do Sul (Seocho-gu, Seul).',
      },
      ranking: {
        title: 'Rankings e listagens Tier 1',
        content: 'A pv magazine relatou em 5 de janeiro de 2026 que a Wood Mackenzie colocou a GoodWe em sexto lugar no ranking de inversores do primeiro semestre de 2025, atrás de Huawei, Sungrow, SMA, Fronius e Ginlong/Solis. Segundo a Wood Mackenzie, o ranking abrange 23 fabricantes avaliados por oito critérios. A Saur Energy (11 de junho de 2026) cita GoodWe e Enphase entre os cinco primeiros do ranking de 2026. A GoodWe também afirma que a S&P Global Energy a nomeou fornecedora Tier 1 de inversores fotovoltaicos para o exercício de 2026 (segundo ano seguido, 18 de agosto de 2026) e que a BloombergNEF a incluiu na lista Tier 1 de inversores do terceiro trimestre de 2026 (1º de setembro de 2026). A PromptQuorum entende isso como avaliações do negócio de inversores da GoodWe como um todo, não como testes de produtos para varanda nem medida de sua qualidade.',
      },
      certification: {
        title: 'Nota sobre certificação',
        content: 'A página ESA-Athena da GoodWe informa que o sistema é certificado pela TÜV Rheinland e atende a normas europeias de segurança; ela não menciona a VDE-AR-N 4105 (lido em 23 de dezembro de 2026). Uma FAQ da PVBM afirma que o Suncake e a unidade de microarmazenamento atendem a normas centrais de segurança e conexão à rede da UE, «como CE e VDE 4110». A VDE FNN descreve a VDE-AR-N 4105:2026-03 como a norma nacional alemã para ligar usinas de geração à rede de baixa tensão e a VDE-AR-N 4110 como a regra técnica de conexão à rede de média tensão. A PromptQuorum não leu nenhum certificado desses produtos. Antes de comprar, pergunte ao vendedor qual certificado de conexão à rede vale no seu país.',
        callouts: [
          {
            type: 'note',
            text: 'As regras de conexão à rede, registro e certificação variam conforme o país, o estado e a distribuidora; este perfil não é aconselhamento jurídico nem elétrico. Consulte sua distribuidora ou um eletricista qualificado.',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O que é a GoodWe?',
            a: 'Segundo as páginas e o relatório anual da GoodWe (lidos em 23 de dezembro de 2026), a GoodWe é uma fabricante de inversores e armazenamento com baterias, fundada em 2010 na China e listada no STAR Market de Xangai desde 4 de setembro de 2020. Seus produtos para varanda incluem o armazenamento ESA Athena e o kit Suncake. A PromptQuorum não os testou.',
          },
          {
            q: 'De onde é a GoodWe e onde ela fabrica?',
            a: 'Segundo a página de história e o relatório anual da GoodWe (lidos em 23 de dezembro de 2026), a GoodWe vem da China: fundada em 2010, endereço no Suzhou New District, listada em Xangai desde 2020. A história cita uma fábrica em Guangde (2017) e uma primeira fábrica no exterior, no Vietnã (2024). A PromptQuorum não encontrou em qual unidade um produto específico para varanda é fabricado.',
          },
          {
            q: 'Quem é o dono da GoodWe?',
            a: 'Segundo o relatório anual de 2025 (publicado em 29 de abril de 2026), a GoodWe é uma empresa de capital aberto cujo presidente e diretor-geral, Huang Min, detém diretamente 30,77 % e controla 33,00 % com um veículo de participação de funcionários; o relatório o descreve como acionista controlador. As participações mudam, então consulte o documento mais recente enviado à bolsa.',
          },
          {
            q: 'O que é a PVBM e qual a relação com a GoodWe?',
            a: 'Segundo o site da PVBM, a sigla significa Photovoltaic Building Materials, e ele se apresenta como «GoodWe PVBM Solutions»; a GoodWe mostra no próprio site uma linha «PV Building Material» e o kit Suncake (lidos em 23 de dezembro de 2026). A PromptQuorum não consultou registros empresariais sobre a relação jurídica.',
          },
          {
            q: 'Qual a diferença entre a série ESA-Athena e o ESA Athena S3?',
            a: 'A GoodWe lista a série ESA-Athena como um equipamento de 0,8 kW com 1,92 kWh, expansível até 9,6 kWh, e o ESA Athena S3 como um equipamento de 0,8 kW ou 3 kW com 3 a 15 kWh. A TaiyangNews usa o nome S3 para os valores de 1,92 kWh, então os nomes variam entre as fontes; confira o código do modelo na ficha técnica.',
          },
          {
            q: 'A GoodWe é uma marca de kits para varanda como a Anker SOLIX?',
            a: 'Não. Segundo as próprias páginas (lidas em 23 de dezembro de 2026), a GoodWe é sobretudo fabricante de inversores e baterias e também vende o kit plug-and-play Suncake e o armazenamento ESA Athena. Anker SOLIX, EcoFlow e Zendure vendem kits completos com marca própria. A PromptQuorum não comparou linhas nem preços nesta página.',
          },
          {
            q: 'A loja priwatt vende produtos da GoodWe?',
            a: 'A priwatt descreve o GoodWe ESA Athena em um post de blog, e o site da PVBM cita a Priwatt como parceira de distribuição (lidos em 23 de dezembro de 2026). A Verbraucherzentrale Niedersachsen e a pv magazine Deutschland relatam um processo de insolvência contra a Priwatt GmbH (aberto no fim de outubro de 2026, segundo a pv magazine Deutschland); descubra quem cuida de pedidos e garantia antes de confiar nesse anúncio.',
          },
          {
            q: 'Como a GoodWe é classificada?',
            a: 'A pv magazine (5 de janeiro de 2026) relata que a Wood Mackenzie a colocou em sexto lugar no primeiro semestre de 2025; a Saur Energy (11 de junho de 2026) indica um lugar entre os cinco primeiros em 2026. A GoodWe divulga listagens Tier 1 da S&P Global (2026) e da BloombergNEF (terceiro trimestre de 2026). Elas avaliam o negócio de inversores como um todo, não os produtos para varanda.',
          },
          {
            q: 'O ESA Athena tem certificação VDE?',
            a: 'A página ESA-Athena da GoodWe (lida em 23 de dezembro de 2026) cita a TÜV Rheinland e não menciona a VDE-AR-N 4105; uma FAQ da PVBM cita CE e VDE 4110. A PromptQuorum não leu nenhum certificado. Peça ao vendedor o certificado de conexão à rede que vale no seu país.',
          },
          {
            q: 'Quando a GoodWe foi fundada e quando abriu o capital?',
            a: 'Segundo a página de história da GoodWe, a empresa foi fundada em 2010, e o relatório anual de 2025 situa o início em novembro de 2010; segundo o aviso da Bolsa de Xangai, suas ações começaram a ser negociadas no STAR Market em 4 de setembro de 2020.',
          },
          {
            q: 'A GoodWe tem escritórios fora da China?',
            a: 'Segundo as páginas de história e contato da GoodWe (lidas em 23 de dezembro de 2026), a GoodWe Europe foi criada na Alemanha em 2018 e a GoodWe Japan em 2020; constam escritórios em Tóquio (Chuo-ku) e Seul (Seocho-gu). A PromptQuorum não os visitou.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        links: [
          {
            url: 'https://br.goodwe.com/company-profile',
            title: 'GoodWe: perfil da empresa',
            description: 'br.goodwe.com',
          },
          {
            url: 'https://br.goodwe.com/company-history',
            title: 'GoodWe: história',
            description: 'br.goodwe.com',
          },
          {
            url: 'https://br.goodwe.com/contact-us',
            title: 'GoodWe: contato e escritórios regionais',
            description: 'br.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/esa-athena',
            title: 'GoodWe: série ESA-Athena (inglês)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/esa-athena-s3',
            title: 'GoodWe: ESA Athena S3 (inglês)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/suncake',
            title: 'GoodWe: Suncake (inglês)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.pvbm.com/',
            title: 'GoodWe PVBM Solutions (inglês)',
            description: 'en.pvbm.com',
          },
          {
            url: 'https://static.cninfo.com.cn/finalpage/2026-04-29/1225238488.PDF',
            title: 'GoodWe: relatório anual de 2025 (PDF, chinês)',
            description: 'static.cninfo.com.cn',
          },
          {
            url: 'https://static.cninfo.com.cn/finalpage/2020-09-03/1208379338.PDF',
            title: 'Bolsa de Xangai: aviso de listagem da GoodWe de 3 de setembro de 2020 (PDF, chinês)',
            description: 'static.cninfo.com.cn',
          },
          {
            url: 'https://en.goodwe.com/goodwe-secures-sp-tier-1-cleantech-status-for-second-consecutive-year-validating-financial-resilience-and-global-scale',
            title: 'GoodWe: comunicado sobre o Tier 1 da S&P Global, 18 de agosto de 2026 (inglês)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/goodwe-included-in-bloombergnef-tier-1-power-inverter-list-for-sixth-consecutive-quarter',
            title: 'GoodWe: comunicado sobre o Tier 1 da BloombergNEF, 1º de setembro de 2026 (inglês)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://www.pv-magazine.com/2026/01/05/huawei-sungrow-lead-wood-mackenzies-solar-inverter-market-ranking/',
            title: 'pv magazine: ranking de inversores da Wood Mackenzie, 5 de janeiro de 2026 (inglês)',
            description: 'pv-magazine.com',
          },
          {
            url: 'https://www.woodmac.com/press-releases/solar-inverter-ranking-h1-2025/',
            title: 'Wood Mackenzie: comunicado do ranking de inversores H1 2025 (inglês)',
            description: 'woodmac.com',
          },
          {
            url: 'https://www.saurenergy.com/solar-energy-news/sungrow-goodwe-hoymiles-and-solis-among-wood-mackenzies-top-10-inverter-brands-12026798',
            title: 'Saur Energy: ranking da Wood Mackenzie 2026, 11 de junho de 2026 (inglês)',
            description: 'saurenergy.com',
          },
          {
            url: 'https://taiyangnews.info/storage/goodwe-snec-2026-esa-balcony-pv-residential-ci',
            title: 'TaiyangNews: GoodWe na SNEC 2026, 10 de junho de 2026 (inglês)',
            description: 'taiyangnews.info',
          },
          {
            url: 'https://www.vde.com/de/fnn/themen/tar/tar-niederspannung/erzeugungsanlagen-am-niederspannungsnetz-vde-ar-n-4105-2026',
            title: 'VDE FNN: VDE-AR-N 4105:2026-03 (alemão)',
            description: 'vde.com',
          },
          {
            url: 'https://www.vde.com/de/fnn/themen/tar/tar-mittelspannung-vde-ar-n-4110',
            title: 'VDE FNN: VDE-AR-N 4110 (alemão)',
            description: 'vde.com',
          },
          {
            url: 'https://en.pvbm.com/resources/reseller-network',
            title: 'PVBM: rede de revendedores (página em inglês)',
            description: 'en.pvbm.com',
          },
          {
            url: 'https://de.pvbm.com/resources/reseller-network',
            title: 'PVBM: rede de revendedores (página em alemão)',
            description: 'de.pvbm.com',
          },
          {
            url: 'https://www.verbraucherzentrale-niedersachsen.de/wissen/vertraege-reklamation/kundenrechte/photovoltaikanlagen-anbieter-priwatt-gmbh-muss-vorlaeufige-insolvenz-anmelden-120356',
            title: 'Verbraucherzentrale Niedersachsen: insolvência da Priwatt GmbH (alemão)',
            description: 'verbraucherzentrale-niedersachsen.de',
          },
          {
            url: 'https://www.pv-magazine.de/2026/11/24/insolvenzverwalter-verkauft-lagerbestand-von-priwatt/',
            title: 'pv magazine Deutschland: venda do estoque da Priwatt, 24 de novembro de 2026 (alemão)',
            description: 'pv-magazine.de',
          },
          {
            url: 'https://priwatt.de/blog/goodwe-speicher-esa-athena-mit-hybrid-wechselrichter/',
            title: 'priwatt: blog sobre o GoodWe ESA Athena (alemão)',
            description: 'priwatt.de',
          },
        ],
      },
    },
  },
  ar: {
    theme: 'Balcony Solar Money Pages',
    heroImage: '/images/goodwe-balcony-solar-overview-hero-ar.webp',
    title: 'GoodWe — الأصل والملكية ومنتجات تخزين الطاقة للشرفات',
    seoTitle: 'GoodWe — الأصل والملكية ومنتجات تخزين الطاقة للشرفات',
    metaDescription: 'من أين تأتي GoodWe، ومن يسيطر عليها، وماذا تقدّم للشرفات؟ مقرّ في سوتشو، إدراج في شنغهاي، تخزين ESA Athena وطقم Suncake، مع المصادر المقروءة في 2026.',
    publishDate: '2026-07-19',
    dateModified: '2026-12-23',
    audience: 'قراء يبحثون عن GoodWe بوصفها شركة ومصنّعًا، لا لمقارنة منتجات قبل الشراء',
    intro: 'وفق صفحات GoodWe نفسها وتقريرها السنوي لعام 2025 (قُرئ في 23 ديسمبر 2026)، GoodWe شركة صينية تأسست عام 2010 وتصنّع العاكسات والبطاريات، ومنها منتجات للشرفات. يعرض هذا الملف من أين جاءت الشركة، ومن يسيطر عليها، وكيف تُوصف نماذج ESA Athena، وما الذي تقوله التصنيفات والشهادات. لم تختبر PromptQuorum أي منتج من GoodWe.',
    leadAnswerBlock: '**وفق صفحات GoodWe وتقريرها السنوي لعام 2025 (قُرئ في 23 ديسمبر 2026)، تأسست GoodWe عام 2010 في الصين ومقرها سوتشو، وهي مدرجة في شنغهاي منذ 2020 وتبيع تخزين الشرفات وطقم Suncake. لم تختبرها PromptQuorum.**',
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        title: 'النقاط الرئيسية',
        items: [
          'وفق صفحة تاريخ GoodWe وإشعار الإدراج الصادر عن بورصة شنغهاي (قُرئ في 23 ديسمبر 2026)، تأسست GoodWe عام 2010 (نوفمبر 2010 وفق تقريرها السنوي 2025)، وعنوانها المسجّل في منطقة Suzhou New District بالصين، وهي مدرجة في سوق STAR Market بشنغهاي منذ 4 سبتمبر 2020 (رمز السهم 688390).',
          'وفق تقريرها السنوي لعام 2025 الصادر في 29 أبريل 2026، يملك رئيس مجلس الإدارة والمدير العام Huang Min مباشرةً 30.77% من GoodWe ويتحكم في 33.00% مع كيان لملكية الموظفين؛ ويصفه التقرير بالمساهم المسيطر والمتحكم الفعلي.',
          'وفق صفحة التاريخ، افتتحت GoodWe قاعدة تصنيع في Guangde عام 2017، ومقرًا أوروبيًا في ألمانيا عام 2018، وأول مصنع خارجي في فيتنام عام 2024. لم تجد PromptQuorum أي موقع يُصنَّع فيه منتج معيّن للشرفات.',
          'تعرض GoodWe سلسلة ESA-Athena (عاكس 0.8 kW وبطارية 1.92 kWh قابلة للتوسعة حتى 9.6 kWh) والطراز الأحدث ESA Athena S3 (0.8 kW أو 3 kW، من 3 إلى 15 kWh) بوصفها تخزينًا للشرفات؛ وتسمّيهما المصادر بأسماء مختلفة، لذا راجع ورقة البيانات للطراز المحدد.',
          'وفق pv magazine (5 يناير 2026)، وضعت Wood Mackenzie شركة GoodWe في المرتبة السادسة في تصنيف العاكسات للنصف الأول من 2025؛ وتذكر Saur Energy (11 يونيو 2026) أنها ضمن الخمس الأوائل في تصنيف 2026. وتعلن GoodWe أيضًا إدراجها في قوائم Tier 1 لدى S&P Global (2026) وBloombergNEF (الربع الثالث 2026). وهي تقيّم أعمال العاكسات، لا منتجات الشرفات.',
          'تذكر صفحة ESA-Athena لدى GoodWe شهادة TÜV Rheinland ولا تذكر VDE-AR-N 4105؛ وتذكر إحدى أسئلة PVBM الشائعة CE وVDE 4110. لم تقرأ PromptQuorum أي شهادة، فاسأل البائع عن شهادة الربط بالشبكة السارية في بلدك.',
        ],
      },
      snapshot: {
        title: 'GoodWe — الأصل والملكية في لمحة',
        content: 'وفق إشعار الإدراج الصادر عن بورصة شنغهاي بتاريخ 3 سبتمبر 2020 (قُرئ في 23 ديسمبر 2026)، بدأ تداول أسهم شركة Jiangsu GoodWe Power Supply Technology (اسمها آنذاك) في سوق STAR Market في 4 سبتمبر 2020 برمز 688390. ويسمّي التقرير السنوي لعام 2025 الشركة GoodWe Technologies Co., Ltd. ويذكر عنوانها المسجّل Zijin Road 90 في Suzhou New District. ويذكر أن Huang Min، رئيس مجلس الإدارة والمدير العام منذ نوفمبر 2010، يملك مباشرةً 30.77% ويتحكم في 33.00% بما في ذلك كيان لملكية الموظفين، كما يعدّد شركات تابعة للإنتاج والمبيعات في Guangde (الصين) وفي فيتنام وشركة تابعة في ألمانيا. ويعرض موقع GoodWe خط منتجات باسم «PV Building Material»، ويقدّم موقع PVBM المستقل نفسه باسم «GoodWe PVBM Solutions»؛ ولم تتحقق PromptQuorum من العلاقة القانونية بينهما في السجلات التجارية.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'وفق التقرير السنوي وإشعار البورصة (قُرئ في 23 ديسمبر 2026)، GoodWe مصنّع عاكسات وبطاريات مقرّه سوتشو، تأسس عام 2010 ومدرج في شنغهاي منذ 2020، ورئيس مجلس إدارته هو المساهم المسيطر.',
          },
          {
            type: 'plain-terms',
            text: 'GoodWe شركة صينية مدرجة في البورصة وتسمّي في تقريرها مساهمًا مسيطرًا؛ قرأت PromptQuorum المستندات ولم تختبر المنتجات.',
          },
        ],
      },
      timeline: {
        title: 'الجدول الزمني لـ GoodWe',
        content: 'التواريخ التالية مأخوذة من صفحة تاريخ GoodWe وإشعار بورصة شنغهاي وبيانات GoodWe الصحفية والصحافة المتخصصة وموقع PVBM، وقد قُرئت جميعها في 23 ديسمبر 2026.',
        items: [
          'نوفمبر 2010 — تأسيس GoodWe؛ وفق التقرير السنوي 2025 أسّس Huang Min الشركة في نوفمبر 2010 ويشغل منذ ذلك الحين منصب رئيس مجلس الإدارة والمدير العام (صفحة التاريخ تذكر 2010؛ التقرير السنوي 2025).',
          '2017 — قاعدة تصنيع في Guangde (صفحة تاريخ GoodWe).',
          '2018 — المقر الأوروبي GoodWe Europe في ألمانيا (صفحة تاريخ GoodWe).',
          '4 سبتمبر 2020 — بدء التداول في سوق STAR Market بشنغهاي؛ وتأسست GoodWe Japan في العام نفسه (إشعار البورصة؛ صفحة التاريخ).',
          '2024 — أول مصنع خارجي في فيتنام ومقر عالمي جديد (صفحة تاريخ GoodWe).',
          '10 يونيو 2026 — تفيد TaiyangNews بأن GoodWe عرضت تخزين الشرفات ESA Athena في SNEC 2026.',
          '26 يونيو 2026 — تعلن PVBM عن ESA Athena S3 لمعرض Intersolar Europe 2026 (خبر PVBM).',
          '18 أغسطس و1 سبتمبر 2026 — تعلن GoodWe إدراجها في قوائم Tier 1 لدى S&P Global وBloombergNEF (بيانات GoodWe الصحفية).',
        ],
      },
      lineup: {
        title: 'ESA Athena — الطرازات والمواصفات',
        content: 'تصف صفحات GoodWe جيلين من ESA Athena. تُعرض سلسلة ESA-Athena (الطراز GW0.8/1.9-ESA-PS-G10) بوصفها جهازًا متكاملًا أحادي الطور للشرفات بقدرة 0.8 kW مع بطارية 1.92 kWh قابلة للتوسعة حتى 9.6 kWh، وأربعة مداخل MPPT لقدرة PV تصل إلى 2,400 W، وخرج خارج الشبكة 1,500 W، ووزن 26 kg، ودرجة حماية IP65، وضمان 10 سنوات. ويُعرض ESA Athena S3 بصيغة «0.8kW/3kW» ومن 3 إلى 15 kWh مع أربعة مداخل MPPT وتصميم بلا مروحة وضجيج أقل من 20 dB وتركيب Plug and Play بنمطين؛ وتذكر إحدى أسئلة PVBM الشائعة أن مخرج الطاقة الاحتياطية يبلغ 3,000 W مقابل 1,500 W في Athena الأصلي. وتستخدم TaiyangNews (10 يونيو 2026) اسم «ESA Athena S3» لأرقام تطابق سلسلة 1.92 kWh في صفحة GoodWe، بينما تسمّي PVBM وpriwatt ذلك الجهاز «S2»؛ لذلك تعدّ PromptQuorum التسمية غير موحّدة: راجع ورقة البيانات ورمز الطراز قبل الشراء. لم تختبر PromptQuorum أيًّا من الطرازين.',
      },
      position: {
        title: 'موقع GoodWe في سوق الطاقة الشمسية للشرفات',
        content: 'وفق صفحاتها الخاصة، تصنّع GoodWe عاكسات للمنازل والشركات والمشاريع الكبيرة وتدرج بينها منتجات للشرفات (تخزين ESA Athena وطقم Suncake المدرج بقدرة 200 W مع ألواح PV وعاكسات صغيرة). وبحسب تصنيف PromptQuorum تنقسم سلسلة توريد الطاقة الشمسية للشرفات إلى ثلاث طبقات: مصنّعو الألواح، ومصنّعو العاكسات والبطاريات، وبائعو الأطقم الذين يجمعون الاثنين في منتج استهلاكي. واستنادًا إلى صفحات GoodWe نفسها تضعها PromptQuorum في الطبقة الوسطى، كما تضع Hoymiles وDeye وAPsystems وEnphase وGrowatt في ملفاتها الخاصة؛ أما علامات المتاجر مثل Anker SOLIX وEcoFlow وZendure فتبيع أطقمًا كاملة باسمها. وتذكر صفحات شبكة الموزعين لدى PVBM كلًّا من SolarV وPriwatt وEnerunity GmbH (الصفحة الإنجليزية) وكذلك WEECOO GmbH (الصفحة الألمانية) شركاء توزيع، وتصف priwatt الجهاز ESA Athena في تدوينة. وأفادت Verbraucherzentrale Niedersachsen وpv magazine Deutschland (24 نوفمبر 2026) بإجراءات إعسار ضد Priwatt GmbH (فُتحت نهاية أكتوبر 2026 وفق pv magazine Deutschland) وببيع المخزون من قبل المسؤول عن التصفية؛ لذا لا يكفي ظهور منتج لدى بائع للدلالة على أن الطلب أو الضمان سيُعالَج. وتُدرج صفحات الاتصال لدى GoodWe مكاتب في اليابان (Chuo-ku، طوكيو) وكوريا الجنوبية (Seocho-gu، سيول).',
      },
      ranking: {
        title: 'التصنيفات وقوائم Tier 1',
        content: 'ذكرت pv magazine في 5 يناير 2026 أن Wood Mackenzie وضعت GoodWe في المرتبة السادسة في تصنيف العاكسات للنصف الأول من 2025، بعد Huawei وSungrow وSMA وFronius وGinlong/Solis. وبحسب Wood Mackenzie يشمل التصنيف 23 مصنّعًا يُقيَّمون وفق ثمانية معايير. وتذكر Saur Energy (11 يونيو 2026) أن GoodWe وEnphase ضمن الخمس الأوائل في تصنيف 2026. وتذكر GoodWe كذلك أن S&P Global Energy صنّفتها موردًا من الفئة Tier 1 للعاكسات الكهروضوئية لسنة التقرير 2026 (للعام الثاني على التوالي، 18 أغسطس 2026)، وأن BloombergNEF أدرجتها في قائمة Tier 1 للعاكسات للربع الثالث 2026 (1 سبتمبر 2026). وتفهم PromptQuorum ذلك على أنه تقييم لأعمال العاكسات لدى GoodWe ككل، لا اختبارًا لمنتجات الشرفات ولا مقياسًا لجودتها.',
      },
      certification: {
        title: 'ملاحظة حول الاعتماد',
        content: 'تذكر صفحة ESA-Athena لدى GoodWe أن النظام معتمد من TÜV Rheinland ويستوفي معايير السلامة الأوروبية، ولا تذكر VDE-AR-N 4105 (قُرئ في 23 ديسمبر 2026). وتذكر إحدى أسئلة PVBM الشائعة أن Suncake ووحدة التخزين الصغيرة تستوفيان معايير السلامة والربط بالشبكة الرئيسية في الاتحاد الأوروبي، «مثل CE وVDE 4110». ويصف VDE FNN المعيار VDE-AR-N 4105:2026-03 بأنه المعيار الألماني الوطني لربط محطات التوليد بشبكة الجهد المنخفض، والمعيار VDE-AR-N 4110 بأنه قاعدة الربط الفنية لشبكة الجهد المتوسط. لم تقرأ PromptQuorum أي شهادة لهذه المنتجات. اسأل البائع قبل الشراء عن شهادة الربط بالشبكة السارية في بلدك.',
        callouts: [
          {
            type: 'note',
            text: 'تختلف قواعد الربط بالشبكة والتسجيل والاعتماد بحسب البلد والمنطقة وشركة الكهرباء؛ هذا الملف ليس استشارة قانونية أو كهربائية. راجع شركة الكهرباء أو كهربائيًا مؤهلًا.',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما هي GoodWe؟',
            a: 'وفق صفحات GoodWe وتقريرها السنوي (قُرئ في 23 ديسمبر 2026)، GoodWe مصنّع عاكسات وتخزين بالبطاريات تأسس عام 2010 في الصين ومدرج في سوق STAR Market بشنغهاي منذ 4 سبتمبر 2020. وتشمل منتجاتها للشرفات تخزين ESA Athena وطقم Suncake. لم تختبرها PromptQuorum.',
          },
          {
            q: 'من أين تأتي GoodWe وأين تُصنَّع منتجاتها؟',
            a: 'وفق صفحة تاريخ GoodWe وتقريرها السنوي (قُرئ في 23 ديسمبر 2026)، تأتي GoodWe من الصين: تأسست عام 2010، وعنوانها المسجّل في Suzhou New District، ومدرجة في شنغهاي منذ 2020. وتذكر صفحة التاريخ مصنعًا في Guangde (2017) وأول مصنع خارجي في فيتنام (2024). لم تجد PromptQuorum أي موقع يُصنَّع فيه منتج معيّن للشرفات.',
          },
          {
            q: 'من يملك GoodWe؟',
            a: 'وفق تقريرها السنوي لعام 2025 (صدر في 29 أبريل 2026)، GoodWe شركة مدرجة يملك رئيس مجلس إدارتها ومديرها العام Huang Min مباشرةً 30.77% ويتحكم في 33.00% مع كيان لملكية الموظفين؛ ويصفه التقرير بالمساهم المسيطر. تتغير الحصص، فراجع أحدث إفصاح لدى البورصة.',
          },
          {
            q: 'ما هي PVBM وما علاقتها بـ GoodWe؟',
            a: 'وفق موقع PVBM، يرمز الاسم إلى Photovoltaic Building Materials، ويقدّم الموقع نفسه باسم «GoodWe PVBM Solutions»؛ وتعرض GoodWe في موقعها خط منتجات «PV Building Material» وطقم Suncake (قُرئ في 23 ديسمبر 2026). لم تتحقق PromptQuorum من العلاقة القانونية في السجلات التجارية.',
          },
          {
            q: 'ما الفرق بين سلسلة ESA-Athena وطراز ESA Athena S3؟',
            a: 'تعرض GoodWe سلسلة ESA-Athena بقدرة 0.8 kW وسعة 1.92 kWh قابلة للتوسعة حتى 9.6 kWh، وتعرض ESA Athena S3 بقدرة 0.8 kW أو 3 kW وسعة من 3 إلى 15 kWh. وتستخدم TaiyangNews اسم S3 لأرقام 1.92 kWh، فالأسماء تختلف بين المصادر؛ راجع رمز الطراز في ورقة البيانات.',
          },
          {
            q: 'هل GoodWe علامة أطقم للشرفات مثل Anker SOLIX؟',
            a: 'لا. وفق صفحاتها الخاصة (قُرئ في 23 ديسمبر 2026)، GoodWe مصنّع عاكسات وبطاريات في المقام الأول، وتبيع إلى جانب ذلك طقم Suncake الجاهز للتركيب وتخزين ESA Athena. أما Anker SOLIX وEcoFlow وZendure فتبيع أطقمًا كاملة بعلامتها. لم تقارن PromptQuorum الفئات أو الأسعار في هذه الصفحة.',
          },
          {
            q: 'هل يبيع متجر priwatt منتجات GoodWe؟',
            a: 'تصف priwatt الجهاز GoodWe ESA Athena في تدوينة، ويذكر موقع PVBM شركة Priwatt شريك توزيع (قُرئ في 23 ديسمبر 2026). وأفادت Verbraucherzentrale Niedersachsen وpv magazine Deutschland بإجراءات إعسار ضد Priwatt GmbH (فُتحت نهاية أكتوبر 2026 وفق pv magazine Deutschland)؛ فتحقق ممن يعالج الطلبات والضمان قبل الاعتماد على هذا الإدراج.',
          },
          {
            q: 'كيف تُصنَّف GoodWe؟',
            a: 'تفيد pv magazine (5 يناير 2026) بأن Wood Mackenzie وضعتها في المرتبة السادسة في النصف الأول من 2025؛ وتذكر Saur Energy (11 يونيو 2026) أنها ضمن الخمس الأوائل في 2026. وتعلن GoodWe إدراجها في قوائم Tier 1 لدى S&P Global (2026) وBloombergNEF (الربع الثالث 2026). وهي تقيّم أعمال العاكسات ككل، لا منتجات الشرفات.',
          },
          {
            q: 'هل لدى ESA Athena شهادة VDE؟',
            a: 'تذكر صفحة ESA-Athena لدى GoodWe (قُرئ في 23 ديسمبر 2026) شهادة TÜV Rheinland ولا تذكر VDE-AR-N 4105؛ وتذكر إحدى أسئلة PVBM الشائعة CE وVDE 4110. لم تقرأ PromptQuorum أي شهادة. اطلب من البائع شهادة الربط بالشبكة السارية في بلدك.',
          },
          {
            q: 'متى تأسست GoodWe ومتى أُدرجت في البورصة؟',
            a: 'وفق صفحة تاريخ GoodWe، تأسست الشركة عام 2010، ويحدد التقرير السنوي 2025 البداية في نوفمبر 2010؛ ووفق إشعار بورصة شنغهاي بدأ تداول أسهمها في سوق STAR Market في 4 سبتمبر 2020.',
          },
          {
            q: 'هل لدى GoodWe مكاتب خارج الصين؟',
            a: 'وفق صفحتي التاريخ والاتصال لدى GoodWe (قُرئ في 23 ديسمبر 2026)، تأسست GoodWe Europe في ألمانيا عام 2018 وGoodWe Japan عام 2020، وتُدرج مكاتب في طوكيو (Chuo-ku) وسيول (Seocho-gu). لم تزرها PromptQuorum.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        links: [
          {
            url: 'https://en.goodwe.com/company-profile',
            title: 'GoodWe — نبذة عن الشركة (بالإنجليزية)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/company-history',
            title: 'GoodWe — التاريخ (بالإنجليزية)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/contact-us',
            title: 'GoodWe — الاتصال والمكاتب الإقليمية (بالإنجليزية)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/esa-athena',
            title: 'GoodWe — سلسلة ESA-Athena (بالإنجليزية)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/esa-athena-s3',
            title: 'GoodWe — ESA Athena S3 (بالإنجليزية)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/suncake',
            title: 'GoodWe — Suncake (بالإنجليزية)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.pvbm.com/',
            title: 'GoodWe PVBM Solutions (بالإنجليزية)',
            description: 'en.pvbm.com',
          },
          {
            url: 'https://static.cninfo.com.cn/finalpage/2026-04-29/1225238488.PDF',
            title: 'GoodWe — التقرير السنوي 2025 (PDF، بالصينية)',
            description: 'static.cninfo.com.cn',
          },
          {
            url: 'https://static.cninfo.com.cn/finalpage/2020-09-03/1208379338.PDF',
            title: 'بورصة شنغهاي — إشعار إدراج GoodWe، 3 سبتمبر 2020 (PDF، بالصينية)',
            description: 'static.cninfo.com.cn',
          },
          {
            url: 'https://en.goodwe.com/goodwe-secures-sp-tier-1-cleantech-status-for-second-consecutive-year-validating-financial-resilience-and-global-scale',
            title: 'GoodWe — بيان Tier 1 لدى S&P Global، 18 أغسطس 2026 (بالإنجليزية)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/goodwe-included-in-bloombergnef-tier-1-power-inverter-list-for-sixth-consecutive-quarter',
            title: 'GoodWe — بيان Tier 1 لدى BloombergNEF، 1 سبتمبر 2026 (بالإنجليزية)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://www.pv-magazine.com/2026/01/05/huawei-sungrow-lead-wood-mackenzies-solar-inverter-market-ranking/',
            title: 'pv magazine — تصنيف Wood Mackenzie للعاكسات، 5 يناير 2026 (بالإنجليزية)',
            description: 'pv-magazine.com',
          },
          {
            url: 'https://www.woodmac.com/press-releases/solar-inverter-ranking-h1-2025/',
            title: 'Wood Mackenzie — بيان تصنيف العاكسات للنصف الأول 2025 (بالإنجليزية)',
            description: 'woodmac.com',
          },
          {
            url: 'https://www.saurenergy.com/solar-energy-news/sungrow-goodwe-hoymiles-and-solis-among-wood-mackenzies-top-10-inverter-brands-12026798',
            title: 'Saur Energy — تصنيف Wood Mackenzie لعام 2026، 11 يونيو 2026 (بالإنجليزية)',
            description: 'saurenergy.com',
          },
          {
            url: 'https://taiyangnews.info/storage/goodwe-snec-2026-esa-balcony-pv-residential-ci',
            title: 'TaiyangNews — GoodWe في SNEC 2026، 10 يونيو 2026 (بالإنجليزية)',
            description: 'taiyangnews.info',
          },
          {
            url: 'https://www.vde.com/de/fnn/themen/tar/tar-niederspannung/erzeugungsanlagen-am-niederspannungsnetz-vde-ar-n-4105-2026',
            title: 'VDE FNN — VDE-AR-N 4105:2026-03 (بالألمانية)',
            description: 'vde.com',
          },
          {
            url: 'https://www.vde.com/de/fnn/themen/tar/tar-mittelspannung-vde-ar-n-4110',
            title: 'VDE FNN — VDE-AR-N 4110 (بالألمانية)',
            description: 'vde.com',
          },
          {
            url: 'https://en.pvbm.com/resources/reseller-network',
            title: 'PVBM: شبكة الموزعين (الصفحة الإنجليزية)',
            description: 'en.pvbm.com',
          },
          {
            url: 'https://de.pvbm.com/resources/reseller-network',
            title: 'PVBM: شبكة الموزعين (الصفحة الألمانية)',
            description: 'de.pvbm.com',
          },
          {
            url: 'https://www.verbraucherzentrale-niedersachsen.de/wissen/vertraege-reklamation/kundenrechte/photovoltaikanlagen-anbieter-priwatt-gmbh-muss-vorlaeufige-insolvenz-anmelden-120356',
            title: 'Verbraucherzentrale Niedersachsen — إعسار Priwatt GmbH (بالألمانية)',
            description: 'verbraucherzentrale-niedersachsen.de',
          },
          {
            url: 'https://www.pv-magazine.de/2026/11/24/insolvenzverwalter-verkauft-lagerbestand-von-priwatt/',
            title: 'pv magazine Deutschland — بيع مخزون Priwatt، 24 نوفمبر 2026 (بالألمانية)',
            description: 'pv-magazine.de',
          },
          {
            url: 'https://priwatt.de/blog/goodwe-speicher-esa-athena-mit-hybrid-wechselrichter/',
            title: 'priwatt — تدوينة عن GoodWe ESA Athena (بالألمانية)',
            description: 'priwatt.de',
          },
        ],
      },
    },
  },
  ko: {
    theme: 'Balcony Solar Money Pages',
    heroImage: '/images/goodwe-balcony-solar-overview-hero-ko.webp',
    title: 'GoodWe: 출신 국가, 소유 구조와 발코니 ESS 정리',
    seoTitle: 'GoodWe: 출신 국가, 소유 구조와 발코니 ESS 정리',
    metaDescription: 'GoodWe는 어느 나라 기업이고 누가 지배하며 발코니용으로 무엇을 내놓는지 정리했습니다. 쑤저우 본사, 상하이 상장, ESA Athena와 Suncake 키트를 출처와 함께 다룹니다.',
    publishDate: '2026-07-19',
    dateModified: '2026-12-23',
    audience: 'GoodWe를 기업과 제조사로 조사하려는 독자(구매 비교가 목적이 아닌 경우)',
    intro: 'GoodWe 자체 페이지와 2025년 연차보고서(2026년 12월 23일에 읽은 내용)에 따르면, GoodWe는 2010년에 설립된 중국 기업으로 인버터와 배터리를 만들며 발코니용 제품도 취급합니다. 이 프로필은 출신 국가, 지배 주주, ESA Athena 모델의 표기 사양, 순위와 인증이 말하는 내용을 정리합니다. PromptQuorum은 GoodWe 제품을 시험하지 않았습니다.',
    leadAnswerBlock: '**GoodWe 페이지와 2025년 연차보고서(2026년 12월 23일에 읽은 내용)에 따르면 GoodWe는 2010년 설립된 중국 기업으로, 쑤저우에 본사를 두고 2020년부터 상하이에 상장했으며 발코니용 ESS와 Suncake 키트를 판매합니다. PromptQuorum은 시험하지 않았습니다.**',
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        title: '핵심 내용',
        items: [
          'GoodWe의 연혁 페이지와 상하이증권거래소 상장 공고(2026년 12월 23일에 읽은 내용)에 따르면, GoodWe는 2010년(2025년 연차보고서에는 2010년 11월)에 설립되었고 등록 주소는 중국 쑤저우 신구에 있으며 2020년 9월 4일부터 상하이 STAR Market에 상장되어 있습니다(종목 코드 688390).',
          '2026년 4월 29일 공개된 2025년 연차보고서에 따르면, 회장 겸 총경리 Huang Min이 GoodWe 지분 30.77%를 직접 보유하고 직원 지분 법인을 합쳐 33.00%를 지배합니다. 보고서는 그를 지배 주주이자 실질 지배자로 기재했습니다.',
          '연혁 페이지에 따르면 GoodWe는 2017년 광더 제조 거점, 2018년 독일 유럽 본사, 2024년 베트남 첫 해외 공장을 열었습니다. 특정 발코니용 제품을 어느 거점에서 만드는지는 PromptQuorum이 찾지 못했습니다.',
          'GoodWe는 ESA-Athena 시리즈(0.8 kW 인버터, 1.92 kWh, 9.6 kWh까지 확장)와 더 새로운 ESA Athena S3(0.8 kW 또는 3 kW, 3~15 kWh)를 발코니용 저장장치로 소개합니다. 출처마다 명칭이 달라, 구매 전에 정확한 모델의 데이터시트를 확인해야 합니다.',
          'pv magazine(2026년 1월 5일)에 따르면 Wood Mackenzie는 2025년 상반기 인버터 순위에서 GoodWe를 6위로 평가했고, Saur Energy(2026년 6월 11일)는 2026년 순위 상위 5개 사에 포함했다고 전합니다. GoodWe는 S&P Global(2026년)과 BloombergNEF(2026년 3분기)의 Tier 1 등재도 발표했습니다. 이는 인버터 사업 전체에 대한 평가이며 발코니용 제품 평가가 아닙니다.',
          'GoodWe의 ESA-Athena 페이지는 TÜV Rheinland를 언급하고 VDE-AR-N 4105는 언급하지 않습니다. PVBM의 FAQ는 CE와 VDE 4110을 언급합니다. PromptQuorum은 인증서를 읽지 않았으므로, 거주 국가에서 적용되는 계통 연계 인증서를 판매자에게 문의하십시오.',
        ],
      },
      snapshot: {
        title: 'GoodWe: 출신 국가와 소유 구조 개요',
        content: '2020년 9월 3일자 상하이증권거래소 상장 공고(2026년 12월 23일에 읽은 내용)에 따르면, 당시 Jiangsu GoodWe Power Supply Technology의 주식은 2020년 9월 4일 STAR Market에서 종목 코드 688390으로 거래를 시작했습니다. 2025년 연차보고서는 회사명을 GoodWe Technologies Co., Ltd.로 적고 등록 주소를 쑤저우 신구의 Zijin Road 90으로 기재했습니다. 보고서에 따르면 2010년 11월부터 회장 겸 총경리인 Huang Min이 30.77%를 직접 보유하고 직원 지분 법인을 포함해 33.00%를 지배하며, 광더(중국)와 베트남의 생산·판매 자회사, 독일 자회사도 기재되어 있습니다. GoodWe 사이트에는 「PV Building Material」 제품군이 있고, 별도 PVBM 사이트는 「GoodWe PVBM Solutions」라고 자칭합니다. 두 곳의 법적 관계는 PromptQuorum이 상업 등기로 확인하지 않았습니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '연차보고서와 거래소 공고(2026년 12월 23일에 읽은 내용)에 따르면 GoodWe는 쑤저우에 본사를 둔 인버터·배터리 제조사로, 2010년 설립되어 2020년부터 상하이에 상장했으며 회장이 지배 주주입니다.',
          },
          {
            type: 'plain-terms',
            text: 'GoodWe는 중국의 상장 기업이며 자체 보고서에 지배 주주를 밝히고 있습니다. PromptQuorum은 문서를 읽었을 뿐 제품을 시험하지 않았습니다.',
          },
        ],
      },
      timeline: {
        title: 'GoodWe 연혁',
        content: '아래 날짜는 GoodWe 연혁 페이지, 상하이증권거래소 공고, GoodWe 보도자료, 업계 매체, PVBM 사이트에서 가져온 것이며 모두 2026년 12월 23일에 읽었습니다.',
        items: [
          '2010년 11월: GoodWe 설립. 2025년 연차보고서에 따르면 Huang Min이 2010년 11월에 회사를 창업해 이후 회장 겸 총경리를 맡고 있습니다(연혁 페이지는 2010년으로 기재, 2025년 연차보고서).',
          '2017년: 광더 제조 거점(GoodWe 연혁 페이지).',
          '2018년: 독일 GoodWe Europe 본사(GoodWe 연혁 페이지).',
          '2020년 9월 4일: 상하이 STAR Market 거래 시작. 같은 해 GoodWe Japan도 설립(거래소 공고, 연혁 페이지).',
          '2024년: 베트남 첫 해외 공장과 새 글로벌 본사(GoodWe 연혁 페이지).',
          '2026년 6월 10일: TaiyangNews가 GoodWe의 SNEC 2026 ESA Athena 발코니 ESS 전시를 보도.',
          '2026년 6월 26일: PVBM이 Intersolar Europe 2026을 위해 ESA Athena S3를 발표(PVBM 소식).',
          '2026년 8월 18일과 9월 1일: GoodWe가 S&P Global과 BloombergNEF의 Tier 1 등재를 발표(GoodWe 보도자료).',
        ],
      },
      lineup: {
        title: 'ESA Athena 모델과 사양',
        content: 'GoodWe 페이지는 ESA Athena의 두 세대를 소개합니다. ESA-Athena 시리즈(모델 GW0.8/1.9-ESA-PS-G10)는 0.8 kW 단상 발코니용 올인원으로, 1.92 kWh 배터리(9.6 kWh까지 확장), 최대 2,400 W의 PV 입력을 받는 MPPT 4개, 1,500 W 독립 출력, 26 kg, IP65, 10년 보증으로 표기되어 있습니다. ESA Athena S3는 「0.8kW/3kW」, 3~15 kWh, MPPT 4개, 20 dB 미만의 팬리스 설계, 두 가지 모드의 플러그 앤 플레이 설치로 표기되어 있습니다. PVBM의 FAQ에 따르면 백업 출력은 초기 Athena의 1,500 W에 비해 3,000 W에 이릅니다. TaiyangNews(2026년 6월 10일)는 GoodWe 페이지의 1.92 kWh 시리즈와 일치하는 수치에 「ESA Athena S3」라는 이름을 쓰고, PVBM과 priwatt는 그 기기를 「S2」라고 부릅니다. 따라서 PromptQuorum은 명칭이 통일되지 않았다고 보며, 구매 전에 데이터시트와 모델 코드를 확인하기를 권합니다. PromptQuorum은 두 모델 모두 시험하지 않았습니다.',
      },
      position: {
        title: '발코니 태양광 시장에서 GoodWe의 위치',
        content: '자체 페이지에 따르면 GoodWe는 가정, 기업, 대규모 프로젝트용 인버터를 만들며 발코니용 제품(ESA Athena 저장장치, Suncake 키트(200 W, PV 패널과 마이크로인버터 포함으로 기재))을 그 안에 소개합니다. PromptQuorum의 분류로는 발코니 태양광 공급망이 패널 제조사, 인버터·배터리 제조사, 둘을 소비자 제품으로 묶는 키트 판매사의 3개 층으로 나뉩니다. GoodWe 자체 페이지를 근거로 PromptQuorum은 GoodWe를 가운데 층인 인버터·배터리 제조사에 두며, Hoymiles, Deye, APsystems, Enphase, Growatt도 각 프로필에서 같은 층에 둡니다. Anker SOLIX, EcoFlow, Zendure 같은 판매 브랜드는 완제품 키트를 자사 이름으로 판매합니다. PVBM의 유통 파트너 네트워크 페이지는 SolarV, Priwatt, Enerunity GmbH(영어 페이지)와 WEECOO GmbH(독일어 페이지)를 유통 파트너로 소개하고, priwatt는 블로그에서 ESA Athena를 설명합니다. Verbraucherzentrale Niedersachsen과 pv magazine Deutschland(2026년 11월 24일)는 Priwatt GmbH에 대한 도산 절차(pv magazine Deutschland에 따르면 2026년 10월 말 개시)와 관리인의 재고 매각을 보도했으므로, 판매처 목록만으로는 주문이나 보증이 처리된다고 볼 수 없습니다. 한국에서는 GoodWe 한국 사이트의 연락처 페이지에 서초구 사무실 주소(8F Invest Korea Plaza)가 기재되어 있습니다.',
      },
      ranking: {
        title: '순위와 Tier 1 등재',
        content: 'pv magazine은 2026년 1월 5일, Wood Mackenzie가 2025년 상반기 인버터 순위에서 GoodWe를 Huawei, Sungrow, SMA, Fronius, Ginlong/Solis에 이어 6위로 평가했다고 보도했습니다. Wood Mackenzie에 따르면 이 순위는 23개 제조사를 8개 기준으로 평가합니다. Saur Energy(2026년 6월 11일)는 GoodWe와 Enphase가 2026년 순위 상위 5개 사에 들었다고 전합니다. GoodWe는 또한 S&P Global Energy가 2026 보고 연도의 Tier 1 PV 인버터 공급업체로 선정했고(2년 연속, 2026년 8월 18일), BloombergNEF가 2026년 3분기 Tier 1 인버터 목록에 포함했다고(2026년 9월 1일) 밝혔습니다. PromptQuorum은 이를 GoodWe 인버터 사업 전체에 대한 평가로 보며, 발코니용 제품의 시험이나 품질 기준으로 보지 않습니다.',
      },
      certification: {
        title: '인증 관련 참고 사항',
        content: 'GoodWe의 ESA-Athena 페이지는 시스템이 TÜV Rheinland 인증을 받았고 유럽 안전 기준을 충족한다고 밝히며, VDE-AR-N 4105는 언급하지 않습니다(2026년 12월 23일에 읽은 내용). PVBM의 FAQ는 Suncake와 마이크로 저장 장치가 「CE와 VDE 4110 등」 EU의 주요 안전·계통 연계 규격을 충족한다고 밝힙니다. VDE FNN은 VDE-AR-N 4105:2026-03을 저압 계통에 발전 설비를 연결하는 독일 국가 규격으로, VDE-AR-N 4110을 중압 계통의 기술 접속 규칙으로 설명합니다. PromptQuorum은 이 제품들의 인증서를 읽지 않았습니다. 구매 전에 거주 국가에서 적용되는 계통 연계 인증서를 판매자에게 문의하십시오.',
        callouts: [
          {
            type: 'note',
            text: '계통 연계, 등록, 인증 규칙은 국가, 지역, 전력 회사에 따라 다릅니다. 이 프로필은 법률 또는 전기 공사에 대한 조언이 아닙니다. 전력 회사나 자격을 갖춘 전기 기술자에게 확인하십시오.',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'GoodWe는 어떤 회사입니까?',
            a: 'GoodWe의 페이지와 연차보고서(2026년 12월 23일에 읽은 내용)에 따르면 GoodWe는 2010년 중국에서 설립된 인버터·배터리 저장장치 제조사이며 2020년 9월 4일부터 상하이 STAR Market에 상장되어 있습니다. 발코니용 제품에는 ESA Athena 저장장치와 Suncake 키트가 있습니다. PromptQuorum은 시험하지 않았습니다.',
          },
          {
            q: 'GoodWe는 어느 나라 기업이며 어디서 만듭니까?',
            a: 'GoodWe의 연혁 페이지와 연차보고서(2026년 12월 23일에 읽은 내용)에 따르면 GoodWe는 중국 기업으로, 2010년 설립되었고 등록 주소는 쑤저우 신구이며 2020년부터 상하이에 상장되어 있습니다. 연혁에는 광더 공장(2017년)과 베트남 첫 해외 공장(2024년)이 나옵니다. 특정 발코니용 제품을 어느 거점에서 만드는지는 PromptQuorum이 찾지 못했습니다.',
          },
          {
            q: 'GoodWe의 소유자는 누구입니까?',
            a: '2025년 연차보고서(2026년 4월 29일 공개)에 따르면 GoodWe는 상장 기업이며 회장 겸 총경리 Huang Min이 30.77%를 직접 보유하고 직원 지분 법인과 합쳐 33.00%를 지배합니다. 보고서는 그를 지배 주주로 기재했습니다. 지분은 바뀔 수 있으므로 최신 거래소 공시를 확인하십시오.',
          },
          {
            q: 'PVBM이란 무엇이며 GoodWe와 어떤 관계입니까?',
            a: 'PVBM 사이트에 따르면 PVBM은 Photovoltaic Building Materials의 약자이며 「GoodWe PVBM Solutions」라고 자칭합니다. GoodWe도 자사 사이트에 「PV Building Material」 제품군과 Suncake 키트를 소개합니다(2026년 12월 23일에 읽은 내용). 법적 관계는 PromptQuorum이 상업 등기로 확인하지 않았습니다.',
          },
          {
            q: 'ESA-Athena 시리즈와 ESA Athena S3는 무엇이 다릅니까?',
            a: 'GoodWe는 ESA-Athena 시리즈를 0.8 kW, 1.92 kWh(9.6 kWh까지 확장), ESA Athena S3를 0.8 kW 또는 3 kW, 3~15 kWh로 소개합니다. TaiyangNews는 1.92 kWh 수치에 S3 이름을 사용하므로 출처마다 명칭이 다릅니다. 데이터시트의 모델 코드를 확인하십시오.',
          },
          {
            q: 'GoodWe는 Anker SOLIX 같은 발코니 키트 브랜드입니까?',
            a: '아니요. 자체 페이지(2026년 12월 23일에 읽은 내용)에 따르면 GoodWe는 주로 인버터와 배터리 제조사이며, 그 밖에 플러그 앤 플레이 Suncake 키트와 ESA Athena 저장장치도 판매합니다. Anker SOLIX, EcoFlow, Zendure는 완제품 키트를 자사 브랜드로 판매합니다. PromptQuorum은 이 페이지에서 제품군이나 가격을 비교하지 않았습니다.',
          },
          {
            q: 'priwatt 쇼핑몰은 GoodWe 제품을 판매합니까?',
            a: 'priwatt는 블로그에서 GoodWe ESA Athena를 설명하고, PVBM 사이트는 Priwatt를 유통 파트너로 소개합니다(2026년 12월 23일에 읽은 내용). Verbraucherzentrale Niedersachsen과 pv magazine Deutschland가 Priwatt GmbH에 대한 도산 절차(pv magazine Deutschland에 따르면 2026년 10월 말 개시)를 보도했으므로, 이 목록을 믿기 전에 주문과 보증을 누가 처리하는지 확인하십시오.',
          },
          {
            q: 'GoodWe의 순위는 어떻습니까?',
            a: 'pv magazine(2026년 1월 5일)은 Wood Mackenzie가 2025년 상반기에 GoodWe를 6위로 평가했다고 보도했고, Saur Energy(2026년 6월 11일)는 2026년 상위 5개 사에 들었다고 전합니다. GoodWe는 S&P Global(2026년)과 BloombergNEF(2026년 3분기)의 Tier 1 등재를 발표했습니다. 이는 인버터 사업 전체에 대한 평가이며 발코니용 제품 평가가 아닙니다.',
          },
          {
            q: 'ESA Athena에 VDE 인증이 있습니까?',
            a: 'GoodWe의 ESA-Athena 페이지(2026년 12월 23일에 읽은 내용)는 TÜV Rheinland를 언급하고 VDE-AR-N 4105는 언급하지 않습니다. PVBM의 FAQ는 CE와 VDE 4110을 언급합니다. PromptQuorum은 인증서를 읽지 않았습니다. 거주 국가에서 적용되는 계통 연계 인증서를 판매자에게 요청하십시오.',
          },
          {
            q: 'GoodWe는 언제 설립되었고 언제 상장했습니까?',
            a: 'GoodWe의 연혁 페이지에 따르면 회사는 2010년에 설립되었고(2025년 연차보고서는 2010년 11월로 기재), 상하이증권거래소 공고에 따르면 주식은 2020년 9월 4일 STAR Market에서 거래를 시작했습니다.',
          },
          {
            q: 'GoodWe는 중국 밖에 사무소가 있습니까?',
            a: 'GoodWe의 연혁 및 연락처 페이지(2026년 12월 23일에 읽은 내용)에 따르면 2018년 독일에 GoodWe Europe, 2020년 GoodWe Japan이 설립되었고, 도쿄(주오구)와 서울(서초구) 사무실이 기재되어 있습니다. PromptQuorum은 방문하지 않았습니다.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        links: [
          {
            url: 'https://kr.goodwe.com/company-profile',
            title: 'GoodWe: 회사 소개',
            description: 'kr.goodwe.com',
          },
          {
            url: 'https://kr.goodwe.com/company-history',
            title: 'GoodWe: 연혁',
            description: 'kr.goodwe.com',
          },
          {
            url: 'https://kr.goodwe.com/contact-us',
            title: 'GoodWe: 연락처와 지역 사무소',
            description: 'kr.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/esa-athena',
            title: 'GoodWe: ESA-Athena 시리즈(영어)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/esa-athena-s3',
            title: 'GoodWe: ESA Athena S3(영어)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/suncake',
            title: 'GoodWe: Suncake(영어)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.pvbm.com/',
            title: 'GoodWe PVBM Solutions(영어)',
            description: 'en.pvbm.com',
          },
          {
            url: 'https://static.cninfo.com.cn/finalpage/2026-04-29/1225238488.PDF',
            title: 'GoodWe: 2025년 연차보고서(PDF, 중국어)',
            description: 'static.cninfo.com.cn',
          },
          {
            url: 'https://static.cninfo.com.cn/finalpage/2020-09-03/1208379338.PDF',
            title: '상하이증권거래소: GoodWe 상장 공고, 2020년 9월 3일(PDF, 중국어)',
            description: 'static.cninfo.com.cn',
          },
          {
            url: 'https://en.goodwe.com/goodwe-secures-sp-tier-1-cleantech-status-for-second-consecutive-year-validating-financial-resilience-and-global-scale',
            title: 'GoodWe: S&P Global Tier 1 보도자료, 2026년 8월 18일(영어)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://en.goodwe.com/goodwe-included-in-bloombergnef-tier-1-power-inverter-list-for-sixth-consecutive-quarter',
            title: 'GoodWe: BloombergNEF Tier 1 보도자료, 2026년 9월 1일(영어)',
            description: 'en.goodwe.com',
          },
          {
            url: 'https://www.pv-magazine.com/2026/01/05/huawei-sungrow-lead-wood-mackenzies-solar-inverter-market-ranking/',
            title: 'pv magazine: Wood Mackenzie 인버터 순위, 2026년 1월 5일(영어)',
            description: 'pv-magazine.com',
          },
          {
            url: 'https://www.woodmac.com/press-releases/solar-inverter-ranking-h1-2025/',
            title: 'Wood Mackenzie: 2025년 상반기 인버터 순위 보도자료(영어)',
            description: 'woodmac.com',
          },
          {
            url: 'https://www.saurenergy.com/solar-energy-news/sungrow-goodwe-hoymiles-and-solis-among-wood-mackenzies-top-10-inverter-brands-12026798',
            title: 'Saur Energy: Wood Mackenzie 2026년 순위, 2026년 6월 11일(영어)',
            description: 'saurenergy.com',
          },
          {
            url: 'https://taiyangnews.info/storage/goodwe-snec-2026-esa-balcony-pv-residential-ci',
            title: 'TaiyangNews: SNEC 2026의 GoodWe, 2026년 6월 10일(영어)',
            description: 'taiyangnews.info',
          },
          {
            url: 'https://www.vde.com/de/fnn/themen/tar/tar-niederspannung/erzeugungsanlagen-am-niederspannungsnetz-vde-ar-n-4105-2026',
            title: 'VDE FNN: VDE-AR-N 4105:2026-03(독일어)',
            description: 'vde.com',
          },
          {
            url: 'https://www.vde.com/de/fnn/themen/tar/tar-mittelspannung-vde-ar-n-4110',
            title: 'VDE FNN: VDE-AR-N 4110(독일어)',
            description: 'vde.com',
          },
          {
            url: 'https://en.pvbm.com/resources/reseller-network',
            title: 'PVBM: 유통 파트너 네트워크(영어 페이지)',
            description: 'en.pvbm.com',
          },
          {
            url: 'https://de.pvbm.com/resources/reseller-network',
            title: 'PVBM: 유통 파트너 네트워크(독일어 페이지)',
            description: 'de.pvbm.com',
          },
          {
            url: 'https://www.verbraucherzentrale-niedersachsen.de/wissen/vertraege-reklamation/kundenrechte/photovoltaikanlagen-anbieter-priwatt-gmbh-muss-vorlaeufige-insolvenz-anmelden-120356',
            title: 'Verbraucherzentrale Niedersachsen: Priwatt GmbH 도산(독일어)',
            description: 'verbraucherzentrale-niedersachsen.de',
          },
          {
            url: 'https://www.pv-magazine.de/2026/11/24/insolvenzverwalter-verkauft-lagerbestand-von-priwatt/',
            title: 'pv magazine Deutschland: Priwatt 재고 매각, 2026년 11월 24일(독일어)',
            description: 'pv-magazine.de',
          },
          {
            url: 'https://priwatt.de/blog/goodwe-speicher-esa-athena-mit-hybrid-wechselrichter/',
            title: 'priwatt: GoodWe ESA Athena 블로그(독일어)',
            description: 'priwatt.de',
          },
        ],
      },
    },
  },
};
