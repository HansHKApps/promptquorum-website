/**
 * Verified balcony solar (plug-in solar / "Balkonkraftwerk") legal + technical data,
 * per country/region.
 * Single source of truth — BSOL-09 (sizing/payback), BSOL-11 (legislation tracker master),
 * BSOL-12–16 (per-country legislation pages), and BSOL-08 (registration how-to, which now
 * also owns per-country plug-type/price detail shed from BSOL-07's evergreen prose) all
 * import from here. Update once; all consuming articles + all 9 locale blocks re-render
 * automatically.
 *
 * Verification policy (METHOD RULE):
 *  - Every field with a factual claim carries its own sourceUrl and lastVerified date.
 *  - If a fact could not be confirmed via a primary/authoritative source at write-time,
 *    the field is 'Uncertain' (legalStatus) or explicitly noted `verified: false` with
 *    a `note` explaining the gap. Never silently invent a number.
 *  - certification.available === false means the standard exists on paper but no product
 *    has actually been certified under it yet — do not let article prose imply otherwise.
 *
 * Spain legal-status, power-threshold and registration fields: re-read from the BOE text of RD 244/2019 on 2026-12-23 (price and yield fields not re-checked).
 * Last fact-checked: 2026-07-02 (country rows). Partial re-check 2026-11-20, ONLY: Portugal (800 W tier per Decreto-Lei 130/2026,
 * figure taken from the government press release; decree text on dre.pt not retrieved), Germany (registration, limits, storage note per ADAC /
 * Verbraucherzentrale), UL 3700 note, and the US state block (re-verified 2026-10-19). Brazil, Mexico, Gulf/MENA and the US row (and Spain's price and yield fields) are
 * NOT re-verified since 2026-07-02 (a 2026-11-20 news check found no plug-in rules for Spain/Mexico/Brazil, but sources were not re-read).
 */

export type LegalStatus =
  | 'Simplified regime per ADAC (read 2026-11-20)'
  | 'Simplified regime per Portuguese govt release (2026-06-24)'
  | 'Legal — falls under general solar rules, no dedicated carve-out'
  | 'No plug-in-specific regime in BOE text (read 2026-12-23)'
  | 'Unregulated / nascent — no explicit permission or prohibition'
  | 'Varies by state/emirate/region';

export interface CertificationInfo {
  standard: string;
  available: boolean; // true = products actually certified under this standard exist on the market
  note?: string;
}

export interface CountryEntry {
  country: string;
  /** ISO 3166-1 alpha-2, or a region key like 'gulf-mena' for a grouped entry */
  code: string;
  legalStatus: LegalStatus;
  legalStatusNote?: string;
  /** AC output wattage limit for the lightest-touch regulatory tier, if one exists */
  powerLimitW: number | null;
  powerLimitNote?: string;
  /** Total module (panel) wattage cap, if distinct from the AC/inverter output limit */
  panelWattageCapWp?: number | null;
  panelWattageCapNote?: string;
  /** Electricity meter requirement note, if a country has a distinct meter rule */
  meterNote?: string;
  registrationRequired: string; // free text: who, and under what threshold
  certification: CertificationInfo;
  /** kWh per kWp installed per year, if a region-specific figure was verified */
  avgYieldKwhPerKwp: number | null;
  avgYieldNote?: string;
  /** local-currency price range for a typical small (300–800W) plug-in kit */
  typicalPrice: string;
  typicalPriceVerified: boolean;
  sourceUrls: string[];
  lastVerified: string; // YYYY-MM-DD
}

export interface USStateEntry {
  state: string;
  status: 'Signed' | 'Passed legislature, awaiting governor signature' | 'Vetoed by governor';
  bill: string;
  signedDate: string | null; // null if not yet signed
  effectiveDate: string | null;
  powerLimitW: number | null;
  powerLimitNote?: string;
  sourceUrls: string[];
}

// ─── FEDERAL / CROSS-CUTTING FACTS ─────────────────────────────────────────────

export const US_FEDERAL_CERTIFICATION: CertificationInfo = {
  standard: 'UL 3700',
  available: true,
  note:
    'Standard published Dec 2025 (per Electrek and the ANSI webstore listing); certification program announced Jan 8 2026. Per pv magazine USA (2026-12-17), APsystems and Mango Power have received UL 3700 certifications for their microinverters, and Hoymiles says it holds the first system-level certification (vendor claim; certificate not seen). A CSA Group certificate copy dated 2026-07-15 lists the Hoymiles HiFlow Pro microinverter under UL 3700 (copy read, not CSA\'s own record). The number of kits on the market with a listing has not been counted. Attribute any "UL 3700-certified" statement to its source; do not state it as independently verified.',
};

export const CHINA_PV_EXPORT_POLICY = {
  summary:
    'China removed its PV-component export VAT rebate effective April 1, 2026 (rate stepped 13%→9%→0%), and module prices jumped ahead of it — pv magazine reported Chinese TOPCon module prices up more than 30% between mid-December and late January. Since the rebate ended the move has not continued: the OPIS benchmark for Chinese TOPCon modules eased from about $0.119/W (April 7) to $0.108/W (September 22), and OPIS assessed Q1 2027 loading at a $0.02/W discount to spot.',
  sourceUrls: [
    'https://www.pv-tech.org/scrapping-of-chinas-pv-export-tax-rebate-prompts-panic-buying-and-module-price-surge/',
    'https://taiyangnews.info/markets/china-to-remove-solar-export-tax-rebates-from-april-1-2026',
    'https://www.pv-magazine.com/2026/01/23/china-topcon-module-prices-climb-over-30-since-mid-december/',
    'https://www.pv-magazine.com/2026/07/31/chinese-topcon-module-prices-fall-as-high-efficiency-supply-adds-pressure/',
    'https://pv-magazine-usa.com/2026/09/29/china-and-u-s-module-prices-hold-ahead-of-golden-week-and-section-232-price-floors/',
  ],
  note:
    'Wholesale FOB China module prices only — retail kit prices (inverter, cables, VAT, retailer margin) were NOT verified market by market. OPIS benchmark definition shifted over 2026 (≥600 W, then <645 W), so cross-date comparisons are approximate. The earlier 10–15% / 30–40% forecasts for 2H 2026 were not borne out in wholesale data as of 2026-10-19.',
  lastVerified: '2026-10-19',
};

export const AMAZON_ASSOCIATES_POLICY = {
  summary:
    '180 days to log 3 qualifying sales, or the account auto-closes (can reapply with same email). Operating Agreement updated Apr 14 2026 added a separate 180-day shipped/paid requirement per transaction.',
  sourceUrl: 'https://affiliate-program.amazon.com/help/operating/policies',
  lastVerified: '2026-07-02',
};

export const AFFILIATE_RATE_NOTE =
  'EcoFlow/Anker commission rates vary 3.15–10% depending on network and product line — do not assert a single flat rate (e.g. "~5%") in article prose. Confirm current rate directly via each program\'s affiliate page at write-time, or present as a range.';

// ─── US STATE-BY-STATE (feeds BSOL-12) ─────────────────────────────────────────

export const US_STATES: USStateEntry[] = [
  {
    state: 'Utah',
    status: 'Signed',
    bill: 'HB 340',
    signedDate: '2025-03',
    effectiveDate: '2025-05-07',
    powerLimitW: 1200,
    powerLimitNote: 'Enrolled HB 340 text read 2026-12-24: 1,200W cap, effective May 7, 2025; certification by Underwriters Laboratories or an equivalent nationally recognized testing laboratory (UL 3700 is not named); no utility notification step. Grist and Bright Saver are press and tracker sources for the signing.',
    sourceUrls: ['https://grist.org/energy/utah-portable-plug-in-solar-law/', 'https://pluginsolarus.com/learn/state-legislation-roundup-2026'],
  },
  {
    state: 'Maine',
    status: 'Signed',
    bill: 'LD 1730',
    signedDate: '2026-04-06',
    effectiveDate: '2026-07-29',
    powerLimitW: 1200,
    powerLimitNote: 'Two tiers per Public Law Chapter 644 (text read 2026-12-24): up to 420W combined inverter output; above 420W up to 1,200W needs installation by an electrician licensed in Maine, a dedicated circuit with a single outlet and notice to the utility within 30 days. The chapter has no emergency clause; the Maine Legislature session summary (https://legislature.maine.gov/doc/12558) gives July 29, 2026 as the effective date for non-emergency second-session laws, and the Maine Senate release of that day says the same, while earlier press and trackers gave July 15.',
    sourceUrls: ['https://legislature.maine.gov/legis/bills/getPDF.asp?paper=SP0676&item=5&snum=132', 'https://legislature.maine.gov/doc/12558', 'https://pv-magazine-usa.com/2026/04/16/maines-plug-in-solar-law-takes-effect-in-july-but-some-companies-are-already-selling-products-in-the-state/'],
  },
  {
    state: 'Virginia',
    status: 'Signed',
    bill: 'HB 395 / SB 250',
    signedDate: '2026-04-22',
    effectiveDate: '2027-01-01',
    powerLimitW: 1200,
    powerLimitNote: 'Corrected 2026-10-19: pv magazine USA, Bright Saver and PluginSolarUS give January 1, 2027 for the core provisions (the earlier July 1, 2026 date is not supported); State Corporation Commission notification form due by September 1, 2026 per one tracker. Not verified on the LIS bill record (page needs JavaScript) — check lis.virginia.gov. Localities cannot ban within the state cap.',
    sourceUrls: ['https://pv-magazine-usa.com/?p=19766', 'https://brightsaver.org/is-plug-in-solar-legal-/virginia'],
  },
  {
    state: 'Maryland',
    status: 'Signed',
    bill: 'HB 1532 (Utility RELIEF Act)',
    signedDate: '2026-05-12',
    effectiveDate: 'On enactment (trackers differ)',
    powerLimitW: 1200,
    powerLimitNote: 'Signed May 12, 2026 as Chapter 353 and "upon enactment" per the Maryland General Assembly bill page; Bright Saver lists July 1 in one table and October 1 in its text, PluginSolarGuide lists July 1. 1,200W cap per Bright Saver and PluginSolarUS, not checked against the enrolled text; systems under 391W are exempt from UL certification and building-code changes (Exact Solar).',
    sourceUrls: ['https://mgaleg.maryland.gov/mgawebsite/Legislation/Details/hb1532?ys=2026RS', 'https://brightsaver.org/is-plug-in-solar-legal-/maryland'],
  },
  {
    state: 'Colorado',
    status: 'Signed',
    bill: 'HB 26-1007',
    signedDate: '2026-05-07',
    effectiveDate: '2026-08-12',
    powerLimitW: 1920,
    powerLimitNote: 'Signed May 7, 2026; Chapter 127, effective August 12, 2026 (Colorado General Assembly bill page). HOA protections count from January 1, 2027. The 1,920W cap is the highest of any state law found and comes from trackers (Bright Saver, Exact Solar) — the legislature summary page does not state a wattage.',
    sourceUrls: ['https://leg.colorado.gov/bills/hb26-1007', 'https://brightsaver.org/is-plug-in-solar-legal-/colorado'],
  },
  {
    state: 'Connecticut',
    status: 'Signed',
    bill: 'HB 5340 (Public Act 26-127)',
    signedDate: '2026-06-04',
    effectiveDate: '2026-10-01',
    powerLimitW: 1200,
    powerLimitNote: 'Corrected 2026-10-19: signed June 4, 2026 (Environment America, Bright Saver; pv magazine USA reported it June 5) — one tracker lists May 20, which is not supported. Effective October 1, 2026. 1,200W cap per Bright Saver and PluginSolarUS, not checked against the Public Act text.',
    sourceUrls: ['https://pv-magazine-usa.com/2026/06/05/connecticut-governor-signs-the-states-omnibus-2026-solar-bill/', 'https://environmentamerica.org/updates/gov-lamont-signs-solar-energy-bill/'],
  },
  {
    state: 'New York',
    status: 'Vetoed by governor',
    bill: 'SUNNY Act (A.9111C/S.8512C)',
    signedDate: null,
    effectiveDate: null,
    powerLimitW: 1200,
    powerLimitNote: "Passed both chambers May 28-29, 2026 (Senate 59-1, Assembly 89-47). VETOED by Gov. Kathy Hochul on December 19, 2026 (re-checked 2026-12-23; Canary Media: the first governor veto of a balcony solar bill). She said she supports plug-in solar but rejected the bill over unresolved fire safety concerns; her office said she will look for ways to advance the issue in 2027. Had it been signed, it would have taken effect 90 days later; owners would have notified the utility within 30 days; it would NOT have required landlords, co-ops or HOAs to allow devices. NOTE: the status union has no 'Vetoed' value, so `status` above still reads 'Passed legislature, awaiting governor signature' — that value is now false for New York and needs an owner decision (new union value or removing the row).",
    sourceUrls: ['https://pv-magazine-usa.com/2026/06/01/new-york-legislature-passes-sunny-act-plug-in-solar-legislation/', 'https://pv-magazine-usa.com/2026/07/30/new-york-plug-in-solar-advocates-rally-in-support-of-sunny-act/', 'https://www.canarymedia.com/articles/balcony-solar/new-york-plug-in-solar-bill-last-minute-veto', 'https://www.canarymedia.com/articles/solar/states-passing-balcony-solar-laws'],
  },
  {
    state: 'California',
    status: 'Signed',
    bill: 'SB 868 (Plug Into the Sun Act)',
    signedDate: '2026-09-30',
    effectiveDate: '2027-01-01',
    powerLimitW: 1200,
    powerLimitNote: 'Signed by Gov. Newsom September 30, 2026 (pv magazine USA, Electrek). Up to 1,200W combined AC output per dwelling, devices certified by UL or an equivalent testing lab; the utility-interconnection exemptions expire January 1, 2030. Effective date January 1, 2027 per trackers (standard California date; not stated in the press reports). Earlier bill analyses indicated it would not override landlord leases or HOA rules — not re-checked against the chaptered text.',
    sourceUrls: ['https://pv-magazine-usa.com/2026/10/01/newsom-signs-california-plug-in-solar-bill-establishing-the-nations-largest-balcony-solar-market/', 'https://electrek.co/2026/10/01/california-gives-the-green-light-to-balcony-solar/'],
  },
  {
    state: 'New Hampshire',
    status: 'Signed',
    bill: 'SB 540',
    signedDate: '2026-07-02',
    effectiveDate: '2027-01-01',
    powerLimitW: 1200,
    powerLimitNote: 'Chapter 262, signed July 2, 2026 by Gov. Kelly Ayotte (NH Bulletin/NHPR, NH Business Review, Valley News, trackers). Most provisions take effect January 1, 2027. Not yet in effect as of 2026-10-19.',
    sourceUrls: ['https://www.brightsaver.org/legislation-tracker', 'https://pluginsolarguide.com/'],
  },
  {
    state: 'Vermont',
    status: 'Signed',
    bill: 'S.202 / H.598',
    signedDate: '2026-06-16',
    effectiveDate: '2026-07-01',
    powerLimitW: 1200,
    powerLimitNote: 'Signed June 16, 2026 (PluginSolarUS, PluginSolarGuide), effective July 1, 2026. UL 3700 (or equivalent) certification explicitly required by statute; net metering explicitly excluded.',
    sourceUrls: ['https://pluginsolarus.com/learn/state-legislation-roundup-2026', 'https://www.brightsaver.org/legislation-tracker'],
  },
  {
    state: 'New Jersey',
    status: 'Signed',
    bill: 'Garden State Balcony Solar Act (S2368/A4836)',
    signedDate: '2026-09-01',
    effectiveDate: '2027-03-01',
    powerLimitW: 1200,
    powerLimitNote: 'Reported (pv magazine, 2026-09-02): devices of 400W or less are exempt from the UL listing requirement and from NEC/state building-code compliance; larger systems up to 1,200W must be listed or certified under UL 3700. Electrek (2026-09-01) describes the certification requirement without a 400W carve-out and mentions 400W relief only for building and wiring code, so the reports differ; the chapter text was not opened and the Governor\'s release states neither. Landlord/HOA bans: pv magazine says landlords and HOAs are restricted from prohibiting; per Electrek a landlord is barred only if the tenant pays the unit\'s electric bill.',
    sourceUrls: ['https://www.pv-magazine.com/2026/09/02/new-jersey-legalizes-plug-in-solar-up-to-1200-w/', 'https://electrek.co/2026/09/01/new-jersey-just-made-plug-in-solar-panels-legal/', 'https://www.nj.gov/governor/news/2026/approved/20260901a.shtml'],
  },
];

export const US_STATE_COUNT_NOTE =
  'State count moves monthly — New York status re-checked 2026-12-23 (vetoed December 19, 2026, Canary Media); state list re-checked 2026-11-27 against secondary trackers and press (individual signing/effective dates last checked 2026-10-19); originally verified 2026-10-19 (BSOL-12 next_refresh_due is +60 days, not the default 6-month semi_annual interval, for this reason). 10 states signed (Utah, Maine, Virginia, Maryland, Colorado, Connecticut, New Hampshire, Vermont, New Jersey, California — California SB 868 signed 2026-09-30); New York\'s SUNNY Act passed its legislature but was vetoed by Gov. Hochul on December 19, 2026 (fire safety concerns; her office said she will look for ways to advance the issue in 2027). In effect: Utah, Maine, Maryland, Colorado, Vermont, Connecticut. Signed but not yet in effect: Virginia (Jan 1 2027), California (Jan 1 2027), New Hampshire (Jan 1 2027), New Jersey (Mar 1 2027). Date disagreements between trackers remain for Virginia and Maryland — Colorado/Maryland dates were checked on the legislature bill pages, Connecticut via Environment America/Bright Saver; Maine\'s chapter text (Chapter 644) was read 2026-12-24 and its July 29, 2026 date comes from the Maine Legislature session summary (https://legislature.maine.gov/doc/12558; the Maine Senate release of that day says the same); Utah\'s enrolled HB 340 text (1,200W, effective May 7, 2025) was read 2026-12-24; New Jersey\'s March 1, 2027 date and 400W relief come from pv magazine (2026-09-02; Electrek, 2026-09-01, describes the UL requirement without a 400W carve-out) because the chapter text was not read; the other exact dates were not checked against enrolled bill text. Massachusetts H 5175 (energy bill with reported plug-in provisions) went to conference in July 2026; no enactment found as of 2026-11-27 (official bill page not reachable). DC: GRID Act passed a first Council vote, final vote pending (The Cooldown, 2026-11-16). Bright Saver headline on 2026-11-27: 11 passed, 2 active, 21 reintroduce in 2027, 16 not introduced.';

// ─── PER-COUNTRY / PER-REGION DATA ─────────────────────────────────────────────

export const COUNTRY_DATA: CountryEntry[] = [
  {
    country: 'United States',
    code: 'us',
    legalStatus: 'Varies by state/emirate/region',
    legalStatusNote:
      'No federal framework — legality determined state-by-state. See US_STATES for signed states and New York\'s vetoed bill (10 signed as of 2026-12-23; New York vetoed December 19, 2026). Most states neither explicitly permit nor prohibit; a handful have passed dedicated legislation.',
    powerLimitW: null,
    powerLimitNote: 'No federal cap; varies by state where legislation exists (Colorado highest at 1920W).',
    registrationRequired: 'Varies by state and utility — no uniform federal registration.',
    certification: US_FEDERAL_CERTIFICATION,
    avgYieldKwhPerKwp: null,
    avgYieldNote: 'Not independently verified for the US as a whole this pass — highly region-dependent (Southwest vs Northeast); use a per-state or per-climate-zone source, not a single US-wide figure.',
    typicalPrice: '$1,500–$2,000 for a typical 800W kit (budget kits from ~$900–$1,200)',
    typicalPriceVerified: true,
    sourceUrls: [
      'https://the-gadgeteer.com/2026/05/18/5-balcony-solar-kits-that-work-in-us-apartments-now/',
    ],
    lastVerified: '2026-07-02',
  },
  {
    country: 'Germany',
    code: 'de',
    legalStatus: 'Simplified regime per ADAC (read 2026-11-20)',
    legalStatusNote:
      'Read on 2026-07-02 in § 8 EEG 2023 (gesetze-im-internet.de), superseding the earlier reference-market flag. § 8 EEG 2023 is the governing statute for "Steckersolargeräte." Standard plug-in units (no integrated battery) qualify for the full simplified regime described below; storage-equipped balcony systems remain OUTSIDE this simplified regime and are registered with the grid operator (Netzbetreiber) as well as in MaStR; per the Verbraucherzentrale (read 2026-11-20) VDE-AR-N 4105 offers a simplified self-filed procedure (form F.1.2) up to 800W, but not every operator accepts it yet and operators may keep the earlier rule version until 1 March 2027 — a material caveat for any BSOL-08/09 content that discusses battery-equipped kits in a German context.',
    powerLimitW: 800,
    powerLimitNote:
      '800 VA inverter AC output cap, unchanged since the May 2024 Solarpaket I reform. Now dually anchored in two sources: § 8 EEG 2023 (legal ceiling) and DIN VDE V 0126-95 (technical/safety product standard, effective 2025-12-01 — the first dedicated EU product standard for plug-in solar devices). Confirmed current, no further change since 2024.',
    panelWattageCapWp: 2000,
    panelWattageCapNote:
      '2,000 Wp total module capacity cap, independent of and separate from the 800W inverter/AC limit — per § 8 EEG 2023 text. DIN VDE V 0126-95 (eff. 2025-12-01) adds a plug-type-dependent sub-limit: module power is capped at 960 Wp when connected via a standard household Schuko socket; the full 2,000 Wp requires a dedicated energy connector (e.g. Wieland).',
    meterNote:
      'A digital/bidirectional meter is not mandatory for operation — an old backward-spinning Ferraris meter is still tolerated temporarily, contingent on MaStR registration. The statutory swap-window commonly cited (~4 months) for the Messstellenbetreiber to install a two-way meter was NOT independently confirmed against primary MessEG/MsbG statute text this pass — flag as unverified/secondary-sourced if cited in article prose.',
    registrationRequired:
      'Marktstammdatenregister (MaStR) entry only — confirmed still the sole registration step. § 8 EEG 2023 text states no additional Netzbetreiber (grid operator) notification can be demanded beyond MaStR; the grid operator is informed automatically via MaStR data-sharing. Re-confirmed unchanged since the May 2024 reform.',
    certification: {
      standard: 'DIN VDE V 0126-95 (effective 2025-12-01) — first dedicated EU product/safety standard for Steckersolargeräte; supersedes reliance on VDE-AR-N 4105 alone for this category',
      available: true,
      note:
        'DIN VDE V 0126-95 mandates pre-assembled connection cables, clear install/warning instructions, and rapid voltage shutoff for shock protection. It explicitly EXCLUDES systems with integrated storage/batteries — a follow-up standard part for storage-equipped devices is in development but not yet published as of write-time.',
    },
    avgYieldKwhPerKwp: 1130,
    avgYieldNote: 'EU JRC PVGIS (PVGIS-SARAH3), Stuttgart 48.78 N 9.18 E, fixed south-facing 35 degree tilt, 14% system losses, horizon shading included; calculated 2026-11-20 (https://re.jrc.ec.europa.eu/pvg_tools/). Supersedes the earlier 1,003 figure whose primary source was not found. A vertical balcony railing yields less.',
    typicalPrice: '€250–€500 for a standard 800W kit; €600–€1,500 with battery storage',
    typicalPriceVerified: true,
    sourceUrls: [
      'https://www.adac.de/rund-ums-haus/energie/versorgung/balkonkraftwerk/',
      'https://www.gesetze-im-internet.de/eeg_2014/__8.html',
      'https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/gesetze-und-normen-fuer-steckersolar-was-gilt-was-gilt-noch-nicht-90740',
      'https://www.vde.com/en/press/press-releases/first-product-standard-for-plug-in-solar-devices',
      'https://www.dke.de/de/arbeitsfelder/energy/normenhinweise/faq-zur-dinvdev012695',
    ],
    lastVerified: '2026-11-20',
  },
  {
    country: 'Spain',
    code: 'es',
    legalStatus: 'No plug-in-specific regime in BOE text (read 2026-12-23)',
    legalStatusNote:
      'The BOE text of RD 244/2019 (read by PromptQuorum on 23 December 2026, https://www.boe.es/buscar/act.php?id=BOE-A-2019-5089) contains no plug-in-specific regime and does not use the words balcony or plug-in. It requires an anti-spill device for zero-export self-consumption (art. 4.1.a), exempts such generation from access and connection permits (art. 7.1.b.i) and sets 800 VA as the threshold above which zero-export generators connect through a dedicated circuit (ITC-BT-40 amendment). Art. 20.1 makes the autonomous communities responsible for registering installations. The text does not say whether a kit needs an installer certificate or a registry entry. General information, not legal advice.',
    powerLimitW: null,
    powerLimitNote: '800 VA: above it, a dedicated circuit is needed',
    registrationRequired: 'Not stated in RD 244/2019; ask your autonomous community',
    certification: {
      standard: 'VDE-AR-N 4105-certified microinverter + CE marking (no distinct Spanish-specific standard found)',
      available: true,
    },
    avgYieldKwhPerKwp: null,
    avgYieldNote: 'Spain-specific figure not obtained this pass; broader Mediterranean/southern Europe range (1,200–1,700 kWh/kWp) is a regional estimate, not Spain-specific — do not present as a precise Spain figure.',
    typicalPrice: '€589–€999 for a 600–800W kit',
    typicalPriceVerified: false, // price not re-checked since 2026-07-02 (header note); flag corrected 2026-12-23
    sourceUrls: [
      'https://www.boe.es/buscar/act.php?id=BOE-A-2019-5089',
      'https://wwwhatsnew.com',
      'https://elvecinosolar.es',
      'https://mejorkitsolares.com',
    ],
    lastVerified: '2026-07-02',
  },
  {
    country: 'Portugal',
    code: 'pt',
    legalStatus: 'Simplified regime per Portuguese govt release (2026-06-24)',
    legalStatusNote:
      'Decreto-Lei n.º 15/2022 (14 Jan 2022) governs UPAC self-consumption units; plug-in kits are treated as UPAC but the law\'s lowest power tier functions as a de facto simplified regime for them. Updated 2026-11-20: Decreto-Lei n.º 130/2026 (published 29 Jun 2026, in force 60 days later, i.e. 28 Aug 2026) raises that tier from 700W to 800W for systems with no grid injection (Portuguese government announcement 24 Jun 2026; CMS Portugal note for publication/entry-into-force dates). The 800W figure is taken from the government press release, not from the decree text itself.',
    powerLimitW: 800,
    powerLimitNote: '≤800W installed capacity (raised from 700W by Decreto-Lei n.º 130/2026, in force 28 Aug 2026; before that date 700W applied) is exempt from prior control, provided no grid export. Above that, up to 30kW, a simplified "Mera Comunicação Prévia" notification applies (30kW threshold not re-checked against the 2026 amendment); 30kW–1MW needs full registration.',
    registrationRequired: 'None for ≤800W with no grid injection (700W before 28 Aug 2026). Simplified online notification (Mera Comunicação Prévia) via DGEG portal above that, up to 30kW.',
    certification: {
      standard: 'Certified injection limiter for grid-tied units; DGEG-recognized technician required above the exempt tier (800W since 28 Aug 2026; 700W before)',
      available: true,
      note: 'No PT-specific product standard (VDE-equivalent) found — flagged uncertain.',
    },
    avgYieldKwhPerKwp: null,
    avgYieldNote: 'Portugal-specific figure not obtained this pass; likely similar to or higher than Spain given comparable latitude — do not assert a precise number without dedicated verification.',
    typicalPrice: '€290–€900 for a 600–800W plug & play kit',
    typicalPriceVerified: true,
    sourceUrls: [
      'https://files.dre.pt/1s/2022/01/01000/0000300185.pdf',
      'https://www.dgeg.gov.pt/pt/areas-setoriais/energia/energia-eletrica/producao-de-energia-eletrica/producao-descentralizada-autoconsumo-e-upp-mp-mn/autoconsumo-e-cer/3-enquadramento-legal/',
      'https://www.dgeg.gov.pt/pt/areas-setoriais/energia/energia-eletrica/producao-de-energia-eletrica/producao-descentralizada-autoconsumo-e-upp-mp-mn/autoconsumo-e-cer/1-pedido-de-inscricao-e-registo/',
    ],
    lastVerified: '2026-11-20',
  },
  {
    country: 'Brazil',
    code: 'br',
    legalStatus: 'Legal — falls under general solar rules, no dedicated carve-out',
    legalStatusNote:
      'No dedicated plug-in-solar law. Everything falls under ANEEL\'s general micro/mini-generation framework (REN 1.059/2023, implementing Lei 14.300/2022). Press explicitly confirms plug-in kits still have no specific regulation; small kits operate in an informally-tolerated gray zone rather than a codified exemption — ANEEL\'s formal process (interconnection request, technical study, bidirectional meter, INMETRO-certified inverter documentation) technically applies uniformly up to 75kW with no wattage carve-out documented.',
    powerLimitW: null,
    powerLimitNote: 'No official ANEEL wattage exemption threshold found (e.g. no 500W/1kW carve-out).',
    registrationRequired: 'Standard micro-geração connection request with the local distribution utility (concessionária) — same process as any rooftop system, no lighter tier for small plug-in kits.',
    certification: {
      standard: 'INMETRO-certified inverter + ABNT technical compliance',
      available: true,
    },
    avgYieldKwhPerKwp: null,
    avgYieldNote: 'Not obtained this pass — Brazil\'s tropical/equatorial latitude would likely yield higher than Mediterranean figures, but do not assert a number without dedicated verification.',
    typicalPrice: 'UNCERTAIN — no clean 400–600W plug-in kit BRL price found. Larger complete grid-tied kits with batteries: R$10,000–20,000. One ~600W portable option cited around R$5,000 (payback 4–6yr) but source quality uncertain.',
    typicalPriceVerified: false,
    sourceUrls: [
      'https://www2.aneel.gov.br/cedoc/ren20231059.pdf',
      'https://www.gov.br/aneel/pt-br/acesso-a-informacao/perguntas-frequentes/micro-e-minigeracao-distribuida',
      'https://www.correiobraziliense.com.br/cbradar/o-sistema-de-energia-solar-de-tomada-que-qualquer-pessoa-pode-instalar-e-que-dispensa-obras-gigantes-no-telhado/',
      'https://mittechreview.com.br/energia-solar-de-varanda/',
    ],
    lastVerified: '2026-07-02',
  },
  {
    country: 'Mexico',
    code: 'mx',
    legalStatus: 'Legal — falls under general solar rules, no dedicated carve-out',
    legalStatusNote:
      'No plug-in-solar-specific framework. All grid-tied PV, from the smallest plug-in unit up to 700kW, must go through the identical formal CFE interconnection contract process with a CRE-certified installer. The "trámite simplificado" 0.7MW (700kW) threshold (raised from 0.5MW per Mexico\'s Ley del Sector Eléctrico, DOF Mar 18 2025) is a permitting-tier boundary, NOT a small-system exemption — a 300W plug-in kit and a 690kW system face the same paperwork.',
    powerLimitW: null,
    powerLimitNote: 'No sub-kW exemption exists; 700kW is a permitting-complexity boundary, not a wattage cap relevant to balcony-scale systems.',
    registrationRequired: 'CFE interconnection contract (Contrato de Interconexión) via a CRE-certified installer — required for any grid-tied system regardless of size.',
    certification: {
      standard: 'NOM-001-SEDE-2012 (Art. 690), CFE spec G0100-04, inverter certified to IEEE 1547 / UL 1741',
      available: true,
    },
    avgYieldKwhPerKwp: null,
    avgYieldNote: 'Not obtained this pass.',
    typicalPrice: 'UNCERTAIN for small (300–800W) plug-in kits in MXN — only larger CFE-interconnection kits found (~$60,000–$132,490 MXN for 1.75–10kW systems).',
    typicalPriceVerified: false,
    sourceUrls: [
      'https://evoluo.mx/limite-interconexion-cfe-paneles-solares/',
      'https://www.gob.mx/cre/articulos/generacion-distribuida-102284',
      'https://lapem.cfe.gob.mx/normas/pdfs/f/G0100-04.pdf',
    ],
    lastVerified: '2026-07-02',
  },
  {
    country: 'Gulf / MENA (UAE + Saudi Arabia)',
    code: 'gulf-mena',
    legalStatus: 'Unregulated / nascent — no explicit permission or prohibition',
    legalStatusNote:
      'Neither country has a dedicated plug-in solar rule. UAE: secondary guides report that utility approval is required before any grid connection, with no documented exemption for small plug-in units; a legal database copy of Cabinet Resolution No. 103 of 2022 lists fines of AED 3,000 to 30,000 for not following connection requirements. Saudi Arabia: the SERA Renewable Energy Regulation for Self-Consumption (November 2026) covers 1 kW to 50 MW and sets no rule either way below 1 kW.',
    powerLimitW: null,
    powerLimitNote: 'No plug-in limit set; the Saudi self-consumption rule starts at 1 kW',
    registrationRequired: 'UAE: utility approval before connection (DEWA, TAQA Distribution, SEWA, EtihadWE). Saudi Arabia: 1 to 11 kW is notified to the service provider; below 1 kW not addressed by the SERA regulation.',
    certification: {
      standard: 'No Gulf-specific plug-in standard identified (no UL 3700 equivalent) in either UAE or Saudi Arabia',
      available: false,
    },
    avgYieldKwhPerKwp: null,
    avgYieldNote: 'Not obtained this pass — Gulf high-sun conditions would presumably yield very high figures, but do not assert a number without dedicated verification.',
    typicalPrice: 'UNCERTAIN — no dedicated small plug-in-kit AED/SAR pricing found in either market. General panel-only pricing: AED 2.50–4.00/watt (UAE); SAR 20,000–60,000 general residential system (Saudi). This segment does not yet appear commercially established with published Gulf-market pricing.',
    typicalPriceVerified: false,
    sourceUrls: [
      'https://www.uqn.gov.sa/decisions-and-regulations/4002394',
      'https://lexaidxb.com/en/legislations/uae-1573',
      'https://www.surgepv.com/solar-compliance/uae',
      'https://www.dewa.gov.ae/en/consumer/solar-community/shams-dubai/shams-dubai-faq',
    ],
    lastVerified: '2026-12-20',
  },
];

export function getCountryData(code: string): CountryEntry | undefined {
  return COUNTRY_DATA.find((c) => c.code === code);
}
