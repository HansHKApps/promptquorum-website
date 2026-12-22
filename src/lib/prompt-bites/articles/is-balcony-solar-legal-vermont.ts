// Slug: is-balcony-solar-legal-vermont
// EXCEPTION to PROMPT_BITES_WRITING_GUIDE.md: part of the balcony-solar
// state-regulation batch. See is-balcony-solar-legal-utah.ts header for
// the full exception rationale. Legal facts are taken from the text of Vermont Act 149 (S.202)
// as enacted (30 V.S.A. § 201(9) and § 256, 24 V.S.A. § 4413(g), 27 V.S.A. § 544).
import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'US Balcony Solar Regulation',
    heroImage: '/images/is-balcony-solar-legal-vermont-overview-hero-en.webp',
    title: 'Is Plug-In (Balcony) Solar Legal in Vermont?',
    dateModified: '2026-12-22',
    seoTitle: 'Is Plug-In Solar Legal in Vermont? Act 149 Rules, 1,200 W',
    metaDescription: 'Vermont Act 149 (S.202) took effect July 1, 2026: 1,200 W cap per meter, smart meter needed, UL 3700 in the definition, no net metering. Quick answer.',
    publishDate: '2026-07-16',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    current_hardware_mentioned: ['EcoFlow STREAM Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'US renters and homeowners checking whether balcony solar is legal in Vermont',
    affiliateDisclosure: true,
    affiliatePage: true,
    parentArticle: '/balcony-solar/balcony-solar-legal-us-states',
    siblingBites: [
      'is-balcony-solar-legal-utah',
      'is-balcony-solar-legal-maine',
      'is-balcony-solar-legal-virginia',
      'is-balcony-solar-legal-maryland',
      'is-balcony-solar-legal-colorado',
      'is-balcony-solar-legal-new-hampshire',
      'is-balcony-solar-legal-connecticut',
      'is-balcony-solar-legal-new-jersey',
      'is-balcony-solar-legal-california',
      'is-balcony-solar-legal-new-york',
    ],
    is_living_page: false,
    leadAnswerBlock: '<strong>Per the enacted text of Vermont Act 149 (S.202), in effect since July 1, 2026, plug-in solar of up to 1,200 W per meter is allowed on smart-meter systems without net metering, if the device meets a definition that names UL 3700. This is not legal advice.</strong>',
    quickAnswerTop: {
      en: {
        question: 'Is plug-in (balcony) solar legal in Vermont?',
        answer: 'Vermont Act 149 (S.202), in effect since July 1, 2026, permits plug-in solar with at most 1,200 W combined inverter capacity per meter and no interconnection agreement. Devices must meet the Act\'s definition, including UL 3700, and use a smart meter. Net metering is excluded.',
        bullets: [
          'Act 149 (S.202) signed June 16, 2026; in effect since July 1, 2026 (Sec. 6 of the Act)',
          'Cap of 1,200 W combined inverter capacity per electric meter; smart meter required',
          'UL 3700 is part of the Act\'s device definition; PromptQuorum could not confirm a certified kit on sale for Vermont (read December 22, 2026)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Vermont Act 149 (S.202) was signed on June 16, 2026 and has been in effect since July 1, 2026. H.598, a House bill on portable solar, was only referred to committee.',
          'Under 30 V.S.A. § 256(a), a customer may install plug-in photovoltaic devices of up to 1,200 W combined inverter capacity per electric meter, and only on systems that use smart meters.',
          'A compliant installation needs no interconnection agreement, no prior utility approval and no utility fee (§ 256(b)-(c)); net metering is excluded (§ 256(e)).',
          'Tenants give the landlord at least 10 days\' notice (§ 256(g)); the Act also reaches deed covenants (27 V.S.A. § 544) and municipal zoning bylaws (24 V.S.A. § 4413(g)).',
          'The Act\'s device definition names UL 3700 or an equivalent certification. Hoymiles announced a system-level UL 3700 certification on December 16, 2026; PromptQuorum could not confirm that a certified kit is on sale for Vermont.',
        ],
      },
      body1: {
        title: 'What Does Vermont Act 149 (S.202) Require?',
        content: [
          '<strong>Vermont Act 149 adds 30 V.S.A. § 256, which lets a customer install one or more plug-in photovoltaic devices per electric meter, up to 1,200 W combined inverter capacity, and only on systems that use smart meters.</strong> According to § 256(b)-(c), such an installation is not subject to the § 248 review (certificate of public good), needs no interconnection agreement with the utility, and the utility may not require its approval, an installation fee or extra controls beyond what the device integrates. Under § 256(d), a utility may still recover costs of service overloading caused by a device.',
          'The Act\'s definition (30 V.S.A. § 201(9)) covers a device that is designed to connect through a cord plugged into a receptacle, has a feature that stops it from energizing the building\'s wiring during an outage, complies with UL 3700 by UL Solutions or an equivalent certification by another Nationally Recognized Testing Laboratory (NRTL), is installed and operated in line with IEEE 1547-2018 or a successor standard, and connects to a building that is connected to the grid. PromptQuorum read the text of the Act as enacted on December 22, 2026, from an Internet Archive copy of the enrolled PDF (captured August 7, 2026), because the legislature’s site refused automated access.',
        ],
        columns: ['Field', 'Vermont Act 149 (S.202)'],
        rows: [
          { Field: 'Signed / effective', 'Vermont Act 149 (S.202)': 'Jun 16, 2026 / Jul 1, 2026' },
          { Field: 'Capacity cap', 'Vermont Act 149 (S.202)': '1,200 W combined inverter capacity per meter' },
          { Field: 'Meter', 'Vermont Act 149 (S.202)': 'Smart meters only (§ 256(a))' },
          { Field: 'Utility steps', 'Vermont Act 149 (S.202)': 'No interconnection agreement, approval or fee' },
          { Field: 'Certification', 'Vermont Act 149 (S.202)': 'UL 3700 or equivalent NRTL, in the definition' },
          { Field: 'Net metering', 'Vermont Act 149 (S.202)': 'Not eligible; exports not paid' },
          { Field: 'Tenants', 'Vermont Act 149 (S.202)': '10 days\' notice to the landlord' },
          { Field: 'HOAs and towns', 'Vermont Act 149 (S.202)': 'Covenants (§ 544) and zoning bylaws covered' },
        ],
        tableFormat: true,
        callouts: [
          { type: 'note', text: 'This page summarizes the cited Act text for information. It is not legal or electrical advice; for a specific home, lease or HOA rule, ask a Vermont attorney or a licensed electrician.' },
        ],
      },
      body2: {
        title: 'What Does Act 149 Say About Landlords, HOAs and Towns?',
        content: [
          '<strong>Under 30 V.S.A. § 256(g), a tenant gives the landlord at least 10 days\' notice before installing a plug-in device, and the landlord has 10 days to respond with reasonable restrictions.</strong> The Act names as an example that the tenant pays for required electrical work and hires a licensed electrician. If the landlord does not respond within 10 days, the tenant may proceed. A tenant may not do or hire electrical work for the installation without the landlord\'s permission, and a landlord cannot be compelled to perform or pay for electrical work.',
          'Section 4 of the Act amends 27 V.S.A. § 544, so deed restrictions, covenants and similar binding agreements may not prohibit or have the effect of prohibiting a plug-in device appurtenant to buildings on the covered lots; the section\'s exception for patio railings in condominiums, cooperatives and apartments does not apply to plug-in devices. Section 3 amends 24 V.S.A. § 4413(g), so a municipal zoning bylaw may not regulate the installation, operation and maintenance of a plug-in device. In a public building, § 256(f) requires use in line with the Fire and Building Safety Code. How these provisions apply to one specific association rule is a question for a Vermont attorney.',
        ],
      },
      body3: {
        title: 'Smart Meters, Utilities and House Wiring',
        content: [
          '<strong>Section 256(a) says plug-in devices shall only be connected to systems using smart meters.</strong> PromptQuorum did not find a list of which Vermont customers have one, so ask your utility, for example Green Mountain Power, Vermont Electric Cooperative or Burlington Electric Department. A search limited to those utilities’ websites on December 22, 2026 returned no page on plug-in solar; PromptQuorum did not read those sites page by page. The Act text has no utility-notice requirement, and VECAN, a Vermont advocacy group, reports the same.',
          'The Act text has no dedicated-circuit or electrician-installation requirement; § 256(a) asks that the device is temporarily but securely attached to the ground or a structure. Vermont Public reported on April 20, 2026 that electricians raised fire concerns about older wiring and that electrical workers and firefighters had asked for a dedicated circuit while the bill was pending. UL Solutions lists overcurrent, backfeed and GFCI compatibility among its residential safety concerns for plug-in photovoltaic systems (webinar page dated March 18, 2026). A licensed electrician can check the circuit before anything is plugged in.',
        ],
      },
      body4: {
        title: 'UL 3700, Available Products and the Electrical Code',
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=EcoFlow%20STREAM%20Ultra',
            productName: 'EcoFlow STREAM Ultra',
            productCategory: 'balcony-solar-battery',
            priceRange: '1499-1599',
            label: 'Check EcoFlow STREAM Ultra price on Amazon',
          },
        ],
        content: [
          '<strong>The Act\'s definition requires UL 3700 certification by UL Solutions or an equivalent NRTL, so the date a certified kit exists matters.</strong> UL Solutions announced its UL 3700 program on January 8, 2026 and describes UL 3700 as an Outline of Investigation. Hoymiles announced on December 16, 2026 what it calls the first system-level UL 3700 certification for a plug-in kit. pv magazine USA (December 17, 2026) names CSA Group as the certifier, lists a fixed set of components and reports microinverter-level certifications from other vendors; a microinverter certificate alone does not cover a full kit. Hoymiles’ own release names the certifier only as “UL”; PromptQuorum could not resolve the difference. PromptQuorum did not read the certificate itself.',
          'PromptQuorum could not confirm that any certified kit is on sale for Vermont homes. EcoFlow\'s US product page for the STREAM Ultra (read December 22, 2026) lists plug-in installation as permitted in Utah, Maryland, Connecticut and Colorado, not Vermont, and showed the product as sold out. A footnote on the same page limits both the sale and the plug-and-play installation of this product to Utah, which does not match that four-state list; PromptQuorum could not resolve the difference. The link above is a plain product link, not a claim that any kit is certified or available in Vermont.',
          'For the National Electrical Code, pv magazine USA (op-ed by the founders of GismoPower, October 28, 2026) says the code has no definition for plug-in solar. NFPA published six proposed Tentative Interim Amendments (Nos. 1951 to 1956) on October 22, 2026; NFPA memos dated December 3, 2026 state that each did not pass the Code-Making Panel 4 ballot, with an appeal closing date of December 8, 2026. PromptQuorum did not find whether an appeal was filed, or which NEC edition Vermont enforces.',
          '<strong>Want to compare hardware?</strong> See the <a href="/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">current US home-battery picks for balcony solar</a> or the <a href="/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">EcoFlow vs. Anker vs. Zendure ecosystem comparison</a>.',
        ],
      },
      body5: {
        title: 'What Can a Vermont Household Expect to Save?',
        content: [
          '<strong>Savings come only from electricity the household uses while the device produces, because § 256(e) pays nothing for exports.</strong> The US Energy Information Administration lists a Vermont average residential price of 25.77 cents per kWh for October 2026 and 24.65 cents for October 2025 (Electric Power Monthly, Table 5.6.A, read December 22, 2026). PromptQuorum has no Vermont yield figure, because output depends on roof, balcony orientation, shade and season.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About Vermont Balcony Solar',
        faqs: [
          {
            q: 'Does Vermont require UL 3700 certification?',
            a: 'Act 149\'s definition of a plug-in photovoltaic device (30 V.S.A. § 201(9)(C)) requires compliance with UL 3700 by UL Solutions or an equivalent certification by another NRTL, plus installation and operation in line with IEEE 1547-2018. Hoymiles announced a system-level certification on December 16, 2026; PromptQuorum could not confirm a certified kit on sale in Vermont.',
          },
          {
            q: 'Do I need to tell my utility or sign an interconnection agreement?',
            a: 'According to § 256(b)-(c), a compliant installation needs no interconnection agreement, no prior utility approval and no installation fee. The Act text contains no utility-notice requirement. Section 256(a) does require a smart meter.',
          },
          {
            q: 'Can I get paid for excess solar power I export in Vermont?',
            a: 'No. Under § 256(e), a plug-in device is not eligible for net metering, exported generation is not compensated, and a customer who has a net metering system cannot also install a plug-in device.',
          },
          {
            q: 'Can my landlord stop me from installing a plug-in device in Vermont?',
            a: 'Under § 256(g), a tenant gives at least 10 days\' notice, and the landlord may respond within 10 days with reasonable restrictions, such as the tenant paying for required electrical work with a licensed electrician. If the landlord does not respond within 10 days, the tenant may proceed. How this applies to a specific lease is a question for a Vermont attorney.',
          },
          {
            q: 'Can my HOA or town ban a plug-in device in Vermont?',
            a: 'Act 149 amends 27 V.S.A. § 544 (deed restrictions and covenants) and 24 V.S.A. § 4413(g) (municipal zoning bylaws) to cover plug-in devices. Whether a specific association rule falls under these provisions is a question for a Vermont attorney.',
          },
          {
            q: 'Do I need a smart meter for plug-in solar in Vermont?',
            a: 'Section 256(a) says plug-in devices shall only be connected to systems using smart meters. PromptQuorum did not find a list of which customers have one; ask your utility.',
          },
          {
            q: 'Is Vermont\'s law already in effect?',
            a: 'Yes. Act 149 took effect on July 1, 2026 (Sec. 6), after the Governor signed it on June 16, 2026. The bill that carried it was S.202; the status page for H.598, a House bill on portable solar, shows only referral to committee on January 7, 2026 (Internet Archive copy captured September 10, 2026).',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Related Reading',
        items: [
          '[Balcony Solar Legal in the US: State-by-State Overview](/balcony-solar/balcony-solar-legal-us-states) — all states with plug-in solar laws',
          '[Is Balcony Solar Legal in New Hampshire?](/prompt-bites/is-balcony-solar-legal-new-hampshire) — the neighboring state\'s law',
          '[Is Balcony Solar Legal in Maine?](/prompt-bites/is-balcony-solar-legal-maine) — a New England state with a dedicated-circuit rule for larger systems',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Vermont General Assembly: Act 149 (S.202) as enacted](https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT149/ACT149%20As%20Enacted.pdf) — statute text, signed June 16, 2026, effective July 1, 2026',
          '[Internet Archive copy of Act 149 as enacted](http://web.archive.org/web/20260807090320/https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT149/ACT149%20As%20Enacted.pdf) — PDF copy captured August 7, 2026, the file PromptQuorum read',
          '[Vermont General Assembly: S.202 bill status](https://legislature.vermont.gov/bill/status/2026/S.202) — signed by the Governor June 16, 2026',
          '[Vermont General Assembly: H.598 bill status](https://legislature.vermont.gov/bill/status/2026/H.598) — referred to committee January 7, 2026',
          '[UL Solutions: UL 3700 program announcement](https://www.ul.com/news/ul-solutions-debuts-testing-and-certification-framework-safer-plug-solar-across-united-states) — January 8, 2026',
          '[UL Solutions: plug-in photovoltaic systems, residential safety concerns](https://www.ul.com/resources/plug-photovoltaic-systems-residential-safety-concerns) — webinar page, March 18, 2026',
          '[Hoymiles press release on pv magazine USA](https://pv-magazine-usa.com/press-releases/hoymiles-achieves-first-ul-3700-system-level-certification-for-plug-in-solar-in-the-us/) — December 16, 2026',
          '[pv magazine USA: Hoymiles system-level UL 3700 certification](https://pv-magazine-usa.com/2026/12/17/hoymiles-says-it-has-achieved-the-first-ever-system-level-ul-3700-certification-for-a-plug-in-solar-kit/) — December 17, 2026',
          '[NFPA: Proposed TIA No. 1951 final ballot results](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_2020_2023_2026_NEC_P04_Log1951_BallotFinal.pdf) — memo of December 3, 2026; Nos. 1952 to 1956 use the same file naming',
          '[pv magazine USA: NEC has no definition for plug-in solar](https://pv-magazine-usa.com/2026/10/28/our-national-electrical-code-has-no-definition-for-plug-in-solar-six-amendments-would-give-it-one/) — op-ed by the founders of GismoPower, October 28, 2026',
          '[Vermont Public: plug-in solar panels in New England](https://www.vermontpublic.org/local-news/2026-04-20/plug-in-solar-panels-new-england) — April 20, 2026',
          '[VECAN: plug-in solar in Vermont](https://www.vecan.net/energynews/plug-in-solar-coming-soon-to-a-porch-balcony-or-backyard-near-you) — summary of Act 149 for customers',
          '[EcoFlow: STREAM Ultra US product page](https://us.ecoflow.com/products/stream-ultra) — states listed for plug-in installation, read December 22, 2026',
          '[US EIA: Electric Power Monthly, Table 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=table_5_06_a) — average residential price by state, October 2026',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'US Balcony Solar Regulation',
    heroImage: '/images/is-balcony-solar-legal-vermont-overview-hero-de.webp',
    title: 'Ist Balkonsolar (Plug-in-Solar) in Vermont legal?',
    dateModified: '2026-12-22',
    seoTitle: 'Balkonsolar in Vermont legal? Act 149: Regeln, 1.200 W',
    metaDescription: 'Vermonts Act 149 (S.202) gilt seit 1. Juli 2026: 1.200 W je Zähler, Smart Meter nötig, UL 3700 in der Definition, kein Net Metering. Kurzantwort.',
    publishDate: '2026-07-16',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    current_hardware_mentioned: ['EcoFlow STREAM Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'US-Mieter und Hauseigentümer, die prüfen, ob Balkonsolar in Vermont legal ist',
    affiliateDisclosure: true,
    parentArticle: '/de/balcony-solar/balcony-solar-legal-us-states',
    siblingBites: [
      'is-balcony-solar-legal-utah',
      'is-balcony-solar-legal-maine',
      'is-balcony-solar-legal-virginia',
      'is-balcony-solar-legal-maryland',
      'is-balcony-solar-legal-colorado',
      'is-balcony-solar-legal-new-hampshire',
      'is-balcony-solar-legal-connecticut',
      'is-balcony-solar-legal-new-jersey',
      'is-balcony-solar-legal-california',
      'is-balcony-solar-legal-new-york',
    ],
    is_living_page: false,
    leadAnswerBlock: '<strong>Nach dem verabschiedeten Text von Vermonts Act 149 (S.202), in Kraft seit dem 1. Juli 2026, sind Plug-in-Solargeräte bis 1.200 W je Zähler an Smart-Meter-Anlagen ohne Net Metering zulässig, wenn sie einer Definition mit UL 3700 entsprechen. Das ist keine Rechtsberatung.</strong>',
    quickAnswerTop: {
      de: {
        question: 'Ist Balkonsolar (Plug-in-Solar) in Vermont legal?',
        answer: 'Vermonts Act 149 (S.202) gilt seit dem 1. Juli 2026 und erlaubt Plug-in-Solargeräte bis 1.200 W gesamter Wechselrichterleistung je Zähler ohne Netzanschlussvereinbarung. Die Geräte müssen der Definition des Gesetzes entsprechen, einschließlich UL 3700, und über einen Smart Meter angeschlossen sein. Net Metering ist ausgeschlossen.',
        bullets: [
          'Act 149 (S.202) am 16. Juni 2026 unterzeichnet; seit 1. Juli 2026 in Kraft (Sec. 6 des Gesetzes)',
          'Obergrenze von 1.200 W gesamter Wechselrichterleistung je Stromzähler; Smart Meter erforderlich',
          'UL 3700 gehört zur Gerätedefinition des Gesetzes; PromptQuorum konnte kein zertifiziertes Set im Verkauf für Vermont bestätigen (gelesen am 22. Dezember 2026)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Vermonts Act 149 (S.202) wurde am 16. Juni 2026 unterzeichnet und gilt seit dem 1. Juli 2026. H.598, ein Gesetzentwurf des Repräsentantenhauses zu tragbarer Solartechnik, wurde nur an einen Ausschuss überwiesen.',
          'Nach 30 V.S.A. § 256(a) darf ein Kunde Plug-in-Photovoltaikgeräte mit bis zu 1.200 W gesamter Wechselrichterleistung je Stromzähler installieren, und zwar nur an Anlagen mit Smart Metern.',
          'Eine gesetzeskonforme Installation braucht keine Netzanschlussvereinbarung, keine vorherige Zustimmung des Versorgers und keine Gebühr (§ 256(b)-(c)); Net Metering ist ausgeschlossen (§ 256(e)).',
          'Mieter informieren den Vermieter mindestens 10 Tage vorher (§ 256(g)); das Gesetz betrifft außerdem Grundstücksvereinbarungen (27 V.S.A. § 544) und kommunale Bebauungsvorschriften (24 V.S.A. § 4413(g)).',
          'Die Gerätedefinition des Gesetzes nennt UL 3700 oder eine gleichwertige Zertifizierung. Hoymiles gab am 16. Dezember 2026 eine UL-3700-Zertifizierung auf Systemebene bekannt; PromptQuorum konnte nicht bestätigen, dass ein zertifiziertes Set für Vermont im Verkauf ist.',
        ],
      },
      body1: {
        title: 'Was schreibt Vermonts Act 149 (S.202) vor?',
        content: [
          '<strong>Vermonts Act 149 fügt 30 V.S.A. § 256 hinzu: Ein Kunde darf je Stromzähler ein oder mehrere Plug-in-Photovoltaikgeräte mit bis zu 1.200 W gesamter Wechselrichterleistung installieren, und zwar nur an Anlagen mit Smart Metern.</strong> Nach § 256(b)-(c) unterliegt eine solche Installation nicht dem Verfahren nach § 248 (Certificate of Public Good), braucht keine Netzanschlussvereinbarung mit dem Versorger, und der Versorger darf weder seine Zustimmung, eine Installationsgebühr noch zusätzliche Steuerungen über das im Gerät Integrierte hinaus verlangen. Nach § 256(d) darf ein Versorger Kosten einer Überlastung des Anschlusses durch ein Gerät weiterhin geltend machen.',
          'Die Definition des Gesetzes (30 V.S.A. § 201(9)) erfasst ein Gerät, das für den Anschluss über ein in eine Steckdose gestecktes Kabel ausgelegt ist, über eine Funktion verhindert, bei einem Stromausfall das Gebäudenetz unter Spannung zu setzen, UL 3700 von UL Solutions oder eine gleichwertige Zertifizierung eines anderen Nationally Recognized Testing Laboratory (NRTL) erfüllt, nach IEEE 1547-2018 oder einem Nachfolgestandard installiert und betrieben wird und an ein Gebäude mit Netzanschluss angeschlossen ist. PromptQuorum hat den verabschiedeten Gesetzestext am 22. Dezember 2026 anhand einer Kopie des PDF im Internet Archive (erfasst am 7. August 2026) gelesen, weil die Website der Legislative automatisierte Zugriffe abwies.',
        ],
        columns: ['Feld', 'Vermont Act 149 (S.202)'],
        rows: [
          { Feld: 'Unterzeichnet / in Kraft', 'Vermont Act 149 (S.202)': '16. Juni 2026 / 1. Juli 2026' },
          { Feld: 'Leistungsgrenze', 'Vermont Act 149 (S.202)': '1.200 W Wechselrichterleistung je Zähler' },
          { Feld: 'Zähler', 'Vermont Act 149 (S.202)': 'Nur Smart Meter (§ 256(a))' },
          { Feld: 'Schritte beim Versorger', 'Vermont Act 149 (S.202)': 'Keine Vereinbarung, Zustimmung oder Gebühr' },
          { Feld: 'Zertifizierung', 'Vermont Act 149 (S.202)': 'UL 3700 oder gleichwertig (NRTL), in der Definition' },
          { Feld: 'Net Metering', 'Vermont Act 149 (S.202)': 'Nicht zulässig; Einspeisung nicht vergütet' },
          { Feld: 'Mieter', 'Vermont Act 149 (S.202)': '10 Tage Vorankündigung an den Vermieter' },
          { Feld: 'HOAs und Gemeinden', 'Vermont Act 149 (S.202)': 'Covenants (§ 544) und Bebauungsvorschriften erfasst' },
        ],
        tableFormat: true,
        callouts: [
          { type: 'note', text: 'Diese Seite fasst den zitierten Gesetzestext zur Information zusammen. Sie ist keine Rechts- oder Elektroberatung; für ein bestimmtes Haus, einen Mietvertrag oder eine HOA-Regel fragen Sie einen Rechtsanwalt in Vermont oder eine Elektrofachkraft.' },
        ],
      },
      body2: {
        title: 'Was sagt Act 149 zu Vermietern, HOAs und Gemeinden?',
        content: [
          '<strong>Nach 30 V.S.A. § 256(g) informiert ein Mieter den Vermieter mindestens 10 Tage vor der Installation eines Plug-in-Geräts, und der Vermieter hat 10 Tage Zeit, mit angemessenen Einschränkungen zu antworten.</strong> Das Gesetz nennt als Beispiel, dass der Mieter erforderliche Elektroarbeiten bezahlt und eine zugelassene Elektrofachkraft beauftragt. Antwortet der Vermieter innerhalb von 10 Tagen nicht, darf der Mieter fortfahren. Ein Mieter darf für die Installation ohne Erlaubnis des Vermieters keine Elektroarbeiten ausführen oder beauftragen, und ein Vermieter kann nicht gezwungen werden, Elektroarbeiten auszuführen oder zu bezahlen.',
          'Abschnitt 4 des Gesetzes ändert 27 V.S.A. § 544: Grundstücksbeschränkungen, Covenants und ähnliche bindende Vereinbarungen dürfen ein Plug-in-Gerät an Gebäuden auf den erfassten Grundstücken weder verbieten noch faktisch verbieten; die Ausnahme dieses Paragrafen für Balkongeländer in Eigentumswohnanlagen, Genossenschaften und Mehrfamilienhäusern gilt nicht für Plug-in-Geräte. Abschnitt 3 ändert 24 V.S.A. § 4413(g): Eine kommunale Bebauungsvorschrift darf Installation, Betrieb und Wartung eines Plug-in-Geräts nicht regeln. In einem öffentlichen Gebäude verlangt § 256(f) die Nutzung gemäß dem Fire and Building Safety Code. Wie diese Vorschriften auf eine bestimmte Regel einer Eigentümergemeinschaft anzuwenden sind, klärt ein Rechtsanwalt in Vermont.',
        ],
      },
      body3: {
        title: 'Smart Meter, Versorger und Hausverkabelung',
        content: [
          '<strong>Nach § 256(a) dürfen Plug-in-Geräte nur an Anlagen angeschlossen werden, die Smart Meter nutzen.</strong> PromptQuorum hat keine Liste gefunden, welche Kunden in Vermont einen haben; fragen Sie Ihren Versorger, zum Beispiel Green Mountain Power, Vermont Electric Cooperative oder Burlington Electric Department. Eine auf die Websites dieser Versorger beschränkte Suche am 22. Dezember 2026 lieferte keine Seite zu Plug-in-Solar; PromptQuorum hat diese Websites nicht Seite für Seite gelesen. Der Gesetzestext enthält keine Meldepflicht gegenüber dem Versorger, und VECAN, eine Interessengruppe in Vermont, berichtet dasselbe.',
          'Der Gesetzestext enthält keine Pflicht zu einem eigenen Stromkreis oder zur Installation durch eine Elektrofachkraft; § 256(a) verlangt, dass das Gerät vorübergehend, aber sicher am Boden oder an einer Struktur befestigt ist. Vermont Public berichtete am 20. April 2026, Elektriker hätten Brandrisiken bei älterer Verkabelung angesprochen, und Elektroarbeiter und Feuerwehrleute hätten während des Gesetzgebungsverfahrens einen eigenen Stromkreis gefordert. UL Solutions nennt Überstrom, Rückspeisung und die Verträglichkeit mit FI-Schutzschaltern (GFCI) als Sicherheitsbedenken für Plug-in-Photovoltaiksysteme im Wohnbereich (Webinar-Seite vom 18. März 2026). Eine Elektrofachkraft kann den Stromkreis prüfen, bevor etwas eingesteckt wird.',
        ],
      },
      body4: {
        title: 'UL 3700, erhältliche Produkte und der Electrical Code',
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=EcoFlow%20STREAM%20Ultra',
            productName: 'EcoFlow STREAM Ultra',
            productCategory: 'balcony-solar-battery',
            priceRange: '1499-1599',
            label: 'EcoFlow STREAM Ultra bei Amazon ansehen',
          },
        ],
        content: [
          '<strong>Die Definition des Gesetzes verlangt eine UL-3700-Zertifizierung durch UL Solutions oder ein gleichwertiges NRTL; deshalb ist wichtig, ab wann ein zertifiziertes Set existiert.</strong> UL Solutions kündigte sein UL-3700-Programm am 8. Januar 2026 an und beschreibt UL 3700 als Outline of Investigation. Hoymiles gab am 16. Dezember 2026 bekannt, was das Unternehmen als erste UL-3700-Zertifizierung auf Systemebene für ein Plug-in-Set bezeichnet. pv magazine USA (17. Dezember 2026) nennt CSA Group als Zertifizierer, listet eine feste Komponentenauswahl und berichtet über Zertifizierungen von Mikrowechselrichtern anderer Hersteller; ein Zertifikat nur für den Mikrowechselrichter deckt kein komplettes Set ab. Die Mitteilung von Hoymiles selbst nennt den Zertifizierer nur als „UL“; PromptQuorum konnte die Abweichung nicht auflösen. PromptQuorum hat das Zertifikat selbst nicht gelesen.',
          'PromptQuorum konnte nicht bestätigen, dass ein zertifiziertes Set für Haushalte in Vermont im Verkauf ist. EcoFlows US-Produktseite zum STREAM Ultra (gelesen am 22. Dezember 2026) nennt die Plug-in-Installation als zulässig in Utah, Maryland, Connecticut und Colorado, nicht in Vermont, und zeigte das Produkt als ausverkauft. Eine Fußnote auf derselben Seite besagt, das Produkt sei nur in Utah zum Kauf und für die Plug-and-Play-Installation verfügbar, was nicht zu dieser Vier-Staaten-Liste passt; PromptQuorum konnte die Abweichung nicht auflösen. Der Link oben ist ein reiner Produktlink und keine Aussage, dass ein Set in Vermont zertifiziert oder erhältlich ist.',
          'Zum National Electrical Code schreibt pv magazine USA (Gastbeitrag der GismoPower-Gründer vom 28. Oktober 2026), der Code enthalte keine Definition für Plug-in-Solar. NFPA veröffentlichte am 22. Oktober 2026 sechs vorgeschlagene Tentative Interim Amendments (Nr. 1951 bis 1956); NFPA-Memos vom 3. Dezember 2026 halten fest, dass keines die Abstimmung im Code-Making Panel 4 bestanden hat, mit einer Einspruchsfrist bis zum 8. Dezember 2026. PromptQuorum hat nicht gefunden, ob Einspruch eingelegt wurde oder welche NEC-Ausgabe Vermont anwendet.',
          '<strong>Hardware vergleichen?</strong> Sehen Sie sich die <a href="/de/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">aktuellen US-Heimbatterie-Empfehlungen für Balkonsolar</a> oder den <a href="/de/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">Ökosystemvergleich EcoFlow vs. Anker vs. Zendure</a> an.',
        ],
      },
      body5: {
        title: 'Was kann ein Haushalt in Vermont sparen?',
        content: [
          '<strong>Ersparnis entsteht nur durch Strom, den der Haushalt verbraucht, während das Gerät erzeugt, weil § 256(e) für Einspeisung nichts vergütet.</strong> Die US-Energieinformationsbehörde EIA nennt für Vermont einen durchschnittlichen Haushaltsstrompreis von 25,77 Cent je kWh für Oktober 2026 und 24,65 Cent für Oktober 2025 (Electric Power Monthly, Tabelle 5.6.A, gelesen am 22. Dezember 2026). PromptQuorum hat keinen Ertragswert für Vermont, denn die Leistung hängt von Dach oder Balkonausrichtung, Verschattung und Jahreszeit ab.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Kurzantworten zu Balkonsolar in Vermont',
        faqs: [
          {
            q: 'Verlangt Vermont eine UL-3700-Zertifizierung?',
            a: 'Die Definition eines Plug-in-Photovoltaikgeräts in Act 149 (30 V.S.A. § 201(9)(C)) verlangt die Einhaltung von UL 3700 durch UL Solutions oder eine gleichwertige Zertifizierung eines anderen NRTL sowie Installation und Betrieb nach IEEE 1547-2018. Hoymiles gab am 16. Dezember 2026 eine Zertifizierung auf Systemebene bekannt; PromptQuorum konnte kein zertifiziertes Set im Verkauf in Vermont bestätigen.',
          },
          {
            q: 'Muss ich meinen Versorger informieren oder eine Netzanschlussvereinbarung unterschreiben?',
            a: 'Nach § 256(b)-(c) braucht eine gesetzeskonforme Installation keine Netzanschlussvereinbarung, keine vorherige Zustimmung des Versorgers und keine Installationsgebühr. Der Gesetzestext enthält keine Meldepflicht gegenüber dem Versorger. § 256(a) verlangt allerdings einen Smart Meter.',
          },
          {
            q: 'Bekomme ich in Vermont Geld für überschüssigen Solarstrom, den ich einspeise?',
            a: 'Nein. Nach § 256(e) ist ein Plug-in-Gerät nicht für Net Metering zugelassen, eingespeister Strom wird nicht vergütet, und ein Kunde mit einer Net-Metering-Anlage darf kein Plug-in-Gerät zusätzlich installieren.',
          },
          {
            q: 'Kann mein Vermieter in Vermont die Installation eines Plug-in-Geräts verhindern?',
            a: 'Nach § 256(g) informiert ein Mieter mindestens 10 Tage vorher, und der Vermieter kann innerhalb von 10 Tagen mit angemessenen Einschränkungen antworten, etwa dass der Mieter erforderliche Elektroarbeiten mit einer zugelassenen Elektrofachkraft bezahlt. Antwortet der Vermieter nicht innerhalb von 10 Tagen, darf der Mieter fortfahren. Wie das auf einen bestimmten Mietvertrag anzuwenden ist, klärt ein Rechtsanwalt in Vermont.',
          },
          {
            q: 'Können meine HOA oder meine Gemeinde in Vermont ein Plug-in-Gerät verbieten?',
            a: 'Act 149 ändert 27 V.S.A. § 544 (Grundstücksbeschränkungen und Covenants) und 24 V.S.A. § 4413(g) (kommunale Bebauungsvorschriften) so, dass sie Plug-in-Geräte erfassen. Ob eine bestimmte Regel einer Eigentümergemeinschaft darunter fällt, klärt ein Rechtsanwalt in Vermont.',
          },
          {
            q: 'Brauche ich für Plug-in-Solar in Vermont einen Smart Meter?',
            a: 'Nach § 256(a) dürfen Plug-in-Geräte nur an Anlagen angeschlossen werden, die Smart Meter nutzen. PromptQuorum hat keine Liste gefunden, welche Kunden einen haben; fragen Sie Ihren Versorger.',
          },
          {
            q: 'Gilt Vermonts Gesetz bereits?',
            a: 'Ja. Act 149 ist am 1. Juli 2026 in Kraft getreten (Sec. 6), nachdem der Gouverneur es am 16. Juni 2026 unterzeichnet hatte. Der Gesetzentwurf dazu war S.202; die Statusseite von H.598, einem Gesetzentwurf des Repräsentantenhauses zu tragbarer Solartechnik, zeigt nur die Überweisung an einen Ausschuss am 7. Januar 2026 (Internet-Archive-Kopie vom 10. September 2026).',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Weiterführende Artikel',
        items: [
          '[Balkonsolar in den USA: Überblick nach Bundesstaaten](/de/balcony-solar/balcony-solar-legal-us-states) — alle Bundesstaaten mit Plug-in-Solar-Gesetzen',
          '[Ist Balkonsolar in New Hampshire legal?](/de/prompt-bites/is-balcony-solar-legal-new-hampshire) — das Gesetz des Nachbarstaats',
          '[Ist Balkonsolar in Maine legal?](/de/prompt-bites/is-balcony-solar-legal-maine) — ein Neuengland-Staat mit Regel zum eigenen Stromkreis für größere Anlagen',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Vermont General Assembly: Act 149 (S.202) in der verabschiedeten Fassung](https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT149/ACT149%20As%20Enacted.pdf) — Gesetzestext, unterzeichnet am 16. Juni 2026, in Kraft seit 1. Juli 2026',
          '[Internet-Archive-Kopie von Act 149 in der verabschiedeten Fassung](http://web.archive.org/web/20260807090320/https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT149/ACT149%20As%20Enacted.pdf) — PDF-Kopie vom 7. August 2026, die Datei, die PromptQuorum gelesen hat',
          '[Vermont General Assembly: Status von S.202](https://legislature.vermont.gov/bill/status/2026/S.202) — vom Gouverneur am 16. Juni 2026 unterzeichnet',
          '[Vermont General Assembly: Status von H.598](https://legislature.vermont.gov/bill/status/2026/H.598) — am 7. Januar 2026 an einen Ausschuss überwiesen',
          '[UL Solutions: Ankündigung des UL-3700-Programms](https://www.ul.com/news/ul-solutions-debuts-testing-and-certification-framework-safer-plug-solar-across-united-states) — 8. Januar 2026',
          '[UL Solutions: Plug-in-Photovoltaiksysteme, Sicherheitsbedenken im Wohnbereich](https://www.ul.com/resources/plug-photovoltaic-systems-residential-safety-concerns) — Webinar-Seite vom 18. März 2026',
          '[Hoymiles-Pressemitteilung bei pv magazine USA](https://pv-magazine-usa.com/press-releases/hoymiles-achieves-first-ul-3700-system-level-certification-for-plug-in-solar-in-the-us/) — 16. Dezember 2026',
          '[pv magazine USA: Hoymiles, UL-3700-Zertifizierung auf Systemebene](https://pv-magazine-usa.com/2026/12/17/hoymiles-says-it-has-achieved-the-first-ever-system-level-ul-3700-certification-for-a-plug-in-solar-kit/) — 17. Dezember 2026',
          '[NFPA: Proposed TIA No. 1951, Ergebnis der Schlussabstimmung](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_2020_2023_2026_NEC_P04_Log1951_BallotFinal.pdf) — Memo vom 3. Dezember 2026; Nr. 1952 bis 1956 haben dieselbe Dateibenennung',
          '[pv magazine USA: Der NEC enthält keine Definition für Plug-in-Solar](https://pv-magazine-usa.com/2026/10/28/our-national-electrical-code-has-no-definition-for-plug-in-solar-six-amendments-would-give-it-one/) — Gastbeitrag der GismoPower-Gründer, 28. Oktober 2026',
          '[Vermont Public: Plug-in-Solarmodule in Neuengland](https://www.vermontpublic.org/local-news/2026-04-20/plug-in-solar-panels-new-england) — 20. April 2026',
          '[VECAN: Plug-in-Solar in Vermont](https://www.vecan.net/energynews/plug-in-solar-coming-soon-to-a-porch-balcony-or-backyard-near-you) — Zusammenfassung von Act 149 für Kunden',
          '[EcoFlow: US-Produktseite zum STREAM Ultra](https://us.ecoflow.com/products/stream-ultra) — genannte Bundesstaaten für die Plug-in-Installation, gelesen am 22. Dezember 2026',
          '[US-EIA: Electric Power Monthly, Tabelle 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=table_5_06_a) — durchschnittlicher Haushaltsstrompreis nach Bundesstaat, Oktober 2026',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'US Balcony Solar Regulation',
    heroImage: '/images/is-balcony-solar-legal-vermont-overview-hero-fr.webp',
    title: 'Le solaire de balcon (enfichable) est-il légal dans le Vermont ?',
    dateModified: '2026-12-22',
    seoTitle: 'Solaire enfichable dans le Vermont : Act 149, 1 200 W',
    metaDescription: "L'Act 149 (S.202) du Vermont s'applique depuis le 1er juillet 2026 : 1 200 W par compteur, compteur intelligent requis, UL 3700, pas de net metering.",
    publishDate: '2026-07-16',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    current_hardware_mentioned: ['EcoFlow STREAM Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'Locataires et propriétaires américains qui vérifient si le solaire de balcon est légal dans le Vermont',
    affiliateDisclosure: true,
    parentArticle: '/fr/balcony-solar/balcony-solar-legal-us-states',
    siblingBites: [
      'is-balcony-solar-legal-utah',
      'is-balcony-solar-legal-maine',
      'is-balcony-solar-legal-virginia',
      'is-balcony-solar-legal-maryland',
      'is-balcony-solar-legal-colorado',
      'is-balcony-solar-legal-new-hampshire',
      'is-balcony-solar-legal-connecticut',
      'is-balcony-solar-legal-new-jersey',
      'is-balcony-solar-legal-california',
      'is-balcony-solar-legal-new-york',
    ],
    is_living_page: false,
    leadAnswerBlock: '<strong>Selon le texte adopté de l’Act 149 (S.202) du Vermont, en vigueur depuis le 1er juillet 2026, le solaire enfichable jusqu’à 1 200 W par compteur est permis avec compteur intelligent, sans net metering, si l’appareil répond à une définition citant UL 3700. Pas un conseil juridique.</strong>',
    quickAnswerTop: {
      fr: {
        question: 'Le solaire de balcon (enfichable) est-il légal dans le Vermont ?',
        answer: "L'Act 149 (S.202) du Vermont, en vigueur depuis le 1er juillet 2026, autorise le solaire enfichable jusqu'à 1 200 W d'onduleur cumulé par compteur, sans convention d'interconnexion. Les appareils doivent répondre à la définition légale, dont UL 3700, et utiliser un compteur intelligent. Le net metering est exclu.",
        bullets: [
          "Act 149 (S.202) signé le 16 juin 2026 ; en vigueur depuis le 1er juillet 2026 (section 6 de la loi)",
          "Plafond de 1 200 W de capacité d'onduleur cumulée par compteur électrique ; compteur intelligent requis",
          "UL 3700 fait partie de la définition de la loi ; PromptQuorum n'a pas pu confirmer de kit certifié en vente pour le Vermont (lu le 22 décembre 2026)",
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "L'Act 149 (S.202) du Vermont a été signé le 16 juin 2026 et s'applique depuis le 1er juillet 2026. H.598, un projet de la Chambre sur le solaire portable, a seulement été renvoyé en commission.",
          "Selon 30 V.S.A. § 256(a), un client peut installer des dispositifs photovoltaïques enfichables jusqu'à 1 200 W de capacité d'onduleur cumulée par compteur électrique, uniquement sur des installations dotées de compteurs intelligents.",
          "Une installation conforme n'exige ni convention d'interconnexion, ni accord préalable du fournisseur, ni frais (§ 256(b)-(c)) ; le net metering est exclu (§ 256(e)).",
          "Les locataires préviennent le propriétaire au moins 10 jours à l'avance (§ 256(g)) ; la loi touche aussi les clauses de lotissement (27 V.S.A. § 544) et les règlements d'urbanisme communaux (24 V.S.A. § 4413(g)).",
          "La définition de la loi nomme UL 3700 ou une certification équivalente. Hoymiles a annoncé le 16 décembre 2026 une certification UL 3700 au niveau du système ; PromptQuorum n'a pas pu confirmer qu'un kit certifié est en vente pour le Vermont.",
        ],
      },
      body1: {
        title: "Que prévoit l'Act 149 (S.202) du Vermont ?",
        content: [
          "<strong>L'Act 149 du Vermont ajoute 30 V.S.A. § 256 : un client peut installer un ou plusieurs dispositifs photovoltaïques enfichables par compteur électrique, jusqu'à 1 200 W de capacité d'onduleur cumulée, uniquement sur des installations dotées de compteurs intelligents.</strong> Selon § 256(b)-(c), une telle installation n'est pas soumise à l'examen du § 248 (certificate of public good), n'exige pas de convention d'interconnexion avec le fournisseur, et celui-ci ne peut exiger ni son accord, ni des frais d'installation, ni des commandes supplémentaires au-delà de ce que le dispositif intègre. Selon § 256(d), un fournisseur peut toujours récupérer les coûts d'une surcharge du branchement causée par un dispositif.",
          "La définition de la loi (30 V.S.A. § 201(9)) couvre un dispositif conçu pour se raccorder par un cordon branché dans une prise, doté d'une fonction qui l'empêche de mettre sous tension le réseau du bâtiment pendant une coupure, conforme à UL 3700 de UL Solutions ou à une certification équivalente d'un autre Nationally Recognized Testing Laboratory (NRTL), installé et exploité selon IEEE 1547-2018 ou une norme successeur, et raccordé à un bâtiment lui-même relié au réseau. PromptQuorum a lu le texte adopté le 22 décembre 2026 d’après une copie du PDF dans l’Internet Archive (capturée le 7 août 2026), car le site de la législature refusait les accès automatisés.",
        ],
        columns: ['Champ', 'Vermont Act 149 (S.202)'],
        rows: [
          { Champ: 'Signature / entrée en vigueur', 'Vermont Act 149 (S.202)': '16 juin 2026 / 1er juillet 2026' },
          { Champ: 'Plafond de puissance', 'Vermont Act 149 (S.202)': '1 200 W de capacité d\'onduleur par compteur' },
          { Champ: 'Compteur', 'Vermont Act 149 (S.202)': 'Compteurs intelligents seulement (§ 256(a))' },
          { Champ: 'Démarches fournisseur', 'Vermont Act 149 (S.202)': 'Ni convention, ni accord, ni frais' },
          { Champ: 'Certification', 'Vermont Act 149 (S.202)': 'UL 3700 ou équivalent (NRTL), dans la définition' },
          { Champ: 'Net metering', 'Vermont Act 149 (S.202)': 'Non éligible ; injection non payée' },
          { Champ: 'Locataires', 'Vermont Act 149 (S.202)': 'Préavis de 10 jours au propriétaire' },
          { Champ: 'Copropriétés et communes', 'Vermont Act 149 (S.202)': 'Clauses (§ 544) et urbanisme communal visés' },
        ],
        tableFormat: true,
        callouts: [
          { type: 'note', text: "Cette page résume à titre d'information le texte de loi cité. Elle ne constitue pas un conseil juridique ou électrique ; pour un logement, un bail ou un règlement de copropriété précis, adressez-vous à un avocat du Vermont ou à un électricien agréé." },
        ],
      },
      body2: {
        title: 'Que dit l\'Act 149 sur les propriétaires, les HOA et les communes ?',
        content: [
          "<strong>Selon 30 V.S.A. § 256(g), un locataire prévient le propriétaire au moins 10 jours avant d'installer un dispositif enfichable, et le propriétaire dispose de 10 jours pour répondre par des restrictions raisonnables.</strong> La loi cite en exemple que le locataire paie les travaux électriques nécessaires et fasse appel à un électricien agréé. Si le propriétaire ne répond pas dans les 10 jours, le locataire peut procéder. Un locataire ne peut pas effectuer ni commander de travaux électriques pour l'installation sans l'accord du propriétaire, et un propriétaire ne peut pas être contraint d'effectuer ou de payer des travaux électriques.",
          "La section 4 de la loi modifie 27 V.S.A. § 544 : les restrictions de propriété, clauses et accords contraignants similaires ne peuvent ni interdire ni avoir pour effet d'interdire un dispositif enfichable rattaché aux bâtiments des parcelles concernées ; l'exception de cet article pour les garde-corps de patio dans les copropriétés, coopératives et immeubles locatifs ne s'applique pas aux dispositifs enfichables. La section 3 modifie 24 V.S.A. § 4413(g) : un règlement d'urbanisme communal ne peut pas réglementer l'installation, l'exploitation et l'entretien d'un dispositif enfichable. Dans un bâtiment public, § 256(f) exige un usage conforme au Fire and Building Safety Code. L'application de ces dispositions à une règle précise d'une association relève d'un avocat du Vermont.",
        ],
      },
      body3: {
        title: 'Compteurs intelligents, fournisseurs et câblage du logement',
        content: [
          "<strong>Selon § 256(a), les dispositifs enfichables ne se raccordent qu'à des installations utilisant des compteurs intelligents.</strong> PromptQuorum n'a pas trouvé de liste des clients du Vermont qui en ont un ; interrogez votre fournisseur, par exemple Green Mountain Power, Vermont Electric Cooperative ou Burlington Electric Department. Une recherche limitée aux sites de ces fournisseurs le 22 décembre 2026 n’a renvoyé aucune page sur le solaire enfichable ; PromptQuorum n’a pas lu ces sites page par page. Le texte de la loi ne comporte aucune obligation d'informer le fournisseur, et VECAN, un groupe de défense du Vermont, le rapporte aussi.",
          "Le texte de la loi ne comporte ni circuit dédié ni installation par un électricien obligatoires ; § 256(a) demande que le dispositif soit fixé de façon temporaire mais sûre au sol ou à une structure. Vermont Public a rapporté le 20 avril 2026 que des électriciens avaient évoqué des risques d'incendie avec un câblage ancien et que des électriciens du secteur et des pompiers avaient demandé un circuit dédié pendant l'examen du projet. UL Solutions cite la surintensité, le retour d'énergie et la compatibilité avec les disjoncteurs différentiels (GFCI) parmi ses préoccupations de sécurité résidentielle pour les systèmes photovoltaïques enfichables (page de webinaire du 18 mars 2026). Un électricien agréé peut vérifier le circuit avant de brancher quoi que ce soit.",
        ],
      },
      body4: {
        title: "UL 3700, produits disponibles et code électrique",
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=EcoFlow%20STREAM%20Ultra',
            productName: 'EcoFlow STREAM Ultra',
            productCategory: 'balcony-solar-battery',
            priceRange: '1499-1599',
            label: "Voir l'EcoFlow STREAM Ultra sur Amazon",
          },
        ],
        content: [
          "<strong>La définition de la loi exige une certification UL 3700 par UL Solutions ou un NRTL équivalent ; la date à laquelle un kit certifié existe compte donc.</strong> UL Solutions a annoncé son programme UL 3700 le 8 janvier 2026 et décrit UL 3700 comme un Outline of Investigation. Hoymiles a annoncé le 16 décembre 2026 ce qu'elle présente comme la première certification UL 3700 au niveau du système pour un kit enfichable. pv magazine USA (17 décembre 2026) nomme CSA Group comme certificateur, liste un ensemble fixe de composants et rapporte des certifications de micro-onduleurs d'autres fabricants ; un certificat limité au micro-onduleur ne couvre pas un kit complet. Le communiqué de Hoymiles lui-même ne nomme le certificateur que « UL » ; PromptQuorum n’a pas pu lever cet écart. PromptQuorum n'a pas lu le certificat lui-même.",
          "PromptQuorum n'a pas pu confirmer qu'un kit certifié est en vente pour les foyers du Vermont. La page produit américaine d'EcoFlow pour le STREAM Ultra (lue le 22 décembre 2026) indique l'installation enfichable comme autorisée dans l'Utah, le Maryland, le Connecticut et le Colorado, pas dans le Vermont, et affichait le produit comme épuisé. Une note de bas de page de la même page indique que le produit n’est disponible à la vente et à l’installation plug-and-play que dans l’Utah, ce qui ne correspond pas à cette liste de quatre États ; PromptQuorum n’a pas pu lever cet écart. Le lien ci-dessus est un simple lien produit, pas une affirmation qu'un kit est certifié ou disponible dans le Vermont.",
          "Pour le National Electrical Code, pv magazine USA (tribune des fondateurs de GismoPower, 28 octobre 2026) écrit que le code ne définit pas le solaire enfichable. NFPA a publié le 22 octobre 2026 six Tentative Interim Amendments proposés (nos 1951 à 1956) ; des notes de NFPA datées du 3 décembre 2026 indiquent qu'aucun n'a réussi le vote du Code-Making Panel 4, avec une date limite de recours au 8 décembre 2026. PromptQuorum n'a pas trouvé si un recours a été déposé, ni quelle édition du NEC le Vermont applique.",
          "<strong>Comparer du matériel ?</strong> Consultez les <a href='/fr/balcony-solar/best-balcony-solar-home-battery-us-2026' class='text-primary hover:underline'>meilleurs choix de batteries domestiques américaines pour le solaire de balcon</a> ou la <a href='/fr/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar' class='text-primary hover:underline'>comparaison des écosystèmes EcoFlow, Anker et Zendure</a>.",
        ],
      },
      body5: {
        title: 'Combien un foyer du Vermont peut-il économiser ?',
        content: [
          "<strong>L'économie vient uniquement de l'électricité que le foyer consomme pendant que le dispositif produit, car § 256(e) ne paie rien pour l'injection.</strong> L'Energy Information Administration américaine indique pour le Vermont un prix résidentiel moyen de 25,77 cents par kWh en octobre 2026 et de 24,65 cents en octobre 2025 (Electric Power Monthly, tableau 5.6.A, lu le 22 décembre 2026). PromptQuorum n'a pas de chiffre de production pour le Vermont, car le rendement dépend de l'orientation du toit ou du balcon, de l'ombre et de la saison.",
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur le solaire de balcon dans le Vermont',
        faqs: [
          {
            q: 'Le Vermont exige-t-il une certification UL 3700 ?',
            a: "La définition d'un dispositif photovoltaïque enfichable dans l'Act 149 (30 V.S.A. § 201(9)(C)) exige la conformité à UL 3700 de UL Solutions ou une certification équivalente d'un autre NRTL, ainsi qu'une installation et une exploitation selon IEEE 1547-2018. Hoymiles a annoncé une certification au niveau du système le 16 décembre 2026 ; PromptQuorum n'a pas pu confirmer de kit certifié en vente dans le Vermont.",
          },
          {
            q: "Dois-je prévenir mon fournisseur ou signer une convention d'interconnexion ?",
            a: "Selon § 256(b)-(c), une installation conforme n'exige ni convention d'interconnexion, ni accord préalable du fournisseur, ni frais d'installation. Le texte de la loi ne comporte aucune obligation d'informer le fournisseur. § 256(a) exige en revanche un compteur intelligent.",
          },
          {
            q: "Puis-je être payé pour l'excédent d'électricité solaire injecté dans le Vermont ?",
            a: "Non. Selon § 256(e), un dispositif enfichable n'est pas éligible au net metering, la production injectée n'est pas rémunérée, et un client qui a une installation en net metering ne peut pas y ajouter un dispositif enfichable.",
          },
          {
            q: "Mon propriétaire peut-il m'empêcher d'installer un dispositif enfichable dans le Vermont ?",
            a: "Selon § 256(g), un locataire prévient au moins 10 jours à l'avance, et le propriétaire peut répondre dans les 10 jours par des restrictions raisonnables, par exemple que le locataire paie les travaux électriques nécessaires avec un électricien agréé. Sans réponse dans les 10 jours, le locataire peut procéder. L'application à un bail précis relève d'un avocat du Vermont.",
          },
          {
            q: 'Ma HOA ou ma commune peut-elle interdire un dispositif enfichable dans le Vermont ?',
            a: "L'Act 149 modifie 27 V.S.A. § 544 (restrictions de propriété et clauses) et 24 V.S.A. § 4413(g) (règlements d'urbanisme communaux) pour y inclure les dispositifs enfichables. Savoir si une règle précise d'une association y entre relève d'un avocat du Vermont.",
          },
          {
            q: 'Ai-je besoin d\'un compteur intelligent pour le solaire enfichable dans le Vermont ?',
            a: "Selon § 256(a), les dispositifs enfichables ne se raccordent qu'à des installations utilisant des compteurs intelligents. PromptQuorum n'a pas trouvé de liste des clients qui en ont un ; interrogez votre fournisseur.",
          },
          {
            q: 'La loi du Vermont est-elle déjà en vigueur ?',
            a: "Oui. L'Act 149 est entré en vigueur le 1er juillet 2026 (section 6), après sa signature par le gouverneur le 16 juin 2026. Le projet qui l'a porté était S.202 ; la page de statut de H.598, un projet de la Chambre sur le solaire portable, montre seulement un renvoi en commission le 7 janvier 2026 (copie Internet Archive du 10 septembre 2026).",
          },
        ],
      },
      related: {
        id: 'related',
        title: 'À lire aussi',
        items: [
          "[Solaire de balcon aux États-Unis : aperçu par État](/fr/balcony-solar/balcony-solar-legal-us-states) — tous les États dotés d'une loi sur le solaire enfichable",
          "[Le solaire de balcon est-il légal dans le New Hampshire ?](/fr/prompt-bites/is-balcony-solar-legal-new-hampshire) — la loi de l'État voisin",
          "[Le solaire de balcon est-il légal dans le Maine ?](/fr/prompt-bites/is-balcony-solar-legal-maine) — un État de Nouvelle-Angleterre avec une règle de circuit dédié pour les grosses installations",
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          "[Vermont General Assembly : Act 149 (S.202) tel qu'adopté](https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT149/ACT149%20As%20Enacted.pdf) — texte de loi, signé le 16 juin 2026, en vigueur le 1er juillet 2026",
          "[Copie Internet Archive de l'Act 149 tel qu'adopté](http://web.archive.org/web/20260807090320/https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT149/ACT149%20As%20Enacted.pdf) — copie du PDF du 7 août 2026, le fichier lu par PromptQuorum",
          "[Vermont General Assembly : statut de S.202](https://legislature.vermont.gov/bill/status/2026/S.202) — signé par le gouverneur le 16 juin 2026",
          "[Vermont General Assembly : statut de H.598](https://legislature.vermont.gov/bill/status/2026/H.598) — renvoyé en commission le 7 janvier 2026",
          "[UL Solutions : annonce du programme UL 3700](https://www.ul.com/news/ul-solutions-debuts-testing-and-certification-framework-safer-plug-solar-across-united-states) — 8 janvier 2026",
          "[UL Solutions : systèmes photovoltaïques enfichables, préoccupations de sécurité résidentielle](https://www.ul.com/resources/plug-photovoltaic-systems-residential-safety-concerns) — page de webinaire du 18 mars 2026",
          "[Communiqué de Hoymiles sur pv magazine USA](https://pv-magazine-usa.com/press-releases/hoymiles-achieves-first-ul-3700-system-level-certification-for-plug-in-solar-in-the-us/) — 16 décembre 2026",
          "[pv magazine USA : certification UL 3700 au niveau du système de Hoymiles](https://pv-magazine-usa.com/2026/12/17/hoymiles-says-it-has-achieved-the-first-ever-system-level-ul-3700-certification-for-a-plug-in-solar-kit/) — 17 décembre 2026",
          "[NFPA : Proposed TIA No. 1951, résultats du vote final](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_2020_2023_2026_NEC_P04_Log1951_BallotFinal.pdf) — note du 3 décembre 2026 ; les nos 1952 à 1956 suivent la même nomenclature de fichiers",
          "[pv magazine USA : le NEC ne définit pas le solaire enfichable](https://pv-magazine-usa.com/2026/10/28/our-national-electrical-code-has-no-definition-for-plug-in-solar-six-amendments-would-give-it-one/) — tribune des fondateurs de GismoPower, 28 octobre 2026",
          "[Vermont Public : panneaux solaires enfichables en Nouvelle-Angleterre](https://www.vermontpublic.org/local-news/2026-04-20/plug-in-solar-panels-new-england) — 20 avril 2026",
          "[VECAN : le solaire enfichable dans le Vermont](https://www.vecan.net/energynews/plug-in-solar-coming-soon-to-a-porch-balcony-or-backyard-near-you) — résumé de l'Act 149 pour les clients",
          "[EcoFlow : page produit américaine du STREAM Ultra](https://us.ecoflow.com/products/stream-ultra) — États indiqués pour l'installation enfichable, lue le 22 décembre 2026",
          "[US EIA : Electric Power Monthly, tableau 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=table_5_06_a) — prix résidentiel moyen par État, octobre 2026",
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'US Balcony Solar Regulation',
    heroImage: '/images/is-balcony-solar-legal-vermont-overview-hero-ja.webp',
    title: 'バーモント州でバルコニー（プラグイン）ソーラーは合法か？',
    dateModified: '2026-12-22',
    seoTitle: 'バーモント州のバルコニーソーラー：Act 149の規則',
    metaDescription: 'バーモント州のAct 149（S.202）は2026年7月1日施行。メーターごとに1,200W上限、スマートメーター必須、UL 3700が定義に含まれ、ネットメータリング対象外。',
    publishDate: '2026-07-16',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    current_hardware_mentioned: ['EcoFlow STREAM Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'バーモント州でバルコニーソーラーが合法かどうかを確認する米国の賃借人・持ち家所有者',
    affiliateDisclosure: true,
    parentArticle: '/ja/balcony-solar/balcony-solar-legal-us-states',
    siblingBites: [
      'is-balcony-solar-legal-utah',
      'is-balcony-solar-legal-maine',
      'is-balcony-solar-legal-virginia',
      'is-balcony-solar-legal-maryland',
      'is-balcony-solar-legal-colorado',
      'is-balcony-solar-legal-new-hampshire',
      'is-balcony-solar-legal-connecticut',
      'is-balcony-solar-legal-new-jersey',
      'is-balcony-solar-legal-california',
      'is-balcony-solar-legal-new-york',
    ],
    is_living_page: false,
    leadAnswerBlock: '<strong>バーモント州Act 149（S.202）の制定条文（2026年7月1日施行）によると、スマートメーターを使う設備では、UL 3700を挙げる定義を満たす機器であれば、メーター1台あたり1,200Wまでのプラグイン型太陽光をネットメータリングなしで設置できます。法的助言ではありません。</strong>',
    quickAnswerTop: {
      ja: {
        question: 'バーモント州でバルコニー（プラグイン）ソーラーは合法ですか？',
        answer: 'バーモント州のAct 149（S.202）は2026年7月1日から施行されており、メーター1台あたりインバーター容量の合計1,200Wまでのプラグイン型太陽光機器を、系統連系契約なしで設置できると定めています。機器は同法の定義（UL 3700を含む）を満たし、スマートメーター経由で接続する必要があります。ネットメータリングは対象外です。',
        bullets: [
          'Act 149（S.202）は2026年6月16日に署名され、2026年7月1日から施行（同法第6条）',
          '電気メーター1台あたりインバーター容量の合計1,200Wが上限。スマートメーターが必要',
          'UL 3700は同法の機器の定義に含まれる。PromptQuorumは、バーモント州向けに販売されている認証済みキットを確認できていません（2026年12月22日に読み取り）',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'バーモント州のAct 149（S.202）は2026年6月16日に署名され、2026年7月1日から施行されています。ポータブル太陽光に関する下院法案H.598は、委員会に付託されただけでした。',
          '30 V.S.A. § 256(a)により、顧客は電気メーター1台あたりインバーター容量の合計1,200Wまでのプラグイン型太陽光機器を設置でき、スマートメーターを使う設備に限られます。',
          '条件を満たす設置には、系統連系契約、事前の電力会社の承認、電力会社への手数料が不要です（§ 256(b)-(c)）。ネットメータリングは対象外です（§ 256(e)）。',
          '賃借人は家主に10日以上前に通知します（§ 256(g)）。同法は、土地・建物に付随する制限（27 V.S.A. § 544）と自治体のゾーニング条例（24 V.S.A. § 4413(g)）にも及びます。',
          '同法の機器の定義は、UL 3700またはそれと同等の認証を挙げています。Hoymilesは2026年12月16日、システムレベルのUL 3700認証を発表しました。PromptQuorumは、バーモント州向けに認証済みキットが販売されているとは確認できていません。',
        ],
      },
      body1: {
        title: 'バーモント州のAct 149（S.202）は何を定めているか？',
        content: [
          '<strong>バーモント州のAct 149は30 V.S.A. § 256を追加し、顧客が電気メーター1台あたり1台以上のプラグイン型太陽光機器を、インバーター容量の合計1,200Wまで設置できるとしています。対象はスマートメーターを使う設備に限られます。</strong> § 256(b)-(c)によれば、この設置は§ 248の審査（公益事業認可）の対象外で、電力会社との系統連系契約は不要です。電力会社は、承認、設置手数料、機器に組み込まれているもの以外の追加制御を求められません。§ 256(d)により、機器による引込線の過負荷に伴う費用を電力会社が回収することは引き続き可能です。',
          '同法の定義（30 V.S.A. § 201(9)）は、コンセントに差し込むコードで建物の電気設備に接続するよう設計され、停電時に建物の配線へ通電しない機能を備え、UL SolutionsによるUL 3700または他のNationally Recognized Testing Laboratory（NRTL）による同等の認証を満たし、IEEE 1547-2018またはその後継規格に沿って設置・運用され、系統に接続された建物に接続される機器を対象とします。PromptQuorumは、州議会のサイトが自動アクセスを拒否したため、制定された条文を、Internet Archiveにある同PDFの保存コピー（2026年8月7日取得）で2026年12月22日に読み取りました。',
        ],
        columns: ['項目', 'バーモント州 Act 149（S.202）'],
        rows: [
          { 項目: '署名／施行', 'バーモント州 Act 149（S.202）': '2026年6月16日／2026年7月1日' },
          { 項目: '出力上限', 'バーモント州 Act 149（S.202）': 'メーターごとインバーター容量合計1,200W' },
          { 項目: 'メーター', 'バーモント州 Act 149（S.202）': 'スマートメーターのみ（§ 256(a)）' },
          { 項目: '電力会社の手続き', 'バーモント州 Act 149（S.202）': '連系契約・承認・手数料は不要' },
          { 項目: '認証', 'バーモント州 Act 149（S.202）': 'UL 3700または同等のNRTL認証（定義内）' },
          { 項目: 'ネットメータリング', 'バーモント州 Act 149（S.202）': '対象外。逆潮流分は支払われない' },
          { 項目: '賃借人', 'バーモント州 Act 149（S.202）': '家主へ10日前までに通知' },
          { 項目: 'HOAと自治体', 'バーモント州 Act 149（S.202）': '制限（§ 544）とゾーニング条例が対象' },
        ],
        tableFormat: true,
        callouts: [
          { type: 'note', text: 'このページは、引用した法文を情報として要約したものです。法的助言や電気工事上の助言ではありません。特定の住宅、賃貸契約、HOA規約については、バーモント州の弁護士または有資格の電気技術者にご相談ください。' },
        ],
      },
      body2: {
        title: 'Act 149は家主、HOA、自治体について何を定めているか？',
        content: [
          '<strong>30 V.S.A. § 256(g)により、賃借人はプラグイン型機器を設置する10日以上前に家主へ通知し、家主は10日以内に合理的な制限を付して回答できます。</strong> 同法は例として、賃借人が必要な電気工事の費用を負担し、有資格の電気技術者に依頼することを挙げています。家主が10日以内に回答しない場合、賃借人は設置を進めることができます。賃借人は、家主の許可なく、設置のための電気工事を自ら行うことも、依頼することもできません。また、家主が電気工事を行うこと、あるいはその費用を負担することを強制されることはありません。',
          '同法第4条は27 V.S.A. § 544を改正し、証書上の制限、契約条項、これに類する拘束力のある合意が、対象地の建物に付随するプラグイン型機器を禁止すること、または事実上禁止する効果を持つことを認めないとしています。この条文にあるコンドミニアム・協同組合・集合住宅のパティオ手すりの例外は、プラグイン型機器には適用されません。第3条は24 V.S.A. § 4413(g)を改正し、自治体のゾーニング条例がプラグイン型機器の設置・運用・保守を規制することを認めないとしています。公共の建物では、§ 256(f)により、Fire and Building Safety Codeに沿った使用が求められます。これらの規定が特定の管理組合の規則にどう当てはまるかは、バーモント州の弁護士にご確認ください。',
        ],
      },
      body3: {
        title: 'スマートメーター、電力会社、住宅の配線',
        content: [
          '<strong>§ 256(a)は、プラグイン型機器をスマートメーターを使う設備にのみ接続できると定めています。</strong> PromptQuorumは、バーモント州のどの顧客がスマートメーターを持つかの一覧を見つけられませんでした。Green Mountain Power、Vermont Electric Cooperative、Burlington Electric Departmentなど、お客様の電力会社にご確認ください。2026年12月22日にこれらの電力会社のサイトに限定して検索しましたが、プラグイン型太陽光のページは出てきませんでした。PromptQuorumはこれらのサイトをページごとには読んでいません。法文には電力会社への通知義務はなく、バーモント州の支援団体VECANも同じ内容を伝えています。',
          '法文には、専用回路の設置や電気技術者による設置の要件はありません。§ 256(a)は、機器が地面または構造物に一時的かつ確実に固定されることを求めています。Vermont Publicは2026年4月20日、電気技術者が古い配線による火災リスクを指摘し、法案審議中に電気工事従事者と消防士が専用回路を求めていたと報じました。UL Solutionsは、住宅向けプラグイン型太陽光システムの安全上の懸念として、過電流、逆流、GFCI（漏電遮断器）との適合性を挙げています（2026年3月18日付のウェビナーページ）。何かを差し込む前に、有資格の電気技術者が回路を確認できます。',
        ],
      },
      body4: {
        title: 'UL 3700、入手できる製品、電気規格',
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=EcoFlow%20STREAM%20Ultra',
            productName: 'EcoFlow STREAM Ultra',
            productCategory: 'balcony-solar-battery',
            priceRange: '1499-1599',
            label: 'AmazonでEcoFlow STREAM Ultraを見る',
          },
        ],
        content: [
          '<strong>同法の定義は、UL Solutionsまたはそれと同等のNRTLによるUL 3700認証を求めているため、認証済みキットがいつ存在するかが重要です。</strong> UL Solutionsは2026年1月8日にUL 3700プログラムを発表し、UL 3700をOutline of Investigationと説明しています。Hoymilesは2026年12月16日、プラグイン型キット初のシステムレベルUL 3700認証と称するものを発表しました。pv magazine USA（2026年12月17日）は認証機関をCSA Groupとし、決まった構成部品を挙げ、他社のマイクロインバーター単体の認証も伝えています。マイクロインバーターだけの認証は、キット全体をカバーしません。Hoymiles自身の発表は認証機関を「UL」とだけ記しており、PromptQuorumはこの食い違いを解消できませんでした。PromptQuorumは認証書そのものは読んでいません。',
          'PromptQuorumは、バーモント州の家庭向けに認証済みキットが販売されているとは確認できていません。EcoFlowの米国向けSTREAM Ultra製品ページ（2026年12月22日に読み取り）は、プラグイン設置が可能な州としてユタ、メリーランド、コネチカット、コロラドを挙げており、バーモントは含まれず、製品は売り切れ表示でした。同ページの脚注には、この製品はユタ州でのみ販売およびプラグアンドプレイ設置が可能とあり、4州のリストと一致しません。PromptQuorumはこの食い違いを解消できませんでした。上のリンクは通常の製品リンクであり、どのキットもバーモント州で認証済みまたは購入可能だという主張ではありません。',
          'National Electrical Codeについて、pv magazine USA（GismoPower創業者による2026年10月28日の寄稿）は、同規格にプラグイン型太陽光の定義はないと述べています。NFPAは2026年10月22日に、提案段階のTentative Interim Amendment 6件（No. 1951〜1956）を公表しました。2026年12月3日付のNFPAのメモは、いずれもCode-Making Panel 4の投票を通過しなかったと記し、異議申し立ての期限は2026年12月8日でした。PromptQuorumは、異議申し立てがあったかどうか、またバーモント州がNECのどの版を採用しているかを見つけられませんでした。',
          '<strong>機器を比較しますか？</strong> <a href="/ja/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">バルコニーソーラー向け米国製ホームバッテリーの最新おすすめ</a>や<a href="/ja/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">EcoFlow・Anker・Zendureのエコシステム比較</a>をご覧ください。',
        ],
      },
      body5: {
        title: 'バーモント州の家庭はどれくらい節約できるか？',
        content: [
          '<strong>§ 256(e)は逆潮流分に対価を支払わないため、節約になるのは、機器が発電している間に家庭で使った電力だけです。</strong> 米国エネルギー情報局（EIA）は、バーモント州の住宅用平均電力価格を、2026年10月は1kWhあたり25.77セント、2025年10月は24.65セントとしています（Electric Power Monthly、表5.6.A、2026年12月22日に読み取り）。発電量は屋根やバルコニーの向き、日陰、季節に左右されるため、PromptQuorumはバーモント州向けの発電量の数値を持っていません。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'バーモント州のバルコニーソーラーに関するクイックアンサー',
        faqs: [
          {
            q: 'バーモント州はUL 3700認証を求めていますか？',
            a: 'Act 149のプラグイン型太陽光機器の定義（30 V.S.A. § 201(9)(C)）は、UL SolutionsによるUL 3700、または他のNRTLによる同等の認証への適合と、IEEE 1547-2018に沿った設置・運用を求めています。Hoymilesは2026年12月16日にシステムレベルの認証を発表しました。PromptQuorumは、バーモント州で販売されている認証済みキットを確認できていません。',
          },
          {
            q: '電力会社に知らせたり、系統連系契約に署名したりする必要がありますか？',
            a: '§ 256(b)-(c)によれば、条件を満たす設置には、系統連系契約、事前の電力会社の承認、設置手数料は不要です。法文には電力会社への通知義務はありません。ただし、§ 256(a)はスマートメーターを求めています。',
          },
          {
            q: 'バーモント州で送電した余剰太陽光電力の対価を得られますか？',
            a: 'いいえ。§ 256(e)により、プラグイン型機器はネットメータリングの対象外で、逆潮流分は補償されず、ネットメータリング設備のある顧客はプラグイン型機器を追加で設置できません。',
          },
          {
            q: 'バーモント州で、家主はプラグイン型機器の設置を止められますか？',
            a: '§ 256(g)により、賃借人は10日以上前に通知し、家主は10日以内に合理的な制限（例えば、賃借人が必要な電気工事の費用を負担し有資格の電気技術者を使うこと）を付して回答できます。家主が10日以内に回答しなければ、賃借人は進めることができます。特定の賃貸契約への当てはめは、バーモント州の弁護士にご確認ください。',
          },
          {
            q: 'バーモント州で、HOAや自治体はプラグイン型機器を禁止できますか？',
            a: 'Act 149は、27 V.S.A. § 544（証書上の制限と契約条項）と24 V.S.A. § 4413(g)（自治体のゾーニング条例）を改正し、プラグイン型機器を対象に加えました。特定の管理組合の規則がこれに該当するかは、バーモント州の弁護士にご確認ください。',
          },
          {
            q: 'バーモント州でプラグイン型太陽光にスマートメーターは必要ですか？',
            a: '§ 256(a)は、プラグイン型機器をスマートメーターを使う設備にのみ接続できると定めています。PromptQuorumは、どの顧客が持っているかの一覧を見つけられませんでした。電力会社にご確認ください。',
          },
          {
            q: 'バーモント州の法律はすでに施行されていますか？',
            a: 'はい。Act 149は、知事が2026年6月16日に署名した後、2026年7月1日に施行されました（第6条）。法案はS.202でした。ポータブル太陽光に関する下院法案H.598の状況ページには、2026年1月7日の委員会付託のみが表示されています（2026年9月10日付のInternet Archiveの写し）。',
          },
        ],
      },
      related: {
        id: 'related',
        title: '関連記事',
        items: [
          '[米国のバルコニーソーラー：州別の概要](/ja/balcony-solar/balcony-solar-legal-us-states) — プラグイン型太陽光の法律がある全州',
          '[ニューハンプシャー州でバルコニーソーラーは合法か？](/ja/prompt-bites/is-balcony-solar-legal-new-hampshire) — 隣接する州の法律',
          '[メイン州でバルコニーソーラーは合法か？](/ja/prompt-bites/is-balcony-solar-legal-maine) — 大きめのシステムに専用回路の規定があるニューイングランドの州',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Vermont General Assembly：Act 149（S.202）制定版](https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT149/ACT149%20As%20Enacted.pdf) — 法文。2026年6月16日署名、2026年7月1日施行',
          '[Act 149制定版のInternet Archive写し](http://web.archive.org/web/20260807090320/https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT149/ACT149%20As%20Enacted.pdf) — 2026年8月7日取得のPDF写し。PromptQuorumが読んだファイル',
          '[Vermont General Assembly：S.202の状況](https://legislature.vermont.gov/bill/status/2026/S.202) — 2026年6月16日に知事が署名',
          '[Vermont General Assembly：H.598の状況](https://legislature.vermont.gov/bill/status/2026/H.598) — 2026年1月7日に委員会へ付託',
          '[UL Solutions：UL 3700プログラムの発表](https://www.ul.com/news/ul-solutions-debuts-testing-and-certification-framework-safer-plug-solar-across-united-states) — 2026年1月8日',
          '[UL Solutions：プラグイン型太陽光システムの住宅向け安全上の懸念](https://www.ul.com/resources/plug-photovoltaic-systems-residential-safety-concerns) — ウェビナーページ、2026年3月18日',
          '[pv magazine USA掲載のHoymilesのプレスリリース](https://pv-magazine-usa.com/press-releases/hoymiles-achieves-first-ul-3700-system-level-certification-for-plug-in-solar-in-the-us/) — 2026年12月16日',
          '[pv magazine USA：HoymilesのシステムレベルUL 3700認証](https://pv-magazine-usa.com/2026/12/17/hoymiles-says-it-has-achieved-the-first-ever-system-level-ul-3700-certification-for-a-plug-in-solar-kit/) — 2026年12月17日',
          '[NFPA：Proposed TIA No. 1951の最終投票結果](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_2020_2023_2026_NEC_P04_Log1951_BallotFinal.pdf) — 2026年12月3日付のメモ。No. 1952〜1956も同じファイル命名',
          '[pv magazine USA：NECにプラグイン型太陽光の定義はない](https://pv-magazine-usa.com/2026/10/28/our-national-electrical-code-has-no-definition-for-plug-in-solar-six-amendments-would-give-it-one/) — GismoPower創業者による寄稿、2026年10月28日',
          '[Vermont Public：ニューイングランドのプラグイン型ソーラーパネル](https://www.vermontpublic.org/local-news/2026-04-20/plug-in-solar-panels-new-england) — 2026年4月20日',
          '[VECAN：バーモント州のプラグイン型太陽光](https://www.vecan.net/energynews/plug-in-solar-coming-soon-to-a-porch-balcony-or-backyard-near-you) — 顧客向けのAct 149の要約',
          '[EcoFlow：STREAM Ultraの米国製品ページ](https://us.ecoflow.com/products/stream-ultra) — プラグイン設置が可能な州の記載、2026年12月22日に読み取り',
          '[米国EIA：Electric Power Monthly、表5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=table_5_06_a) — 州別の住宅用平均価格、2026年10月',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'US Balcony Solar Regulation',
    heroImage: '/images/is-balcony-solar-legal-vermont-overview-hero-zh.webp',
    title: '佛蒙特州的阳台（插电式）太阳能合法吗？',
    dateModified: '2026-12-22',
    seoTitle: '佛蒙特州阳台太阳能：Act 149规定与1,200W上限',
    metaDescription: '佛蒙特州Act 149（S.202）自2026年7月1日生效：每个电表上限1,200W，需智能电表，定义含UL 3700，不适用净计量。快速解答。',
    publishDate: '2026-07-16',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    current_hardware_mentioned: ['EcoFlow STREAM Ultra'],
    educationalLevel: 'Intermediate',
    audience: '想确认阳台太阳能在佛蒙特州是否合法的美国租户和房主',
    affiliateDisclosure: true,
    parentArticle: '/zh/balcony-solar/balcony-solar-legal-us-states',
    siblingBites: [
      'is-balcony-solar-legal-utah',
      'is-balcony-solar-legal-maine',
      'is-balcony-solar-legal-virginia',
      'is-balcony-solar-legal-maryland',
      'is-balcony-solar-legal-colorado',
      'is-balcony-solar-legal-new-hampshire',
      'is-balcony-solar-legal-connecticut',
      'is-balcony-solar-legal-new-jersey',
      'is-balcony-solar-legal-california',
      'is-balcony-solar-legal-new-york',
    ],
    is_living_page: false,
    leadAnswerBlock: '<strong>根据佛蒙特州Act 149（S.202）的颁布文本（2026年7月1日起生效），在使用智能电表的系统上，只要设备符合列明UL 3700的定义，每个电表最高1,200瓦的插电式太阳能设备即可在不适用净计量的情况下安装。本文不构成法律意见。</strong>',
    quickAnswerTop: {
      zh: {
        question: '佛蒙特州的阳台（插电式）太阳能合法吗？',
        answer: '佛蒙特州Act 149（S.202）自2026年7月1日起生效，允许每个电表安装逆变器总容量最高1,200W的插电式太阳能设备，无需并网协议。设备须符合该法的定义（含UL 3700），并通过智能电表接入。净计量不适用。',
        bullets: [
          'Act 149（S.202）于2026年6月16日签署，自2026年7月1日起生效（该法第6条）',
          '每个电表逆变器总容量上限1,200W；需要智能电表',
          'UL 3700属于该法的设备定义；PromptQuorum无法确认有已认证的套件在佛蒙特州销售（2026年12月22日读取）',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '佛蒙特州Act 149（S.202）于2026年6月16日签署，自2026年7月1日起生效。关于便携式太阳能的众议院法案H.598仅被转交委员会。',
          '根据30 V.S.A. § 256(a)，用户可为每个电表安装逆变器总容量最高1,200W的插电式光伏设备，且仅限使用智能电表的系统。',
          '符合规定的安装无需并网协议、无需事先获得电力公司批准、无需向电力公司缴费（§ 256(b)-(c)）；净计量不适用（§ 256(e)）。',
          '租户须至少提前10天通知房东（§ 256(g)）；该法还涉及地契限制条款（27 V.S.A. § 544）和市政分区条例（24 V.S.A. § 4413(g)）。',
          '该法的设备定义提到UL 3700或同等认证。Hoymiles于2026年12月16日宣布获得系统级UL 3700认证；PromptQuorum无法确认有已认证的套件在佛蒙特州销售。',
        ],
      },
      body1: {
        title: '佛蒙特州Act 149（S.202）有哪些要求？',
        content: [
          '<strong>佛蒙特州Act 149新增了30 V.S.A. § 256：用户可为每个电表安装一台或多台插电式光伏设备，逆变器总容量最高1,200W，且仅限使用智能电表的系统。</strong> 依据§ 256(b)-(c)，此类安装不受§ 248审查（公共利益证书）约束，无需与电力公司签订并网协议，电力公司不得要求其批准、安装费用或设备自带功能之外的额外控制装置。依据§ 256(d)，电力公司仍可就设备造成的供电线路过载收回相关费用。',
          '该法的定义（30 V.S.A. § 201(9)）涵盖这样的设备：设计为通过插入插座的电源线连接到建筑电气系统；具备在停电时防止向建筑配线送电的功能；符合UL Solutions的UL 3700，或其他国家认可测试实验室（NRTL）的同等认证；按IEEE 1547-2018或其后续标准安装和运行；并连接到已接入电网的建筑。由于州议会网站拒绝自动访问，PromptQuorum于2026年12月22日通过Internet Archive上该PDF的存档副本（2026年8月7日抓取）读取了已颁布的法律文本。',
        ],
        columns: ['项目', '佛蒙特州 Act 149（S.202）'],
        rows: [
          { 项目: '签署／生效', '佛蒙特州 Act 149（S.202）': '2026年6月16日／2026年7月1日' },
          { 项目: '功率上限', '佛蒙特州 Act 149（S.202）': '每个电表逆变器总容量1,200W' },
          { 项目: '电表', '佛蒙特州 Act 149（S.202）': '仅限智能电表（§ 256(a)）' },
          { 项目: '电力公司手续', '佛蒙特州 Act 149（S.202）': '无需并网协议、批准或费用' },
          { 项目: '认证', '佛蒙特州 Act 149（S.202）': '定义中含UL 3700或同等NRTL认证' },
          { 项目: '净计量', '佛蒙特州 Act 149（S.202）': '不适用；馈入电网的电量不付费' },
          { 项目: '租户', '佛蒙特州 Act 149（S.202）': '提前10天通知房东' },
          { 项目: 'HOA与市政', '佛蒙特州 Act 149（S.202）': '涵盖限制条款（§ 544）和分区条例' },
        ],
        tableFormat: true,
        callouts: [
          { type: 'note', text: '本页仅为信息目的概述所引用的法律文本，不构成法律或电气方面的建议。涉及具体住宅、租约或HOA规则时，请咨询佛蒙特州律师或有资质的电工。' },
        ],
      },
      body2: {
        title: 'Act 149对房东、HOA和市政有哪些规定？',
        content: [
          '<strong>依据30 V.S.A. § 256(g)，租户须在安装插电式设备前至少10天通知房东，房东有10天时间提出合理限制。</strong> 该法举例说明，租户可自行承担必要的电气工程费用并聘请有执照的电工。如果房东在10天内未回应，租户可以继续安装。未经房东许可，租户不得为安装自行进行或雇人进行电气工程，房东也不能被强制进行或支付电气工程。',
          '该法第4条修订了27 V.S.A. § 544：地契限制、契约及类似的约束性协议，不得禁止或在效果上禁止与所涉地块上建筑相关联的插电式设备；该条对公寓、合作社和出租楼阳台栏杆的例外不适用于插电式设备。第3条修订了24 V.S.A. § 4413(g)：市政分区条例不得规范插电式设备的安装、运行和维护。在公共建筑中，§ 256(f)要求按照Fire and Building Safety Code使用。这些规定如何适用于某个业主协会的具体规则，应请佛蒙特州律师判断。',
        ],
      },
      body3: {
        title: '智能电表、电力公司与住宅线路',
        content: [
          '<strong>§ 256(a)规定，插电式设备只能连接到使用智能电表的系统。</strong> PromptQuorum没有找到佛蒙特州哪些用户装有智能电表的清单，请向您的电力公司咨询，例如Green Mountain Power、Vermont Electric Cooperative或Burlington Electric Department。2026年12月22日仅限这些电力公司网站的搜索没有返回插电式太阳能页面；PromptQuorum没有逐页阅读这些网站。法律文本没有要求通知电力公司，佛蒙特州倡导组织VECAN也有同样的说法。',
          '法律文本没有专用回路或由电工安装的要求；§ 256(a)要求设备临时但牢固地固定在地面或结构上。Vermont Public于2026年4月20日报道，电工对老旧线路的火灾风险表示担忧，电气工人和消防员在法案审议期间曾要求设置专用回路。UL Solutions把过电流、电流倒灌和与GFCI（漏电保护器）的兼容性列为住宅插电式光伏系统的安全顾虑（2026年3月18日的网络研讨会页面）。在插上任何设备之前，有执照的电工可以检查该回路。',
        ],
      },
      body4: {
        title: 'UL 3700、可买到的产品与电气规范',
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=EcoFlow%20STREAM%20Ultra',
            productName: 'EcoFlow STREAM Ultra',
            productCategory: 'balcony-solar-battery',
            priceRange: '1499-1599',
            label: '在 Amazon 查看 EcoFlow STREAM Ultra',
          },
        ],
        content: [
          '<strong>该法的定义要求获得UL Solutions或同等NRTL的UL 3700认证，因此已认证套件何时出现很重要。</strong> UL Solutions于2026年1月8日宣布其UL 3700计划，并将UL 3700描述为Outline of Investigation。Hoymiles于2026年12月16日宣布了其称为首个插电式套件系统级UL 3700认证的结果。pv magazine USA（2026年12月17日）称认证机构为CSA Group，列出了一组固定的组件，并报道了其他厂商微型逆变器层面的认证；仅有微型逆变器认证并不涵盖整套系统。Hoymiles自己的新闻稿仅将认证机构写作“UL”，PromptQuorum无法厘清这一差异。PromptQuorum没有读取认证证书本身。',
          'PromptQuorum无法确认有已认证的套件在佛蒙特州家庭销售。EcoFlow美国站STREAM Ultra产品页（2026年12月22日读取）列出允许插电安装的州为犹他州、马里兰州、康涅狄格州和科罗拉多州，不含佛蒙特州，并显示该产品已售罄。同一页面的脚注称，该产品仅在犹他州可销售和即插即用安装，这与上述四州名单不一致；PromptQuorum无法厘清这一差异。上面的链接只是普通产品链接，并不表示任何套件在佛蒙特州已获认证或可购买。',
          '关于国家电气规范（National Electrical Code），pv magazine USA（GismoPower创始人于2026年10月28日发表的评论文章）称该规范没有插电式太阳能的定义。NFPA于2026年10月22日公布了六项拟议的Tentative Interim Amendments（编号1951至1956）；NFPA 2026年12月3日的备忘录指出，这些提案均未通过Code-Making Panel 4的投票，上诉截止日期为2026年12月8日。PromptQuorum没有找到是否有人提出上诉，也没有找到佛蒙特州适用NEC的哪个版本。',
          '<strong>想比较硬件吗？</strong> 参见<a href="/zh/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">当前美国阳台太阳能家庭电池推荐</a>或<a href="/zh/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">EcoFlow对比Anker对比Zendure生态系统对比</a>。',
        ],
      },
      body5: {
        title: '佛蒙特州家庭能节省多少？',
        content: [
          '<strong>由于§ 256(e)不为馈入电网的电量付费，节省的只是设备发电期间家庭自己用掉的电量。</strong> 美国能源信息署（EIA）列出佛蒙特州住宅平均电价：2026年10月为每千瓦时25.77美分，2025年10月为24.65美分（Electric Power Monthly，表5.6.A，2026年12月22日读取）。发电量取决于屋顶或阳台朝向、遮挡和季节，因此PromptQuorum没有佛蒙特州的发电量数字。',
        ],
      },
      faq: {
        id: 'faq',
        title: '关于佛蒙特州阳台太阳能的快速解答',
        faqs: [
          {
            q: '佛蒙特州要求UL 3700认证吗？',
            a: 'Act 149对插电式光伏设备的定义（30 V.S.A. § 201(9)(C)）要求符合UL Solutions的UL 3700或其他NRTL的同等认证，并按IEEE 1547-2018安装和运行。Hoymiles于2026年12月16日宣布获得系统级认证；PromptQuorum无法确认有已认证的套件在佛蒙特州销售。',
          },
          {
            q: '我需要通知电力公司或签署并网协议吗？',
            a: '依据§ 256(b)-(c)，符合规定的安装无需并网协议、无需事先获得电力公司批准、无需安装费用。法律文本没有要求通知电力公司。不过，§ 256(a)要求使用智能电表。',
          },
          {
            q: '在佛蒙特州，我输出的多余太阳能电力能获得报酬吗？',
            a: '不能。依据§ 256(e)，插电式设备不适用净计量，馈入电网的电量不获补偿，已有净计量系统的用户也不能再安装插电式设备。',
          },
          {
            q: '在佛蒙特州，房东能阻止我安装插电式设备吗？',
            a: '依据§ 256(g)，租户须至少提前10天通知，房东可在10天内提出合理限制，例如租户承担必要的电气工程费用并聘请有执照的电工。房东在10天内未回应的，租户可以继续。具体租约如何适用，应请佛蒙特州律师判断。',
          },
          {
            q: '在佛蒙特州，我的HOA或市政能禁止插电式设备吗？',
            a: 'Act 149修订了27 V.S.A. § 544（地契限制和契约）和24 V.S.A. § 4413(g)（市政分区条例），使其涵盖插电式设备。某个业主协会的具体规则是否属于这些规定，应请佛蒙特州律师判断。',
          },
          {
            q: '在佛蒙特州使用插电式太阳能需要智能电表吗？',
            a: '§ 256(a)规定，插电式设备只能连接到使用智能电表的系统。PromptQuorum没有找到哪些用户装有智能电表的清单，请向您的电力公司咨询。',
          },
          {
            q: '佛蒙特州的法律已经生效了吗？',
            a: '是的。州长于2026年6月16日签署后，Act 149于2026年7月1日生效（第6条）。承载它的法案是S.202；关于便携式太阳能的众议院法案H.598的状态页面仅显示2026年1月7日转交委员会（2026年9月10日的Internet Archive副本）。',
          },
        ],
      },
      related: {
        id: 'related',
        title: '相关阅读',
        items: [
          '[美国阳台太阳能：各州概览](/zh/balcony-solar/balcony-solar-legal-us-states) — 所有已有插电式太阳能法律的州',
          '[新罕布什尔州的阳台太阳能合法吗？](/zh/prompt-bites/is-balcony-solar-legal-new-hampshire) — 相邻州的法律',
          '[缅因州的阳台太阳能合法吗？](/zh/prompt-bites/is-balcony-solar-legal-maine) — 对较大系统设有专用回路规定的新英格兰州',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Vermont General Assembly：Act 149（S.202）颁布版](https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT149/ACT149%20As%20Enacted.pdf) — 法律文本，2026年6月16日签署，2026年7月1日生效',
          '[Act 149颁布版的Internet Archive副本](http://web.archive.org/web/20260807090320/https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT149/ACT149%20As%20Enacted.pdf) — 2026年8月7日抓取的PDF副本，即PromptQuorum读取的文件',
          '[Vermont General Assembly：S.202状态](https://legislature.vermont.gov/bill/status/2026/S.202) — 州长于2026年6月16日签署',
          '[Vermont General Assembly：H.598状态](https://legislature.vermont.gov/bill/status/2026/H.598) — 2026年1月7日转交委员会',
          '[UL Solutions：UL 3700计划发布](https://www.ul.com/news/ul-solutions-debuts-testing-and-certification-framework-safer-plug-solar-across-united-states) — 2026年1月8日',
          '[UL Solutions：插电式光伏系统的住宅安全顾虑](https://www.ul.com/resources/plug-photovoltaic-systems-residential-safety-concerns) — 网络研讨会页面，2026年3月18日',
          '[pv magazine USA刊载的Hoymiles新闻稿](https://pv-magazine-usa.com/press-releases/hoymiles-achieves-first-ul-3700-system-level-certification-for-plug-in-solar-in-the-us/) — 2026年12月16日',
          '[pv magazine USA：Hoymiles的系统级UL 3700认证](https://pv-magazine-usa.com/2026/12/17/hoymiles-says-it-has-achieved-the-first-ever-system-level-ul-3700-certification-for-a-plug-in-solar-kit/) — 2026年12月17日',
          '[NFPA：Proposed TIA No. 1951最终投票结果](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_2020_2023_2026_NEC_P04_Log1951_BallotFinal.pdf) — 2026年12月3日备忘录；编号1952至1956采用相同的文件命名',
          '[pv magazine USA：NEC没有插电式太阳能的定义](https://pv-magazine-usa.com/2026/10/28/our-national-electrical-code-has-no-definition-for-plug-in-solar-six-amendments-would-give-it-one/) — GismoPower创始人的评论文章，2026年10月28日',
          '[Vermont Public：新英格兰的插电式太阳能板](https://www.vermontpublic.org/local-news/2026-04-20/plug-in-solar-panels-new-england) — 2026年4月20日',
          '[VECAN：佛蒙特州的插电式太阳能](https://www.vecan.net/energynews/plug-in-solar-coming-soon-to-a-porch-balcony-or-backyard-near-you) — 面向用户的Act 149摘要',
          '[EcoFlow：STREAM Ultra美国产品页](https://us.ecoflow.com/products/stream-ultra) — 列出的允许插电安装的州，2026年12月22日读取',
          '[美国EIA：Electric Power Monthly，表5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=table_5_06_a) — 各州住宅平均电价，2026年10月',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'US Balcony Solar Regulation',
    heroImage: '/images/is-balcony-solar-legal-vermont-overview-hero-es.webp',
    title: '¿Es legal la energía solar de balcón (enchufable) en Vermont?',
    dateModified: '2026-12-22',
    seoTitle: 'Solar enchufable en Vermont: Act 149 y tope de 1.200 W',
    metaDescription: 'La Act 149 (S.202) de Vermont rige desde el 1 de julio de 2026: 1.200 W por contador, contador inteligente, UL 3700 en la definición, sin net metering.',
    publishDate: '2026-07-16',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    current_hardware_mentioned: ['EcoFlow STREAM Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'Inquilinos y propietarios en EE. UU. que verifican si la energía solar de balcón es legal en Vermont',
    affiliateDisclosure: true,
    parentArticle: '/es/balcony-solar/balcony-solar-legal-us-states',
    siblingBites: [
      'is-balcony-solar-legal-utah',
      'is-balcony-solar-legal-maine',
      'is-balcony-solar-legal-virginia',
      'is-balcony-solar-legal-maryland',
      'is-balcony-solar-legal-colorado',
      'is-balcony-solar-legal-new-hampshire',
      'is-balcony-solar-legal-connecticut',
      'is-balcony-solar-legal-new-jersey',
      'is-balcony-solar-legal-california',
      'is-balcony-solar-legal-new-york',
    ],
    is_living_page: false,
    leadAnswerBlock: '<strong>Según el texto promulgado de la Act 149 (S.202) de Vermont, vigente desde el 1 de julio de 2026, se permite solar enchufable hasta 1.200 W por contador con contador inteligente, sin net metering, si el dispositivo cumple una definición con UL 3700. No es asesoramiento jurídico.</strong>',
    quickAnswerTop: {
      es: {
        question: '¿Es legal la energía solar de balcón (enchufable) en Vermont?',
        answer: 'La Act 149 (S.202) de Vermont, vigente desde el 1 de julio de 2026, permite solar enchufable de hasta 1.200 W de inversor combinado por contador, sin acuerdo de interconexión. Deben cumplir la definición legal, incluido UL 3700, y usar contador inteligente. El net metering queda excluido.',
        bullets: [
          'Act 149 (S.202) firmada el 16 de junio de 2026; vigente desde el 1 de julio de 2026 (sección 6 de la ley)',
          'Tope de 1.200 W de capacidad de inversor combinada por contador eléctrico; contador inteligente obligatorio',
          'UL 3700 forma parte de la definición de dispositivo de la ley; PromptQuorum no pudo confirmar un kit certificado a la venta para Vermont (leído el 22 de diciembre de 2026)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'La Act 149 (S.202) de Vermont se firmó el 16 de junio de 2026 y rige desde el 1 de julio de 2026. H.598, un proyecto de la Cámara sobre energía solar portátil, solo se remitió a comisión.',
          'Según 30 V.S.A. § 256(a), un cliente puede instalar dispositivos fotovoltaicos enchufables de hasta 1.200 W de capacidad de inversor combinada por contador eléctrico, y solo en sistemas con contadores inteligentes.',
          'Una instalación conforme no necesita acuerdo de interconexión, ni aprobación previa de la compañía eléctrica, ni tarifa alguna (§ 256(b)-(c)); el net metering queda excluido (§ 256(e)).',
          'Los inquilinos avisan al arrendador con al menos 10 días de antelación (§ 256(g)); la ley alcanza también a las restricciones de escritura (27 V.S.A. § 544) y a las ordenanzas municipales de zonificación (24 V.S.A. § 4413(g)).',
          'La definición de dispositivo de la ley nombra UL 3700 o una certificación equivalente. Hoymiles anunció el 16 de diciembre de 2026 una certificación UL 3700 a nivel de sistema; PromptQuorum no pudo confirmar que haya un kit certificado a la venta para Vermont.',
        ],
      },
      body1: {
        title: '¿Qué exige la Act 149 (S.202) de Vermont?',
        content: [
          '<strong>La Act 149 de Vermont añade 30 V.S.A. § 256: un cliente puede instalar uno o varios dispositivos fotovoltaicos enchufables por contador eléctrico, hasta 1.200 W de capacidad de inversor combinada, y solo en sistemas con contadores inteligentes.</strong> Según § 256(b)-(c), esa instalación no está sujeta a la revisión del § 248 (certificate of public good), no necesita acuerdo de interconexión con la compañía, y esta no puede exigir su aprobación, una tarifa de instalación ni controles adicionales más allá de lo que integra el dispositivo. Según § 256(d), la compañía aún puede recuperar los costes de una sobrecarga del servicio causada por un dispositivo.',
          'La definición de la ley (30 V.S.A. § 201(9)) abarca un dispositivo diseñado para conectarse mediante un cable enchufado a una toma, con una función que impide energizar la instalación del edificio durante un apagón, que cumple UL 3700 de UL Solutions o una certificación equivalente de otro Nationally Recognized Testing Laboratory (NRTL), que se instala y opera conforme a IEEE 1547-2018 o una norma sucesora, y que se conecta a un edificio conectado a la red. PromptQuorum leyó el texto promulgado el 22 de diciembre de 2026 a partir de una copia del PDF en Internet Archive (capturada el 7 de agosto de 2026), porque el sitio de la legislatura rechazaba los accesos automatizados.',
        ],
        columns: ['Campo', 'Vermont Act 149 (S.202)'],
        rows: [
          { Campo: 'Firma / vigencia', 'Vermont Act 149 (S.202)': '16 jun. 2026 / 1 jul. 2026' },
          { Campo: 'Tope de potencia', 'Vermont Act 149 (S.202)': '1.200 W de inversor combinado por contador' },
          { Campo: 'Contador', 'Vermont Act 149 (S.202)': 'Solo contadores inteligentes (§ 256(a))' },
          { Campo: 'Trámites con la compañía', 'Vermont Act 149 (S.202)': 'Sin acuerdo, aprobación ni tarifa' },
          { Campo: 'Certificación', 'Vermont Act 149 (S.202)': 'UL 3700 o NRTL equivalente, en la definición' },
          { Campo: 'Net metering', 'Vermont Act 149 (S.202)': 'No elegible; excedente no pagado' },
          { Campo: 'Inquilinos', 'Vermont Act 149 (S.202)': 'Aviso de 10 días al arrendador' },
          { Campo: 'HOA y municipios', 'Vermont Act 149 (S.202)': 'Restricciones (§ 544) y zonificación incluidas' },
        ],
        tableFormat: true,
        callouts: [
          { type: 'note', text: 'Esta página resume a título informativo el texto legal citado. No es asesoramiento jurídico ni eléctrico; para una vivienda, un contrato de alquiler o una norma de HOA concretos, consulta a un abogado de Vermont o a un electricista con licencia.' },
        ],
      },
      body2: {
        title: '¿Qué dice la Act 149 sobre arrendadores, HOA y municipios?',
        content: [
          '<strong>Según 30 V.S.A. § 256(g), un inquilino avisa al arrendador con al menos 10 días de antelación antes de instalar un dispositivo enchufable, y el arrendador tiene 10 días para responder con restricciones razonables.</strong> La ley menciona como ejemplo que el inquilino pague las obras eléctricas necesarias y contrate a un electricista con licencia. Si el arrendador no responde en 10 días, el inquilino puede continuar. Un inquilino no puede hacer ni contratar obras eléctricas para la instalación sin permiso del arrendador, y no se puede obligar a un arrendador a realizar ni pagar obras eléctricas.',
          'La sección 4 de la ley modifica 27 V.S.A. § 544: las restricciones de escritura, los convenios y acuerdos vinculantes similares no pueden prohibir ni tener el efecto de prohibir un dispositivo enchufable anexo a edificios de las parcelas cubiertas; la excepción de ese artículo para las barandillas de patio en condominios, cooperativas y edificios de apartamentos no se aplica a los dispositivos enchufables. La sección 3 modifica 24 V.S.A. § 4413(g): una ordenanza municipal de zonificación no puede regular la instalación, el funcionamiento y el mantenimiento de un dispositivo enchufable. En un edificio público, § 256(f) exige un uso conforme al Fire and Building Safety Code. Cómo se aplican estas disposiciones a una norma concreta de una asociación es una cuestión para un abogado de Vermont.',
        ],
      },
      body3: {
        title: 'Contadores inteligentes, compañías eléctricas y cableado de la vivienda',
        content: [
          '<strong>Según § 256(a), los dispositivos enchufables solo se conectan a sistemas con contadores inteligentes.</strong> PromptQuorum no encontró una lista de qué clientes de Vermont tienen uno, así que pregunta a tu compañía, por ejemplo Green Mountain Power, Vermont Electric Cooperative o Burlington Electric Department. Una búsqueda limitada a los sitios de esas compañías el 22 de diciembre de 2026 no devolvió ninguna página sobre solar enchufable; PromptQuorum no leyó esos sitios página por página. El texto de la ley no contiene obligación de avisar a la compañía, y VECAN, un grupo de defensa de Vermont, lo indica igual.',
          'El texto de la ley no exige un circuito dedicado ni la instalación por un electricista; § 256(a) pide que el dispositivo esté fijado de forma temporal pero segura al suelo o a una estructura. Vermont Public informó el 20 de abril de 2026 de que electricistas plantearon riesgos de incendio con cableado antiguo y de que trabajadores eléctricos y bomberos pidieron un circuito dedicado mientras el proyecto estaba en trámite. UL Solutions cita la sobrecorriente, la inyección inversa y la compatibilidad con los interruptores diferenciales (GFCI) entre sus preocupaciones de seguridad residencial para los sistemas fotovoltaicos enchufables (página de seminario web del 18 de marzo de 2026). Un electricista con licencia puede revisar el circuito antes de enchufar nada.',
        ],
      },
      body4: {
        title: 'UL 3700, productos disponibles y el código eléctrico',
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=EcoFlow%20STREAM%20Ultra',
            productName: 'EcoFlow STREAM Ultra',
            productCategory: 'balcony-solar-battery',
            priceRange: '1499-1599',
            label: 'Ver el EcoFlow STREAM Ultra en Amazon',
          },
        ],
        content: [
          '<strong>La definición de la ley exige la certificación UL 3700 de UL Solutions o de un NRTL equivalente, por lo que importa desde cuándo existe un kit certificado.</strong> UL Solutions anunció su programa UL 3700 el 8 de enero de 2026 y describe UL 3700 como un Outline of Investigation. Hoymiles anunció el 16 de diciembre de 2026 lo que presenta como la primera certificación UL 3700 a nivel de sistema para un kit enchufable. pv magazine USA (17 de diciembre de 2026) nombra a CSA Group como certificador, enumera un conjunto fijo de componentes e informa de certificaciones de microinversores de otros fabricantes; un certificado solo del microinversor no cubre un kit completo. El comunicado de Hoymiles nombra al certificador solo como «UL»; PromptQuorum no pudo resolver la diferencia. PromptQuorum no leyó el certificado en sí.',
          'PromptQuorum no pudo confirmar que haya un kit certificado a la venta para hogares de Vermont. La página de producto de EcoFlow en EE. UU. para el STREAM Ultra (leída el 22 de diciembre de 2026) indica la instalación enchufable como permitida en Utah, Maryland, Connecticut y Colorado, no en Vermont, y mostraba el producto como agotado. Una nota al pie de la misma página dice que el producto solo está disponible para la venta y la instalación plug-and-play en Utah, lo que no coincide con esa lista de cuatro estados; PromptQuorum no pudo resolver la diferencia. El enlace de arriba es un simple enlace de producto, no una afirmación de que algún kit esté certificado o disponible en Vermont.',
          'Sobre el National Electrical Code, pv magazine USA (artículo de opinión de los fundadores de GismoPower, 28 de octubre de 2026) afirma que el código no define la energía solar enchufable. NFPA publicó el 22 de octubre de 2026 seis Tentative Interim Amendments propuestas (n.º 1951 a 1956); notas de NFPA fechadas el 3 de diciembre de 2026 indican que ninguna superó la votación del Code-Making Panel 4, con fecha límite de apelación el 8 de diciembre de 2026. PromptQuorum no encontró si se presentó alguna apelación ni qué edición del NEC aplica Vermont.',
          '<strong>¿Quieres comparar hardware?</strong> Consulta las <a href="/es/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">opciones actuales de baterías domésticas en EE. UU. para solar de balcón</a> o la <a href="/es/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">comparación de ecosistemas EcoFlow vs. Anker vs. Zendure</a>.',
        ],
      },
      body5: {
        title: '¿Cuánto puede ahorrar un hogar de Vermont?',
        content: [
          '<strong>El ahorro llega solo de la electricidad que el hogar consume mientras el dispositivo produce, porque § 256(e) no paga nada por lo exportado.</strong> La Administración de Información Energética de EE. UU. (EIA) indica para Vermont un precio residencial medio de 25,77 centavos de dólar por kWh en octubre de 2026 y de 24,65 en octubre de 2025 (Electric Power Monthly, tabla 5.6.A, leída el 22 de diciembre de 2026). PromptQuorum no tiene una cifra de producción para Vermont, porque el rendimiento depende de la orientación del tejado o del balcón, la sombra y la estación.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre solar de balcón en Vermont',
        faqs: [
          {
            q: '¿Vermont exige la certificación UL 3700?',
            a: 'La definición de dispositivo fotovoltaico enchufable de la Act 149 (30 V.S.A. § 201(9)(C)) exige cumplir UL 3700 de UL Solutions o una certificación equivalente de otro NRTL, además de instalación y funcionamiento conforme a IEEE 1547-2018. Hoymiles anunció una certificación a nivel de sistema el 16 de diciembre de 2026; PromptQuorum no pudo confirmar un kit certificado a la venta en Vermont.',
          },
          {
            q: '¿Tengo que avisar a mi compañía eléctrica o firmar un acuerdo de interconexión?',
            a: 'Según § 256(b)-(c), una instalación conforme no necesita acuerdo de interconexión, ni aprobación previa de la compañía, ni tarifa de instalación. El texto de la ley no contiene obligación de avisar a la compañía. Eso sí, § 256(a) exige un contador inteligente.',
          },
          {
            q: '¿Puedo cobrar por el excedente de energía solar que exporto en Vermont?',
            a: 'No. Según § 256(e), un dispositivo enchufable no es elegible para net metering, la generación exportada no se compensa, y un cliente con un sistema de net metering no puede instalar además un dispositivo enchufable.',
          },
          {
            q: '¿Puede mi arrendador impedirme instalar un dispositivo enchufable en Vermont?',
            a: 'Según § 256(g), un inquilino avisa con al menos 10 días de antelación, y el arrendador puede responder en 10 días con restricciones razonables, como que el inquilino pague las obras eléctricas necesarias con un electricista con licencia. Si el arrendador no responde en 10 días, el inquilino puede continuar. Cómo se aplica a un contrato concreto es una cuestión para un abogado de Vermont.',
          },
          {
            q: '¿Pueden mi HOA o mi municipio prohibir un dispositivo enchufable en Vermont?',
            a: 'La Act 149 modifica 27 V.S.A. § 544 (restricciones de escritura y convenios) y 24 V.S.A. § 4413(g) (ordenanzas municipales de zonificación) para incluir los dispositivos enchufables. Si una norma concreta de una asociación entra en estas disposiciones es una cuestión para un abogado de Vermont.',
          },
          {
            q: '¿Necesito un contador inteligente para el solar enchufable en Vermont?',
            a: 'Según § 256(a), los dispositivos enchufables solo se conectan a sistemas con contadores inteligentes. PromptQuorum no encontró una lista de qué clientes tienen uno; pregunta a tu compañía.',
          },
          {
            q: '¿Ya está vigente la ley de Vermont?',
            a: 'Sí. La Act 149 entró en vigor el 1 de julio de 2026 (sección 6), después de que el gobernador la firmara el 16 de junio de 2026. El proyecto que la llevó fue S.202; la página de estado de H.598, un proyecto de la Cámara sobre energía solar portátil, solo muestra la remisión a comisión el 7 de enero de 2026 (copia de Internet Archive del 10 de septiembre de 2026).',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lecturas relacionadas',
        items: [
          '[Solar de balcón en EE. UU.: resumen por estados](/es/balcony-solar/balcony-solar-legal-us-states) — todos los estados con leyes de solar enchufable',
          '[¿Es legal el solar de balcón en New Hampshire?](/es/prompt-bites/is-balcony-solar-legal-new-hampshire) — la ley del estado vecino',
          '[¿Es legal el solar de balcón en Maine?](/es/prompt-bites/is-balcony-solar-legal-maine) — un estado de Nueva Inglaterra con regla de circuito dedicado para sistemas mayores',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Vermont General Assembly: Act 149 (S.202) promulgada](https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT149/ACT149%20As%20Enacted.pdf) — texto legal, firmada el 16 de junio de 2026, vigente desde el 1 de julio de 2026',
          '[Copia de Internet Archive de la Act 149 promulgada](http://web.archive.org/web/20260807090320/https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT149/ACT149%20As%20Enacted.pdf) — copia del PDF del 7 de agosto de 2026, el archivo que leyó PromptQuorum',
          '[Vermont General Assembly: estado de S.202](https://legislature.vermont.gov/bill/status/2026/S.202) — firmada por el gobernador el 16 de junio de 2026',
          '[Vermont General Assembly: estado de H.598](https://legislature.vermont.gov/bill/status/2026/H.598) — remitido a comisión el 7 de enero de 2026',
          '[UL Solutions: anuncio del programa UL 3700](https://www.ul.com/news/ul-solutions-debuts-testing-and-certification-framework-safer-plug-solar-across-united-states) — 8 de enero de 2026',
          '[UL Solutions: sistemas fotovoltaicos enchufables, preocupaciones de seguridad residencial](https://www.ul.com/resources/plug-photovoltaic-systems-residential-safety-concerns) — página de seminario web, 18 de marzo de 2026',
          '[Nota de prensa de Hoymiles en pv magazine USA](https://pv-magazine-usa.com/press-releases/hoymiles-achieves-first-ul-3700-system-level-certification-for-plug-in-solar-in-the-us/) — 16 de diciembre de 2026',
          '[pv magazine USA: certificación UL 3700 a nivel de sistema de Hoymiles](https://pv-magazine-usa.com/2026/12/17/hoymiles-says-it-has-achieved-the-first-ever-system-level-ul-3700-certification-for-a-plug-in-solar-kit/) — 17 de diciembre de 2026',
          '[NFPA: Proposed TIA No. 1951, resultados de la votación final](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_2020_2023_2026_NEC_P04_Log1951_BallotFinal.pdf) — nota del 3 de diciembre de 2026; los n.º 1952 a 1956 siguen el mismo nombre de archivo',
          '[pv magazine USA: el NEC no define el solar enchufable](https://pv-magazine-usa.com/2026/10/28/our-national-electrical-code-has-no-definition-for-plug-in-solar-six-amendments-would-give-it-one/) — artículo de opinión de los fundadores de GismoPower, 28 de octubre de 2026',
          '[Vermont Public: paneles solares enchufables en Nueva Inglaterra](https://www.vermontpublic.org/local-news/2026-04-20/plug-in-solar-panels-new-england) — 20 de abril de 2026',
          '[VECAN: solar enchufable en Vermont](https://www.vecan.net/energynews/plug-in-solar-coming-soon-to-a-porch-balcony-or-backyard-near-you) — resumen de la Act 149 para clientes',
          '[EcoFlow: página de producto del STREAM Ultra en EE. UU.](https://us.ecoflow.com/products/stream-ultra) — estados indicados para la instalación enchufable, leída el 22 de diciembre de 2026',
          '[EIA de EE. UU.: Electric Power Monthly, tabla 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=table_5_06_a) — precio residencial medio por estado, octubre de 2026',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'US Balcony Solar Regulation',
    heroImage: '/images/is-balcony-solar-legal-vermont-overview-hero-pt.webp',
    title: 'A energia solar de varanda (plug-in) é legal em Vermont?',
    dateModified: '2026-12-22',
    seoTitle: 'Solar plug-in em Vermont: Act 149 e limite de 1.200 W',
    metaDescription: 'A Act 149 (S.202) de Vermont vale desde 1º de julho de 2026: 1.200 W por medidor, medidor inteligente, UL 3700 na definição, sem net metering.',
    publishDate: '2026-07-16',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    current_hardware_mentioned: ['EcoFlow STREAM Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'Inquilinos e proprietários nos EUA que verificam se a energia solar de varanda é legal em Vermont',
    affiliateDisclosure: true,
    parentArticle: '/pt/balcony-solar/balcony-solar-legal-us-states',
    siblingBites: [
      'is-balcony-solar-legal-utah',
      'is-balcony-solar-legal-maine',
      'is-balcony-solar-legal-virginia',
      'is-balcony-solar-legal-maryland',
      'is-balcony-solar-legal-colorado',
      'is-balcony-solar-legal-new-hampshire',
      'is-balcony-solar-legal-connecticut',
      'is-balcony-solar-legal-new-jersey',
      'is-balcony-solar-legal-california',
      'is-balcony-solar-legal-new-york',
    ],
    is_living_page: false,
    leadAnswerBlock: '<strong>Segundo o texto promulgado da Act 149 (S.202) de Vermont, em vigor desde 1º de julho de 2026, solar plug-in até 1.200 W por medidor é permitido com medidor inteligente, sem net metering, se o dispositivo atender a uma definição com UL 3700. Não é aconselhamento jurídico.</strong>',
    quickAnswerTop: {
      pt: {
        question: 'A energia solar de varanda (plug-in) é legal em Vermont?',
        answer: 'A Act 149 (S.202) de Vermont, em vigor desde 1º de julho de 2026, permite solar plug-in de até 1.200 W de inversor combinado por medidor, sem acordo de interconexão. Precisam atender à definição legal, incluindo UL 3700, e usar medidor inteligente. O net metering fica excluído.',
        bullets: [
          'Act 149 (S.202) sancionada em 16 de junho de 2026; em vigor desde 1º de julho de 2026 (seção 6 da lei)',
          'Limite de 1.200 W de capacidade de inversor combinada por medidor elétrico; medidor inteligente obrigatório',
          'UL 3700 faz parte da definição de dispositivo da lei; a PromptQuorum não conseguiu confirmar um kit certificado à venda para Vermont (lido em 22 de dezembro de 2026)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'A Act 149 (S.202) de Vermont foi sancionada em 16 de junho de 2026 e vale desde 1º de julho de 2026. A H.598, um projeto da Câmara sobre energia solar portátil, apenas foi enviada a uma comissão.',
          'Segundo 30 V.S.A. § 256(a), um cliente pode instalar dispositivos fotovoltaicos plug-in de até 1.200 W de capacidade de inversor combinada por medidor elétrico, e somente em sistemas com medidores inteligentes.',
          'Uma instalação conforme não precisa de acordo de interconexão, de aprovação prévia da concessionária nem de taxa (§ 256(b)-(c)); o net metering fica excluído (§ 256(e)).',
          'Inquilinos avisam o locador com pelo menos 10 dias de antecedência (§ 256(g)); a lei alcança também restrições em escrituras (27 V.S.A. § 544) e leis municipais de zoneamento (24 V.S.A. § 4413(g)).',
          'A definição de dispositivo da lei cita UL 3700 ou uma certificação equivalente. A Hoymiles anunciou em 16 de dezembro de 2026 uma certificação UL 3700 em nível de sistema; a PromptQuorum não conseguiu confirmar que haja um kit certificado à venda para Vermont.',
        ],
      },
      body1: {
        title: 'O que exige a Act 149 (S.202) de Vermont?',
        content: [
          '<strong>A Act 149 de Vermont acrescenta 30 V.S.A. § 256: um cliente pode instalar um ou mais dispositivos fotovoltaicos plug-in por medidor elétrico, até 1.200 W de capacidade de inversor combinada, e somente em sistemas com medidores inteligentes.</strong> Conforme § 256(b)-(c), essa instalação não está sujeita à revisão do § 248 (certificate of public good), dispensa acordo de interconexão com a concessionária, e esta não pode exigir sua aprovação, uma taxa de instalação nem controles adicionais além do que o dispositivo já integra. Conforme § 256(d), a concessionária ainda pode recuperar os custos de uma sobrecarga do serviço causada por um dispositivo.',
          'A definição da lei (30 V.S.A. § 201(9)) abrange um dispositivo projetado para ligar-se por um cabo a uma tomada, com um recurso que impede energizar a fiação do edifício durante uma queda de energia, que cumpre UL 3700 da UL Solutions ou uma certificação equivalente de outro Nationally Recognized Testing Laboratory (NRTL), que é instalado e operado conforme IEEE 1547-2018 ou uma norma sucessora, e que se conecta a um edifício ligado à rede. A PromptQuorum leu o texto promulgado em 22 de dezembro de 2026 a partir de uma cópia do PDF no Internet Archive (capturada em 7 de agosto de 2026), porque o site do legislativo recusava acessos automatizados.',
        ],
        columns: ['Campo', 'Vermont Act 149 (S.202)'],
        rows: [
          { Campo: 'Sanção / vigência', 'Vermont Act 149 (S.202)': '16 jun. 2026 / 1º jul. 2026' },
          { Campo: 'Limite de potência', 'Vermont Act 149 (S.202)': '1.200 W de inversor combinado por medidor' },
          { Campo: 'Medidor', 'Vermont Act 149 (S.202)': 'Somente medidores inteligentes (§ 256(a))' },
          { Campo: 'Trâmites com a concessionária', 'Vermont Act 149 (S.202)': 'Sem acordo, aprovação nem taxa' },
          { Campo: 'Certificação', 'Vermont Act 149 (S.202)': 'UL 3700 ou NRTL equivalente, na definição' },
          { Campo: 'Net metering', 'Vermont Act 149 (S.202)': 'Não elegível; excedente não pago' },
          { Campo: 'Inquilinos', 'Vermont Act 149 (S.202)': 'Aviso de 10 dias ao locador' },
          { Campo: 'HOA e municípios', 'Vermont Act 149 (S.202)': 'Escrituras (§ 544) e zoneamento incluídos' },
        ],
        tableFormat: true,
        callouts: [
          { type: 'note', text: 'Esta página resume, a título informativo, o texto legal citado. Não é aconselhamento jurídico nem elétrico; para um imóvel, um contrato de aluguel ou uma regra de HOA específicos, consulte um advogado de Vermont ou um eletricista licenciado.' },
        ],
      },
      body2: {
        title: 'O que a Act 149 diz sobre locadores, HOA e municípios?',
        content: [
          '<strong>Conforme 30 V.S.A. § 256(g), um inquilino avisa o locador com pelo menos 10 dias de antecedência antes de instalar um dispositivo plug-in, e o locador tem 10 dias para responder com restrições razoáveis.</strong> A lei cita como exemplo que o inquilino pague as obras elétricas necessárias e contrate um eletricista licenciado. Se o locador não responder em 10 dias, o inquilino pode prosseguir. Um inquilino não pode fazer nem contratar obras elétricas para a instalação sem permissão do locador, e um locador não pode ser obrigado a realizar nem pagar obras elétricas.',
          'A seção 4 da lei altera 27 V.S.A. § 544: restrições em escrituras, convênios e acordos vinculantes semelhantes não podem proibir nem ter o efeito de proibir um dispositivo plug-in anexo a edifícios dos lotes abrangidos; a exceção desse artigo para guarda-corpos de pátio em condomínios, cooperativas e prédios de apartamentos não se aplica a dispositivos plug-in. A seção 3 altera 24 V.S.A. § 4413(g): uma lei municipal de zoneamento não pode regular a instalação, o funcionamento e a manutenção de um dispositivo plug-in. Em edifícios públicos, § 256(f) exige uso conforme o Fire and Building Safety Code. Como essas disposições se aplicam a uma regra concreta de uma associação é uma questão para um advogado de Vermont.',
        ],
      },
      body3: {
        title: 'Medidores inteligentes, concessionárias e fiação da casa',
        content: [
          '<strong>Conforme § 256(a), dispositivos plug-in só se ligam a sistemas com medidores inteligentes.</strong> A PromptQuorum não encontrou uma lista de quais clientes de Vermont têm um, então pergunte à sua concessionária, por exemplo Green Mountain Power, Vermont Electric Cooperative ou Burlington Electric Department. Uma busca limitada aos sites dessas concessionárias em 22 de dezembro de 2026 não retornou nenhuma página sobre solar plug-in; a PromptQuorum não leu esses sites página por página. O texto da lei não contém obrigação de avisar a concessionária, e a VECAN, um grupo de defesa de Vermont, indica o mesmo.',
          'O texto da lei não exige um circuito dedicado nem instalação por eletricista; § 256(a) pede que o dispositivo seja fixado de forma temporária, porém segura, ao solo ou a uma estrutura. A Vermont Public informou em 20 de abril de 2026 que eletricistas levantaram riscos de incêndio com fiação antiga e que trabalhadores elétricos e bombeiros pediram um circuito dedicado enquanto o projeto tramitava. A UL Solutions cita sobrecorrente, retroalimentação e compatibilidade com disjuntores diferenciais (GFCI) entre suas preocupações de segurança residencial para sistemas fotovoltaicos plug-in (página de webinar de 18 de março de 2026). Um eletricista licenciado pode revisar o circuito antes de ligar qualquer coisa.',
        ],
      },
      body4: {
        title: 'UL 3700, produtos disponíveis e o código elétrico',
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=EcoFlow%20STREAM%20Ultra',
            productName: 'EcoFlow STREAM Ultra',
            productCategory: 'balcony-solar-battery',
            priceRange: '1499-1599',
            label: 'Ver o EcoFlow STREAM Ultra na Amazon',
          },
        ],
        content: [
          '<strong>A definição da lei exige certificação UL 3700 da UL Solutions ou de um NRTL equivalente, por isso importa desde quando existe um kit certificado.</strong> A UL Solutions anunciou seu programa UL 3700 em 8 de janeiro de 2026 e descreve a UL 3700 como um Outline of Investigation. A Hoymiles anunciou em 16 de dezembro de 2026 o que apresenta como a primeira certificação UL 3700 em nível de sistema para um kit plug-in. A pv magazine USA (17 de dezembro de 2026) nomeia a CSA Group como certificadora, lista um conjunto fixo de componentes e relata certificações de microinversores de outros fabricantes; um certificado apenas do microinversor não cobre um kit completo. O comunicado da própria Hoymiles nomeia o certificador apenas como “UL”; a PromptQuorum não conseguiu esclarecer a diferença. A PromptQuorum não leu o certificado em si.',
          'A PromptQuorum não conseguiu confirmar que haja um kit certificado à venda para lares de Vermont. A página de produto da EcoFlow nos EUA para o STREAM Ultra (lida em 22 de dezembro de 2026) indica a instalação plug-in como permitida em Utah, Maryland, Connecticut e Colorado, não em Vermont, e mostrava o produto como esgotado. Uma nota de rodapé da mesma página diz que o produto só está disponível para venda e instalação plug-and-play em Utah, o que não corresponde a essa lista de quatro estados; a PromptQuorum não conseguiu esclarecer a diferença. O link acima é um simples link de produto, não uma afirmação de que algum kit esteja certificado ou disponível em Vermont.',
          'Sobre o National Electrical Code, a pv magazine USA (artigo de opinião dos fundadores da GismoPower, 28 de outubro de 2026) afirma que o código não define a energia solar plug-in. A NFPA publicou em 22 de outubro de 2026 seis Tentative Interim Amendments propostas (n.º 1951 a 1956); notas da NFPA datadas de 3 de dezembro de 2026 indicam que nenhuma passou na votação do Code-Making Panel 4, com prazo de recurso em 8 de dezembro de 2026. A PromptQuorum não encontrou se algum recurso foi apresentado nem qual edição do NEC Vermont aplica.',
          '<strong>Quer comparar equipamentos?</strong> Veja as <a href="/pt/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">opções atuais de baterias residenciais nos EUA para solar de varanda</a> ou a <a href="/pt/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">comparação de ecossistemas EcoFlow vs. Anker vs. Zendure</a>.',
        ],
      },
      body5: {
        title: 'Quanto um lar de Vermont pode economizar?',
        content: [
          '<strong>A economia vem apenas da eletricidade que a casa consome enquanto o dispositivo produz, porque § 256(e) não paga nada pelo que é exportado.</strong> A Administração de Informação de Energia dos EUA (EIA) indica para Vermont um preço residencial médio de 25,77 centavos de dólar por kWh em outubro de 2026 e de 24,65 em outubro de 2025 (Electric Power Monthly, tabela 5.6.A, lida em 22 de dezembro de 2026). A PromptQuorum não tem um número de produção para Vermont, porque o rendimento depende da orientação do telhado ou da varanda, da sombra e da estação.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre solar de varanda em Vermont',
        faqs: [
          {
            q: 'Vermont exige certificação UL 3700?',
            a: 'A definição de dispositivo fotovoltaico plug-in da Act 149 (30 V.S.A. § 201(9)(C)) exige cumprir UL 3700 da UL Solutions ou uma certificação equivalente de outro NRTL, além de instalação e operação conforme IEEE 1547-2018. A Hoymiles anunciou uma certificação em nível de sistema em 16 de dezembro de 2026; a PromptQuorum não conseguiu confirmar um kit certificado à venda em Vermont.',
          },
          {
            q: 'Preciso avisar minha concessionária ou assinar um acordo de interconexão?',
            a: 'Conforme § 256(b)-(c), uma instalação conforme não precisa de acordo de interconexão, de aprovação prévia da concessionária nem de taxa de instalação. O texto da lei não contém obrigação de avisar a concessionária. Mas § 256(a) exige um medidor inteligente.',
          },
          {
            q: 'Posso receber pelo excedente de energia solar que exporto em Vermont?',
            a: 'Não. Conforme § 256(e), um dispositivo plug-in não é elegível para net metering, a geração exportada não é compensada, e um cliente com um sistema de net metering não pode instalar também um dispositivo plug-in.',
          },
          {
            q: 'Meu locador pode me impedir de instalar um dispositivo plug-in em Vermont?',
            a: 'Conforme § 256(g), um inquilino avisa com pelo menos 10 dias de antecedência, e o locador pode responder em 10 dias com restrições razoáveis, como o inquilino pagar as obras elétricas necessárias com um eletricista licenciado. Se o locador não responder em 10 dias, o inquilino pode prosseguir. Como isso se aplica a um contrato concreto é uma questão para um advogado de Vermont.',
          },
          {
            q: 'Minha HOA ou meu município podem proibir um dispositivo plug-in em Vermont?',
            a: 'A Act 149 altera 27 V.S.A. § 544 (restrições em escrituras e convênios) e 24 V.S.A. § 4413(g) (leis municipais de zoneamento) para incluir dispositivos plug-in. Se uma regra concreta de uma associação se enquadra nessas disposições é uma questão para um advogado de Vermont.',
          },
          {
            q: 'Preciso de um medidor inteligente para solar plug-in em Vermont?',
            a: 'Conforme § 256(a), dispositivos plug-in só se ligam a sistemas com medidores inteligentes. A PromptQuorum não encontrou uma lista de quais clientes têm um; pergunte à sua concessionária.',
          },
          {
            q: 'A lei de Vermont já está em vigor?',
            a: 'Sim. A Act 149 entrou em vigor em 1º de julho de 2026 (seção 6), depois de o governador sancioná-la em 16 de junho de 2026. O projeto que a originou foi o S.202; a página de status da H.598, um projeto da Câmara sobre energia solar portátil, mostra apenas o envio a uma comissão em 7 de janeiro de 2026 (cópia do Internet Archive de 10 de setembro de 2026).',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Leituras relacionadas',
        items: [
          '[Solar de varanda nos EUA: visão geral por estados](/pt/balcony-solar/balcony-solar-legal-us-states) — todos os estados com leis de solar plug-in',
          '[O solar de varanda é legal em New Hampshire?](/pt/prompt-bites/is-balcony-solar-legal-new-hampshire) — a lei do estado vizinho',
          '[O solar de varanda é legal no Maine?](/pt/prompt-bites/is-balcony-solar-legal-maine) — um estado da Nova Inglaterra com regra de circuito dedicado para sistemas maiores',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Vermont General Assembly: Act 149 (S.202) promulgada](https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT149/ACT149%20As%20Enacted.pdf) — texto legal, sancionada em 16 de junho de 2026, em vigor desde 1º de julho de 2026',
          '[Cópia do Internet Archive da Act 149 promulgada](http://web.archive.org/web/20260807090320/https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT149/ACT149%20As%20Enacted.pdf) — cópia do PDF de 7 de agosto de 2026, o arquivo lido pela PromptQuorum',
          '[Vermont General Assembly: status do S.202](https://legislature.vermont.gov/bill/status/2026/S.202) — sancionado pelo governador em 16 de junho de 2026',
          '[Vermont General Assembly: status do H.598](https://legislature.vermont.gov/bill/status/2026/H.598) — enviado a uma comissão em 7 de janeiro de 2026',
          '[UL Solutions: anúncio do programa UL 3700](https://www.ul.com/news/ul-solutions-debuts-testing-and-certification-framework-safer-plug-solar-across-united-states) — 8 de janeiro de 2026',
          '[UL Solutions: sistemas fotovoltaicos plug-in, preocupações de segurança residencial](https://www.ul.com/resources/plug-photovoltaic-systems-residential-safety-concerns) — página de webinar, 18 de março de 2026',
          '[Comunicado de imprensa da Hoymiles na pv magazine USA](https://pv-magazine-usa.com/press-releases/hoymiles-achieves-first-ul-3700-system-level-certification-for-plug-in-solar-in-the-us/) — 16 de dezembro de 2026',
          '[pv magazine USA: certificação UL 3700 em nível de sistema da Hoymiles](https://pv-magazine-usa.com/2026/12/17/hoymiles-says-it-has-achieved-the-first-ever-system-level-ul-3700-certification-for-a-plug-in-solar-kit/) — 17 de dezembro de 2026',
          '[NFPA: Proposed TIA No. 1951, resultados da votação final](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_2020_2023_2026_NEC_P04_Log1951_BallotFinal.pdf) — nota de 3 de dezembro de 2026; os n.º 1952 a 1956 seguem o mesmo nome de arquivo',
          '[pv magazine USA: o NEC não define solar plug-in](https://pv-magazine-usa.com/2026/10/28/our-national-electrical-code-has-no-definition-for-plug-in-solar-six-amendments-would-give-it-one/) — artigo de opinião dos fundadores da GismoPower, 28 de outubro de 2026',
          '[Vermont Public: painéis solares plug-in na Nova Inglaterra](https://www.vermontpublic.org/local-news/2026-04-20/plug-in-solar-panels-new-england) — 20 de abril de 2026',
          '[VECAN: solar plug-in em Vermont](https://www.vecan.net/energynews/plug-in-solar-coming-soon-to-a-porch-balcony-or-backyard-near-you) — resumo da Act 149 para clientes',
          '[EcoFlow: página de produto do STREAM Ultra nos EUA](https://us.ecoflow.com/products/stream-ultra) — estados indicados para instalação plug-in, lida em 22 de dezembro de 2026',
          '[EIA dos EUA: Electric Power Monthly, tabela 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=table_5_06_a) — preço residencial médio por estado, outubro de 2026',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'US Balcony Solar Regulation',
    heroImage: '/images/is-balcony-solar-legal-vermont-overview-hero-ar.webp',
    title: 'هل الطاقة الشمسية للشرفات (القابلة للتوصيل) قانونية في فيرمونت؟',
    dateModified: '2026-12-22',
    seoTitle: 'الطاقة الشمسية للشرفات في فيرمونت: Act 149 وحد 1,200W',
    metaDescription: 'يسري قانون Act 149 (S.202) في فيرمونت منذ 1 يوليو 2026: حد 1,200 واط لكل عداد، عداد ذكي، UL 3700 في التعريف، ولا قياس صافٍ للكهرباء.',
    publishDate: '2026-07-16',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    current_hardware_mentioned: ['EcoFlow STREAM Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'المستأجرون وأصحاب المنازل في الولايات المتحدة الذين يتحققون من قانونية الطاقة الشمسية للشرفات في فيرمونت',
    affiliateDisclosure: true,
    parentArticle: '/ar/balcony-solar/balcony-solar-legal-us-states',
    siblingBites: [
      'is-balcony-solar-legal-utah',
      'is-balcony-solar-legal-maine',
      'is-balcony-solar-legal-virginia',
      'is-balcony-solar-legal-maryland',
      'is-balcony-solar-legal-colorado',
      'is-balcony-solar-legal-new-hampshire',
      'is-balcony-solar-legal-connecticut',
      'is-balcony-solar-legal-new-jersey',
      'is-balcony-solar-legal-california',
      'is-balcony-solar-legal-new-york',
    ],
    is_living_page: false,
    leadAnswerBlock: '<strong>وفق النص المُصدَر لقانون Act 149 (S.202) في فيرمونت، الساري منذ 1 يوليو 2026، يُسمح بالطاقة الشمسية القابلة للتوصيل حتى 1,200 واط لكل عداد في الأنظمة ذات العدادات الذكية دون قياس صافٍ، إذا استوفى الجهاز تعريفًا يذكر UL 3700. هذه ليست استشارة قانونية.</strong>',
    quickAnswerTop: {
      ar: {
        question: 'هل الطاقة الشمسية للشرفات (القابلة للتوصيل) قانونية في فيرمونت؟',
        answer: 'يسمح قانون Act 149 (S.202) في فيرمونت، الساري منذ 1 يوليو 2026، بأجهزة شمسية قابلة للتوصيل حتى 1,200 واط من سعة العاكس المجمّعة لكل عداد، دون اتفاقية ربط. ويجب أن تستوفي الأجهزة تعريف القانون، ومنه UL 3700، وأن تُوصَّل عبر عداد ذكي. أما القياس الصافي فمستثنى.',
        bullets: [
          'وُقّع قانون Act 149 (S.202) في 16 يونيو 2026 وهو ساري منذ 1 يوليو 2026 (المادة 6 من القانون)',
          'حد 1,200 واط من سعة العاكس المجمّعة لكل عداد كهربائي؛ والعداد الذكي مطلوب',
          'UL 3700 جزء من تعريف الجهاز في القانون؛ ولم تتمكن PromptQuorum من تأكيد وجود مجموعة معتمدة معروضة للبيع في فيرمونت (قُرئ في 22 ديسمبر 2026)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'وُقّع قانون Act 149 (S.202) في فيرمونت في 16 يونيو 2026 وهو ساري منذ 1 يوليو 2026. أما H.598، وهو مشروع قانون في مجلس النواب عن الطاقة الشمسية المحمولة، فقد أُحيل إلى لجنة فقط.',
          'بموجب 30 V.S.A. § 256(a) يجوز للعميل تركيب أجهزة كهروضوئية قابلة للتوصيل حتى 1,200 واط من سعة العاكس المجمّعة لكل عداد كهربائي، وفي الأنظمة ذات العدادات الذكية فقط.',
          'لا يحتاج التركيب المطابق إلى اتفاقية ربط ولا إلى موافقة مسبقة من شركة الكهرباء ولا إلى رسوم (§ 256(b)-(c))؛ والقياس الصافي مستثنى (§ 256(e)).',
          'يُخطر المستأجرون المؤجّر قبل 10 أيام على الأقل (§ 256(g))؛ ويمتد القانون أيضًا إلى قيود صكوك الملكية (27 V.S.A. § 544) ولوائح التقسيم البلدية (24 V.S.A. § 4413(g)).',
          'يذكر تعريف الجهاز في القانون UL 3700 أو شهادة معادلة. وأعلنت Hoymiles في 16 ديسمبر 2026 شهادة UL 3700 على مستوى النظام؛ ولم تتمكن PromptQuorum من تأكيد وجود مجموعة معتمدة معروضة للبيع في فيرمونت.',
        ],
      },
      body1: {
        title: 'ماذا يشترط قانون Act 149 (S.202) في فيرمونت؟',
        content: [
          '<strong>يضيف قانون Act 149 في فيرمونت المادة 30 V.S.A. § 256 التي تتيح للعميل تركيب جهاز كهروضوئي قابل للتوصيل أو أكثر لكل عداد كهربائي، حتى 1,200 واط من سعة العاكس المجمّعة، وفي الأنظمة ذات العدادات الذكية فقط.</strong> وفق § 256(b)-(c) لا يخضع هذا التركيب لمراجعة § 248 (شهادة المصلحة العامة)، ولا يحتاج إلى اتفاقية ربط مع شركة الكهرباء، ولا يجوز للشركة أن تشترط موافقتها أو رسم تركيب أو ضوابط إضافية تتجاوز ما يتضمنه الجهاز. ووفق § 256(d) يجوز للشركة أن تسترد تكاليف الحمل الزائد على الخدمة الذي يسببه جهاز.',
          'يشمل تعريف القانون (30 V.S.A. § 201(9)) جهازًا مصممًا للاتصال بمقبس عبر سلك، وفيه ميزة تمنعه من تغذية أسلاك المبنى أثناء انقطاع التيار، ويستوفي UL 3700 الصادر عن UL Solutions أو شهادة معادلة من مختبر اختبار معترف به وطنيًا (NRTL) آخر، ويُركَّب ويُشغَّل وفق IEEE 1547-2018 أو معيار لاحق له، ويتصل بمبنى موصول بالشبكة. وقد قرأت PromptQuorum النص المُصدَر في 22 ديسمبر 2026 من نسخة ملف PDF المحفوظة في Internet Archive (التُقطت في 7 أغسطس 2026)، لأن موقع الهيئة التشريعية كان يرفض الوصول الآلي.',
        ],
        columns: ['الحقل', 'Vermont Act 149 (S.202)'],
        rows: [
          { 'الحقل': 'التوقيع / السريان', 'Vermont Act 149 (S.202)': '16 يونيو 2026 / 1 يوليو 2026' },
          { 'الحقل': 'حد السعة', 'Vermont Act 149 (S.202)': '1,200 واط عاكس مجمّع لكل عداد' },
          { 'الحقل': 'العداد', 'Vermont Act 149 (S.202)': 'عدادات ذكية فقط (§ 256(a))' },
          { 'الحقل': 'خطوات شركة الكهرباء', 'Vermont Act 149 (S.202)': 'لا اتفاقية ولا موافقة ولا رسوم' },
          { 'الحقل': 'الاعتماد', 'Vermont Act 149 (S.202)': 'UL 3700 أو NRTL معادل، في التعريف' },
          { 'الحقل': 'القياس الصافي', 'Vermont Act 149 (S.202)': 'غير مؤهل؛ الفائض المصدَّر لا يُدفع' },
          { 'الحقل': 'المستأجرون', 'Vermont Act 149 (S.202)': 'إخطار المؤجّر قبل 10 أيام' },
          { 'الحقل': 'الاتحادات والبلدات', 'Vermont Act 149 (S.202)': 'الصكوك (§ 544) والتقسيم مشمولان' },
        ],
        tableFormat: true,
        callouts: [
          { type: 'note', text: 'تلخّص هذه الصفحة النص القانوني المذكور لأغراض معلوماتية. وهي ليست استشارة قانونية أو كهربائية؛ وبخصوص عقار أو عقد إيجار أو قاعدة اتحاد ملاك محددة، استشر محاميًا في فيرمونت أو كهربائيًا مرخصًا.' },
        ],
      },
      body2: {
        title: 'ماذا يقول قانون Act 149 عن المؤجّرين واتحادات الملاك والبلدات؟',
        content: [
          '<strong>وفق 30 V.S.A. § 256(g) يُخطر المستأجر المؤجّر قبل 10 أيام على الأقل من تركيب جهاز قابل للتوصيل، ولدى المؤجّر 10 أيام للرد بقيود معقولة.</strong> ويذكر القانون مثالًا على ذلك أن يدفع المستأجر تكلفة الأعمال الكهربائية اللازمة وأن يستعين بكهربائي مرخص. وإذا لم يرد المؤجّر خلال 10 أيام جاز للمستأجر المضي في التركيب. ولا يجوز للمستأجر أن ينفذ أعمالًا كهربائية للتركيب أو يكلّف بها دون إذن المؤجّر، ولا يجوز إلزام المؤجّر بتنفيذ أعمال كهربائية أو دفع تكلفتها.',
          'تعدّل المادة 4 من القانون 27 V.S.A. § 544: فلا يجوز لقيود صكوك الملكية والتعهدات والاتفاقات الملزمة المشابهة أن تحظر جهازًا قابلًا للتوصيل ملحقًا بمباني القطع المشمولة أو أن يكون أثرها حظره؛ ولا ينطبق استثناء هذه المادة المتعلق بدرابزين الفناء في الوحدات المشتركة والتعاونيات ومباني الشقق على الأجهزة القابلة للتوصيل. وتعدّل المادة 3 القانون 24 V.S.A. § 4413(g): فلا يجوز للائحة تقسيم بلدية أن تنظّم تركيب جهاز قابل للتوصيل وتشغيله وصيانته. وفي المباني العامة يشترط § 256(f) الاستخدام وفق Fire and Building Safety Code. أما كيفية انطباق هذه الأحكام على قاعدة بعينها لدى اتحاد ملاك فمسألة لمحامٍ في فيرمونت.',
        ],
      },
      body3: {
        title: 'العدادات الذكية وشركات الكهرباء وأسلاك المنزل',
        content: [
          '<strong>وفق § 256(a) لا تُوصَّل الأجهزة القابلة للتوصيل إلا بأنظمة ذات عدادات ذكية.</strong> لم تجد PromptQuorum قائمة بالعملاء في فيرمونت الذين لديهم عداد ذكي، فاسأل شركتك، مثل Green Mountain Power أو Vermont Electric Cooperative أو Burlington Electric Department. ولم يُظهر بحث مقصور على مواقع هذه الشركات في 22 ديسمبر 2026 أي صفحة عن الطاقة الشمسية القابلة للتوصيل؛ ولم تقرأ PromptQuorum هذه المواقع صفحة صفحة. ولا يتضمن نص القانون التزامًا بإخطار الشركة، وتذكر VECAN، وهي جهة مناصرة في فيرمونت، الأمر نفسه.',
          'لا يشترط نص القانون دائرة مخصصة ولا تركيبًا بواسطة كهربائي؛ ويطلب § 256(a) أن يكون الجهاز مثبتًا بشكل مؤقت لكن آمن بالأرض أو بمنشأة. وذكرت Vermont Public في 20 أبريل 2026 أن كهربائيين أثاروا مخاطر الحريق مع الأسلاك القديمة، وأن عمال الكهرباء ورجال الإطفاء طالبوا بدائرة مخصصة أثناء نظر المشروع. وتذكر UL Solutions التيار الزائد والتغذية العكسية وتوافق قواطع التسرب الأرضي (GFCI) ضمن مخاوفها بشأن السلامة السكنية للأنظمة الكهروضوئية القابلة للتوصيل (صفحة ندوة عبر الإنترنت بتاريخ 18 مارس 2026). ويمكن لكهربائي مرخص أن يفحص الدائرة قبل توصيل أي شيء.',
        ],
      },
      body4: {
        title: 'UL 3700 والمنتجات المتاحة ومدونة الكهرباء',
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=EcoFlow%20STREAM%20Ultra',
            productName: 'EcoFlow STREAM Ultra',
            productCategory: 'balcony-solar-battery',
            priceRange: '1499-1599',
            label: 'عرض EcoFlow STREAM Ultra على أمازون',
          },
        ],
        content: [
          '<strong>يشترط تعريف القانون شهادة UL 3700 من UL Solutions أو من NRTL معادل، ولذلك يهم متى توجد مجموعة معتمدة.</strong> أعلنت UL Solutions برنامج UL 3700 في 8 يناير 2026 وتصف UL 3700 بأنه Outline of Investigation. وأعلنت Hoymiles في 16 ديسمبر 2026 ما تقدمه على أنه أول شهادة UL 3700 على مستوى النظام لمجموعة قابلة للتوصيل. وتذكر pv magazine USA (17 ديسمبر 2026) أن جهة الاعتماد هي CSA Group، وتسرد مجموعة ثابتة من المكونات، وتنقل شهادات للعاكسات الصغيرة لدى مصنّعين آخرين؛ وشهادة للعاكس الصغير وحده لا تغطي مجموعة كاملة. أما بيان Hoymiles نفسه فيذكر جهة الاعتماد باسم «UL» فقط؛ ولم تتمكن PromptQuorum من حسم هذا الاختلاف. ولم تقرأ PromptQuorum الشهادة نفسها.',
          'لم تتمكن PromptQuorum من تأكيد وجود مجموعة معتمدة معروضة للبيع لمنازل فيرمونت. وتذكر صفحة منتج EcoFlow الأمريكية لـ STREAM Ultra (قُرئت في 22 ديسمبر 2026) أن التركيب القابل للتوصيل مسموح في يوتا وميريلاند وكونيتيكت وكولورادو، وليس في فيرمونت، وكان المنتج معروضًا بوصفه نافدًا. وتذكر حاشية في الصفحة نفسها أن المنتج متاح للبيع وللتركيب بالتوصيل المباشر في يوتا فقط، وهذا لا يطابق قائمة الولايات الأربع؛ ولم تتمكن PromptQuorum من حسم هذا الاختلاف. والرابط أعلاه رابط منتج عادي، لا ادعاء بأن أي مجموعة معتمدة أو متاحة في فيرمونت.',
          'وبخصوص National Electrical Code، تذكر pv magazine USA (مقال رأي لمؤسسي GismoPower، 28 أكتوبر 2026) أن المدونة لا تعرّف الطاقة الشمسية القابلة للتوصيل. ونشرت NFPA في 22 أكتوبر 2026 ست تعديلات مؤقتة مقترحة (Tentative Interim Amendments، الأرقام 1951 إلى 1956)؛ وتفيد مذكرات NFPA المؤرخة 3 ديسمبر 2026 بأن أيًّا منها لم يجتز تصويت Code-Making Panel 4، مع موعد نهائي للاستئناف في 8 ديسمبر 2026. ولم تجد PromptQuorum ما إذا قُدّم أي استئناف ولا أي إصدار من NEC تطبّقه فيرمونت.',
          '<strong>تريد مقارنة المعدات؟</strong> اطّلع على <a href="/ar/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">الخيارات الحالية لبطاريات المنازل في الولايات المتحدة للطاقة الشمسية للشرفات</a> أو على <a href="/ar/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">مقارنة منظومات EcoFlow وAnker وZendure</a>.',
        ],
      },
      body5: {
        title: 'كم يمكن أن يوفّر منزل في فيرمونت؟',
        content: [
          '<strong>لا يأتي التوفير إلا من الكهرباء التي يستهلكها المنزل أثناء إنتاج الجهاز، لأن § 256(e) لا يدفع شيئًا مقابل الفائض المصدَّر.</strong> تذكر إدارة معلومات الطاقة الأمريكية (EIA) لفيرمونت متوسط سعر سكني قدره 25.77 سنتًا أمريكيًا لكل كيلوواط ساعة في أكتوبر 2026 و24.65 في أكتوبر 2025 (Electric Power Monthly، الجدول 5.6.A، قُرئ في 22 ديسمبر 2026). وليس لدى PromptQuorum رقم إنتاج لفيرمونت، لأن المردود يتوقف على اتجاه السطح أو الشرفة والظل والفصل.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة عن الطاقة الشمسية للشرفات في فيرمونت',
        faqs: [
          {
            q: 'هل تشترط فيرمونت شهادة UL 3700؟',
            a: 'يشترط تعريف الجهاز الكهروضوئي القابل للتوصيل في Act 149 (30 V.S.A. § 201(9)(C)) استيفاء UL 3700 الصادر عن UL Solutions أو شهادة معادلة من NRTL آخر، إضافة إلى التركيب والتشغيل وفق IEEE 1547-2018. وأعلنت Hoymiles شهادة على مستوى النظام في 16 ديسمبر 2026؛ ولم تتمكن PromptQuorum من تأكيد وجود مجموعة معتمدة معروضة للبيع في فيرمونت.',
          },
          {
            q: 'هل يجب أن أُخطر شركة الكهرباء أو أوقّع اتفاقية ربط؟',
            a: 'وفق § 256(b)-(c) لا يحتاج التركيب المطابق إلى اتفاقية ربط ولا إلى موافقة مسبقة من الشركة ولا إلى رسم تركيب. ولا يتضمن نص القانون التزامًا بإخطار الشركة. لكن § 256(a) يشترط عدادًا ذكيًا.',
          },
          {
            q: 'هل يمكنني الحصول على مقابل للفائض الشمسي الذي أصدّره في فيرمونت؟',
            a: 'لا. وفق § 256(e) لا يؤهَّل الجهاز القابل للتوصيل للقياس الصافي، ولا يُعوَّض عن الإنتاج المصدَّر، ولا يجوز للعميل الذي لديه نظام قياس صافٍ أن يركّب جهازًا قابلًا للتوصيل أيضًا.',
          },
          {
            q: 'هل يستطيع مؤجّري منعي من تركيب جهاز قابل للتوصيل في فيرمونت؟',
            a: 'وفق § 256(g) يُخطر المستأجر قبل 10 أيام على الأقل، ويجوز للمؤجّر الرد خلال 10 أيام بقيود معقولة، مثل أن يدفع المستأجر تكلفة الأعمال الكهربائية اللازمة بواسطة كهربائي مرخص. وإذا لم يرد المؤجّر خلال 10 أيام جاز للمستأجر المضي. أما كيفية انطباق ذلك على عقد بعينه فمسألة لمحامٍ في فيرمونت.',
          },
          {
            q: 'هل يمكن لاتحاد الملاك أو البلدية حظر جهاز قابل للتوصيل في فيرمونت؟',
            a: 'يعدّل قانون Act 149 المادة 27 V.S.A. § 544 (قيود الصكوك والتعهدات) والمادة 24 V.S.A. § 4413(g) (لوائح التقسيم البلدية) لتشمل الأجهزة القابلة للتوصيل. وما إذا كانت قاعدة بعينها لدى اتحاد ملاك تدخل في هذه الأحكام فمسألة لمحامٍ في فيرمونت.',
          },
          {
            q: 'هل أحتاج إلى عداد ذكي للطاقة الشمسية القابلة للتوصيل في فيرمونت؟',
            a: 'وفق § 256(a) لا تُوصَّل الأجهزة القابلة للتوصيل إلا بأنظمة ذات عدادات ذكية. ولم تجد PromptQuorum قائمة بالعملاء الذين لديهم عداد ذكي؛ فاسأل شركتك.',
          },
          {
            q: 'هل قانون فيرمونت ساري المفعول الآن؟',
            a: 'نعم. بدأ سريان Act 149 في 1 يوليو 2026 (المادة 6)، بعد أن وقّعه الحاكم في 16 يونيو 2026. والمشروع الذي أفضى إليه هو S.202؛ أما صفحة حالة H.598، وهو مشروع في مجلس النواب عن الطاقة الشمسية المحمولة، فلا تُظهر سوى الإحالة إلى لجنة في 7 يناير 2026 (نسخة Internet Archive بتاريخ 10 سبتمبر 2026).',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'قراءات ذات صلة',
        items: [
          '[الطاقة الشمسية للشرفات في الولايات المتحدة: نظرة عامة حسب الولاية](/ar/balcony-solar/balcony-solar-legal-us-states) — جميع الولايات التي لديها قوانين للطاقة الشمسية القابلة للتوصيل',
          '[هل الطاقة الشمسية للشرفات قانونية في نيو هامبشير؟](/ar/prompt-bites/is-balcony-solar-legal-new-hampshire) — قانون الولاية المجاورة',
          '[هل الطاقة الشمسية للشرفات قانونية في مين؟](/ar/prompt-bites/is-balcony-solar-legal-maine) — ولاية في نيو إنجلاند لديها قاعدة دائرة مخصصة للأنظمة الأكبر',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[الجمعية العامة لفيرمونت: قانون Act 149 (S.202) بصيغته المُصدَرة](https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT149/ACT149%20As%20Enacted.pdf) — النص القانوني، وُقّع في 16 يونيو 2026، ساري منذ 1 يوليو 2026',
          '[نسخة Internet Archive من Act 149 المُصدَر](http://web.archive.org/web/20260807090320/https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT149/ACT149%20As%20Enacted.pdf) — نسخة ملف PDF بتاريخ 7 أغسطس 2026، وهي الملف الذي قرأته PromptQuorum',
          '[الجمعية العامة لفيرمونت: حالة S.202](https://legislature.vermont.gov/bill/status/2026/S.202) — وقّعه الحاكم في 16 يونيو 2026',
          '[الجمعية العامة لفيرمونت: حالة H.598](https://legislature.vermont.gov/bill/status/2026/H.598) — أُحيل إلى لجنة في 7 يناير 2026',
          '[UL Solutions: إعلان برنامج UL 3700](https://www.ul.com/news/ul-solutions-debuts-testing-and-certification-framework-safer-plug-solar-across-united-states) — 8 يناير 2026',
          '[UL Solutions: الأنظمة الكهروضوئية القابلة للتوصيل ومخاوف السلامة السكنية](https://www.ul.com/resources/plug-photovoltaic-systems-residential-safety-concerns) — صفحة ندوة عبر الإنترنت، 18 مارس 2026',
          '[بيان Hoymiles الصحفي في pv magazine USA](https://pv-magazine-usa.com/press-releases/hoymiles-achieves-first-ul-3700-system-level-certification-for-plug-in-solar-in-the-us/) — 16 ديسمبر 2026',
          '[pv magazine USA: شهادة UL 3700 على مستوى النظام لدى Hoymiles](https://pv-magazine-usa.com/2026/12/17/hoymiles-says-it-has-achieved-the-first-ever-system-level-ul-3700-certification-for-a-plug-in-solar-kit/) — 17 ديسمبر 2026',
          '[NFPA: Proposed TIA No. 1951، نتائج التصويت النهائي](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_2020_2023_2026_NEC_P04_Log1951_BallotFinal.pdf) — مذكرة بتاريخ 3 ديسمبر 2026؛ والأرقام 1952 إلى 1956 تتبع اسم الملف نفسه',
          '[pv magazine USA: لا تعريف للطاقة الشمسية القابلة للتوصيل في NEC](https://pv-magazine-usa.com/2026/10/28/our-national-electrical-code-has-no-definition-for-plug-in-solar-six-amendments-would-give-it-one/) — مقال رأي لمؤسسي GismoPower، 28 أكتوبر 2026',
          '[Vermont Public: ألواح شمسية قابلة للتوصيل في نيو إنجلاند](https://www.vermontpublic.org/local-news/2026-04-20/plug-in-solar-panels-new-england) — 20 أبريل 2026',
          '[VECAN: الطاقة الشمسية القابلة للتوصيل في فيرمونت](https://www.vecan.net/energynews/plug-in-solar-coming-soon-to-a-porch-balcony-or-backyard-near-you) — ملخص Act 149 للعملاء',
          '[EcoFlow: صفحة منتج STREAM Ultra الأمريكية](https://us.ecoflow.com/products/stream-ultra) — الولايات المذكورة للتركيب القابل للتوصيل، قُرئت في 22 ديسمبر 2026',
          '[EIA الأمريكية: Electric Power Monthly، الجدول 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=table_5_06_a) — متوسط السعر السكني حسب الولاية، أكتوبر 2026',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'US Balcony Solar Regulation',
    heroImage: '/images/is-balcony-solar-legal-vermont-overview-hero-ko.webp',
    title: '버몬트에서 플러그인 베란다 태양광은 합법인가?',
    dateModified: '2026-12-22',
    seoTitle: '버몬트 베란다 태양광: Act 149 규정과 1,200W 상한',
    metaDescription: '버몬트 Act 149(S.202)는 2026년 7월 1일부터 시행됩니다. 계량기당 1,200W 상한, 스마트 계량기, 정의에 UL 3700 포함, 넷미터링 제외.',
    publishDate: '2026-07-16',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    current_hardware_mentioned: ['EcoFlow STREAM Ultra'],
    educationalLevel: 'Intermediate',
    audience: '버몬트에서 베란다 태양광이 합법인지 확인하는 미국 세입자와 주택 소유자',
    affiliateDisclosure: true,
    parentArticle: '/ko/balcony-solar/balcony-solar-legal-us-states',
    siblingBites: [
      'is-balcony-solar-legal-utah',
      'is-balcony-solar-legal-maine',
      'is-balcony-solar-legal-virginia',
      'is-balcony-solar-legal-maryland',
      'is-balcony-solar-legal-colorado',
      'is-balcony-solar-legal-new-hampshire',
      'is-balcony-solar-legal-connecticut',
      'is-balcony-solar-legal-new-jersey',
      'is-balcony-solar-legal-california',
      'is-balcony-solar-legal-new-york',
    ],
    is_living_page: false,
    leadAnswerBlock: '<strong>버몬트 Act 149(S.202)의 공포된 조문(2026년 7월 1일 시행)에 따르면, 스마트 계량기를 쓰는 시스템에서 UL 3700을 명시한 정의를 충족하는 장치는 계량기당 1,200W까지 넷미터링 없이 설치할 수 있습니다. 법률 자문이 아닙니다.</strong>',
    quickAnswerTop: {
      ko: {
        question: '버몬트에서 플러그인 베란다 태양광은 합법인가?',
        answer: '2026년 7월 1일부터 시행 중인 버몬트 Act 149(S.202)는 계량기당 합산 인버터 용량 1,200W까지의 플러그인 태양광 장치를 연계 계약 없이 허용합니다. 장치는 UL 3700을 포함한 법의 정의를 충족해야 하며 스마트 계량기를 통해 연결해야 합니다. 넷미터링은 제외됩니다.',
        bullets: [
          'Act 149(S.202)는 2026년 6월 16일 서명되어 2026년 7월 1일부터 시행 중입니다(법 제6조)',
          '전기 계량기당 합산 인버터 용량 1,200W 상한, 스마트 계량기 필수',
          'UL 3700은 법의 장치 정의에 포함됩니다. PromptQuorum은 버몬트용으로 판매 중인 인증 키트를 확인하지 못했습니다(2026년 12월 22일 읽음)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '버몬트 Act 149(S.202)는 2026년 6월 16일 서명되어 2026년 7월 1일부터 시행 중입니다. 휴대용 태양광에 관한 하원 법안 H.598은 위원회에 회부되는 데 그쳤습니다.',
          '30 V.S.A. § 256(a)에 따르면 고객은 전기 계량기당 합산 인버터 용량 1,200W까지의 플러그인 태양광 장치를 설치할 수 있으며, 스마트 계량기를 쓰는 시스템에서만 가능합니다.',
          '요건을 충족한 설치에는 연계 계약, 전력회사의 사전 승인, 전력회사 수수료가 필요하지 않습니다(§ 256(b)-(c)). 넷미터링은 제외됩니다(§ 256(e)).',
          '세입자는 집주인에게 최소 10일 전에 통지해야 합니다(§ 256(g)). 이 법은 증서상의 제한 약정(27 V.S.A. § 544)과 지자체 용도지역 조례(24 V.S.A. § 4413(g))에도 미칩니다.',
          '법의 장치 정의는 UL 3700 또는 동등한 인증을 명시합니다. Hoymiles는 2026년 12월 16일 시스템 단위 UL 3700 인증을 발표했으며, PromptQuorum은 버몬트용으로 판매 중인 인증 키트를 확인하지 못했습니다.',
        ],
      },
      body1: {
        title: '버몬트 Act 149(S.202)는 무엇을 요구하는가?',
        content: [
          '<strong>버몬트 Act 149는 30 V.S.A. § 256을 추가하여, 고객이 전기 계량기당 하나 이상의 플러그인 태양광 장치를 합산 인버터 용량 1,200W까지 설치할 수 있게 하며, 스마트 계량기를 쓰는 시스템에서만 가능합니다.</strong> § 256(b)-(c)에 따르면 이러한 설치는 § 248 심사(공익 인증서)의 대상이 아니고, 전력회사와의 연계 계약이 필요 없으며, 전력회사는 승인, 설치 수수료, 장치에 내장된 것을 넘는 추가 제어를 요구할 수 없습니다. § 256(d)에 따라 전력회사는 장치로 인한 서비스 과부하 비용을 회수할 수 있습니다.',
          '법의 정의(30 V.S.A. § 201(9))는 콘센트에 꽂는 코드로 연결하도록 설계되고, 정전 중 건물 배선에 전기를 흘려보내지 않는 기능이 있으며, UL Solutions의 UL 3700 또는 다른 국가공인시험소(NRTL)의 동등한 인증을 충족하고, IEEE 1547-2018 또는 그 후속 표준에 따라 설치·운영되며, 전력망에 연결된 건물에 연결되는 장치를 대상으로 합니다. PromptQuorum은 주 의회 사이트가 자동 접속을 거부했으므로, 공포된 법 조문을 Internet Archive에 보관된 PDF 사본(2026년 8월 7일 수집)으로 2026년 12월 22일에 읽었습니다.',
        ],
        columns: ['항목', 'Vermont Act 149 (S.202)'],
        rows: [
          { '항목': '서명 / 시행', 'Vermont Act 149 (S.202)': '2026.6.16 / 2026.7.1' },
          { '항목': '용량 상한', 'Vermont Act 149 (S.202)': '계량기당 합산 인버터 1,200W' },
          { '항목': '계량기', 'Vermont Act 149 (S.202)': '스마트 계량기만 (§ 256(a))' },
          { '항목': '전력회사 절차', 'Vermont Act 149 (S.202)': '연계 계약·승인·수수료 없음' },
          { '항목': '인증', 'Vermont Act 149 (S.202)': '정의에 UL 3700 또는 동등한 NRTL' },
          { '항목': '넷미터링', 'Vermont Act 149 (S.202)': '대상 아님, 역송 전력 보상 없음' },
          { '항목': '세입자', 'Vermont Act 149 (S.202)': '집주인에게 10일 전 통지' },
          { '항목': 'HOA·지자체', 'Vermont Act 149 (S.202)': '증서 제한(§ 544)·용도지역 포함' },
        ],
        tableFormat: true,
        callouts: [
          { type: 'note', text: '이 페이지는 인용한 법 조문을 정보 제공 목적으로 요약한 것입니다. 법률 또는 전기 자문이 아닙니다. 특정 주택, 임대차 계약, HOA 규정에 대해서는 버몬트 변호사나 면허 있는 전기 기술자에게 문의하십시오.' },
        ],
      },
      body2: {
        title: 'Act 149는 집주인, HOA, 지자체에 대해 무엇을 정하는가?',
        content: [
          '<strong>30 V.S.A. § 256(g)에 따르면 세입자는 플러그인 장치를 설치하기 최소 10일 전에 집주인에게 통지하며, 집주인은 10일 안에 합리적인 제한을 달아 회신할 수 있습니다.</strong> 법은 예로 세입자가 필요한 전기 공사 비용을 부담하고 면허 있는 전기 기술자를 쓰는 것을 듭니다. 집주인이 10일 안에 회신하지 않으면 세입자는 진행할 수 있습니다. 세입자는 집주인의 허락 없이 설치를 위한 전기 공사를 직접 하거나 맡길 수 없고, 집주인에게 전기 공사를 하거나 비용을 부담하도록 강제할 수도 없습니다.',
          '법 제4조는 27 V.S.A. § 544를 개정합니다. 증서상의 제한, 약정 및 이와 유사한 구속력 있는 합의는 대상 부지의 건물에 부착된 플러그인 장치를 금지하거나 금지하는 효과를 가질 수 없으며, 콘도·협동조합·아파트 건물의 파티오 난간에 관한 이 조항의 예외는 플러그인 장치에 적용되지 않습니다. 제3조는 24 V.S.A. § 4413(g)를 개정합니다. 지자체 용도지역 조례는 플러그인 장치의 설치, 운영, 유지를 규제할 수 없습니다. 공공 건물에서는 § 256(f)가 Fire and Building Safety Code에 따른 사용을 요구합니다. 이 조항들이 특정 협회 규정에 어떻게 적용되는지는 버몬트 변호사가 판단할 문제입니다.',
        ],
      },
      body3: {
        title: '스마트 계량기, 전력회사, 주택 배선',
        content: [
          '<strong>§ 256(a)에 따르면 플러그인 장치는 스마트 계량기를 쓰는 시스템에만 연결합니다.</strong> PromptQuorum은 버몬트에서 어떤 고객이 스마트 계량기를 쓰는지 알려 주는 목록을 찾지 못했으므로, Green Mountain Power, Vermont Electric Cooperative, Burlington Electric Department 같은 해당 전력회사에 문의하십시오. 2026년 12월 22일 이 전력회사들의 사이트로 한정해 검색했지만 플러그인 태양광 페이지는 나오지 않았으며, PromptQuorum은 이 사이트들을 페이지별로 읽지는 않았습니다. 법 조문에는 전력회사에 통지할 의무가 없으며, 버몬트의 옹호 단체 VECAN도 같은 내용을 안내합니다.',
          '법 조문은 전용 회로나 전기 기술자의 설치를 요구하지 않으며, § 256(a)는 장치가 지면 또는 구조물에 임시로 그러나 안전하게 부착되도록 요구합니다. Vermont Public은 2026년 4월 20일, 전기 기술자들이 오래된 배선에서의 화재 위험을 제기했고 법안이 심의되는 동안 전기 노동자와 소방관이 전용 회로를 요구했다고 보도했습니다. UL Solutions는 플러그인 태양광 시스템의 주거 안전 우려로 과전류, 역류, 누전 차단기(GFCI) 호환성을 듭니다(2026년 3월 18일자 웨비나 페이지). 면허 있는 전기 기술자가 연결하기 전에 회로를 점검할 수 있습니다.',
        ],
      },
      body4: {
        title: 'UL 3700, 구입 가능한 제품, 전기 규정',
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=EcoFlow%20STREAM%20Ultra',
            productName: 'EcoFlow STREAM Ultra',
            productCategory: 'balcony-solar-battery',
            priceRange: '1499-1599',
            label: '아마존에서 EcoFlow STREAM Ultra 보기',
          },
        ],
        content: [
          '<strong>법의 정의는 UL Solutions의 UL 3700 또는 동등한 NRTL 인증을 요구하므로, 인증 키트가 언제부터 존재하는지가 중요합니다.</strong> UL Solutions는 2026년 1월 8일 UL 3700 프로그램을 발표했고 UL 3700을 Outline of Investigation으로 설명합니다. Hoymiles는 2026년 12월 16일 플러그인 키트에 대한 최초의 시스템 단위 UL 3700 인증이라고 밝힌 내용을 발표했습니다. pv magazine USA(2026년 12월 17일)는 인증 기관으로 CSA Group을 지목하고 고정된 구성 요소 목록을 제시하며 다른 제조사의 마이크로인버터 인증도 보도합니다. 마이크로인버터만의 인증서는 완제품 키트를 포괄하지 않습니다. Hoymiles 자체 발표문은 인증 기관을 “UL”로만 적고 있으며, PromptQuorum은 이 차이를 해소하지 못했습니다. PromptQuorum은 인증서 자체를 읽지 못했습니다.',
          'PromptQuorum은 버몬트 가정용으로 판매 중인 인증 키트를 확인하지 못했습니다. EcoFlow 미국 STREAM Ultra 제품 페이지(2026년 12월 22일 읽음)는 플러그인 설치가 유타, 메릴랜드, 코네티컷, 콜로라도에서 허용된다고 안내하며 버몬트는 포함하지 않았고, 제품은 품절로 표시되어 있었습니다. 같은 페이지의 각주에는 이 제품이 유타에서만 판매 및 플러그 앤드 플레이 설치가 가능하다고 되어 있어, 네 개 주 목록과 일치하지 않습니다. PromptQuorum은 이 차이를 해소하지 못했습니다. 위 링크는 단순한 제품 링크이며, 어떤 키트가 버몬트에서 인증되었거나 구입 가능하다는 주장이 아닙니다.',
          '전기 규정(National Electrical Code)에 관해 pv magazine USA(GismoPower 공동 창업자 기고문, 2026년 10월 28일)는 이 규정이 플러그인 태양광을 정의하지 않는다고 밝힙니다. NFPA는 2026년 10월 22일 여섯 건의 Tentative Interim Amendment 제안(1951~1956번)을 공개했으며, 2026년 12월 3일자 NFPA 메모에 따르면 어느 것도 Code-Making Panel 4 투표를 통과하지 못했고 이의 신청 마감은 2026년 12월 8일이었습니다. PromptQuorum은 이의 신청이 제기되었는지, 버몬트가 어느 NEC 판을 시행하는지 확인하지 못했습니다.',
          '<strong>장비를 비교해 보고 싶으십니까?</strong> <a href="/ko/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">베란다 태양광용 미국 가정용 배터리의 현재 선택지</a>나 <a href="/ko/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">EcoFlow, Anker, Zendure 생태계 비교</a>를 참고하십시오.',
        ],
      },
      body5: {
        title: '버몬트 가정은 얼마나 절약할 수 있는가?',
        content: [
          '<strong>§ 256(e)는 역송한 전력에 대해 아무것도 지급하지 않으므로, 절약은 장치가 발전하는 동안 가정이 소비하는 전기에서만 생깁니다.</strong> 미국 에너지정보청(EIA)은 버몬트의 주거용 평균 가격을 2026년 10월 kWh당 25.77센트, 2025년 10월 24.65센트로 제시합니다(Electric Power Monthly, 표 5.6.A, 2026년 12월 22일 읽음). 발전량은 지붕 또는 베란다의 방향, 그늘, 계절에 따라 달라지므로 PromptQuorum에는 버몬트의 발전량 수치가 없습니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '버몬트 베란다 태양광에 관한 빠른 답변',
        faqs: [
          {
            q: '버몬트는 UL 3700 인증을 요구하는가?',
            a: 'Act 149의 플러그인 태양광 장치 정의(30 V.S.A. § 201(9)(C))는 UL Solutions의 UL 3700 또는 다른 NRTL의 동등한 인증 충족과 IEEE 1547-2018에 따른 설치·운영을 요구합니다. Hoymiles는 2026년 12월 16일 시스템 단위 인증을 발표했으며, PromptQuorum은 버몬트에서 판매 중인 인증 키트를 확인하지 못했습니다.',
          },
          {
            q: '전력회사에 통지하거나 연계 계약을 체결해야 하는가?',
            a: '§ 256(b)-(c)에 따르면 요건을 충족한 설치에는 연계 계약, 전력회사의 사전 승인, 설치 수수료가 필요하지 않습니다. 법 조문에는 전력회사에 통지할 의무가 없습니다. 다만 § 256(a)는 스마트 계량기를 요구합니다.',
          },
          {
            q: '버몬트에서 역송하는 잉여 태양광 전력에 대가를 받을 수 있는가?',
            a: '아니요. § 256(e)에 따르면 플러그인 장치는 넷미터링 대상이 아니고, 역송된 발전량은 보상되지 않으며, 넷미터링 시스템이 있는 고객은 플러그인 장치를 추가로 설치할 수 없습니다.',
          },
          {
            q: '버몬트에서 집주인이 플러그인 장치 설치를 막을 수 있는가?',
            a: '§ 256(g)에 따르면 세입자는 최소 10일 전에 통지하고, 집주인은 10일 안에 합리적인 제한을 달아 회신할 수 있습니다. 예를 들어 세입자가 면허 있는 전기 기술자로 필요한 전기 공사 비용을 부담하는 것입니다. 집주인이 10일 안에 회신하지 않으면 세입자는 진행할 수 있습니다. 특정 계약에 어떻게 적용되는지는 버몬트 변호사가 판단할 문제입니다.',
          },
          {
            q: '버몬트에서 HOA나 지자체가 플러그인 장치를 금지할 수 있는가?',
            a: 'Act 149는 27 V.S.A. § 544(증서상의 제한과 약정)와 24 V.S.A. § 4413(g)(지자체 용도지역 조례)를 개정하여 플러그인 장치를 포함시킵니다. 특정 협회 규정이 이 조항에 해당하는지는 버몬트 변호사가 판단할 문제입니다.',
          },
          {
            q: '버몬트에서 플러그인 태양광에 스마트 계량기가 필요한가?',
            a: '§ 256(a)에 따르면 플러그인 장치는 스마트 계량기를 쓰는 시스템에만 연결합니다. PromptQuorum은 어떤 고객이 스마트 계량기를 쓰는지 알려 주는 목록을 찾지 못했으므로, 해당 전력회사에 문의하십시오.',
          },
          {
            q: '버몬트 법은 이미 시행 중인가?',
            a: '예. Act 149는 주지사가 2026년 6월 16일 서명한 뒤 2026년 7월 1일(제6조)부터 시행 중입니다. 이 법으로 이어진 법안은 S.202였으며, 휴대용 태양광에 관한 하원 법안 H.598의 진행 상황 페이지에는 2026년 1월 7일 위원회에 회부된 기록만 있습니다(2026년 9월 10일자 Internet Archive 사본).',
          },
        ],
      },
      related: {
        id: 'related',
        title: '관련 글',
        items: [
          '[미국 베란다 태양광: 주별 개요](/ko/balcony-solar/balcony-solar-legal-us-states) — 플러그인 태양광 법이 있는 모든 주',
          '[뉴햄프셔에서 베란다 태양광은 합법인가?](/ko/prompt-bites/is-balcony-solar-legal-new-hampshire) — 인접 주의 법',
          '[메인에서 베란다 태양광은 합법인가?](/ko/prompt-bites/is-balcony-solar-legal-maine) — 더 큰 시스템에 전용 회로 규정이 있는 뉴잉글랜드의 주',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Vermont General Assembly: 공포된 Act 149(S.202)](https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT149/ACT149%20As%20Enacted.pdf) — 법 조문, 2026년 6월 16일 서명, 2026년 7월 1일 시행',
          '[Internet Archive의 공포된 Act 149 사본](http://web.archive.org/web/20260807090320/https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT149/ACT149%20As%20Enacted.pdf) — 2026년 8월 7일자 PDF 사본, PromptQuorum이 읽은 파일',
          '[Vermont General Assembly: S.202 진행 상황](https://legislature.vermont.gov/bill/status/2026/S.202) — 2026년 6월 16일 주지사 서명',
          '[Vermont General Assembly: H.598 진행 상황](https://legislature.vermont.gov/bill/status/2026/H.598) — 2026년 1월 7일 위원회 회부',
          '[UL Solutions: UL 3700 프로그램 발표](https://www.ul.com/news/ul-solutions-debuts-testing-and-certification-framework-safer-plug-solar-across-united-states) — 2026년 1월 8일',
          '[UL Solutions: 플러그인 태양광 시스템의 주거 안전 우려](https://www.ul.com/resources/plug-photovoltaic-systems-residential-safety-concerns) — 웨비나 페이지, 2026년 3월 18일',
          '[pv magazine USA의 Hoymiles 보도자료](https://pv-magazine-usa.com/press-releases/hoymiles-achieves-first-ul-3700-system-level-certification-for-plug-in-solar-in-the-us/) — 2026년 12월 16일',
          '[pv magazine USA: Hoymiles의 시스템 단위 UL 3700 인증](https://pv-magazine-usa.com/2026/12/17/hoymiles-says-it-has-achieved-the-first-ever-system-level-ul-3700-certification-for-a-plug-in-solar-kit/) — 2026년 12월 17일',
          '[NFPA: Proposed TIA No. 1951 최종 투표 결과](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_2020_2023_2026_NEC_P04_Log1951_BallotFinal.pdf) — 2026년 12월 3일자 메모, 1952~1956번도 같은 파일명 형식',
          '[pv magazine USA: NEC에는 플러그인 태양광 정의가 없음](https://pv-magazine-usa.com/2026/10/28/our-national-electrical-code-has-no-definition-for-plug-in-solar-six-amendments-would-give-it-one/) — GismoPower 공동 창업자 기고문, 2026년 10월 28일',
          '[Vermont Public: 뉴잉글랜드의 플러그인 태양광 패널](https://www.vermontpublic.org/local-news/2026-04-20/plug-in-solar-panels-new-england) — 2026년 4월 20일',
          '[VECAN: 버몬트의 플러그인 태양광](https://www.vecan.net/energynews/plug-in-solar-coming-soon-to-a-porch-balcony-or-backyard-near-you) — 고객용 Act 149 요약',
          '[EcoFlow: 미국 STREAM Ultra 제품 페이지](https://us.ecoflow.com/products/stream-ultra) — 플러그인 설치가 안내된 주, 2026년 12월 22일 읽음',
          '[미국 EIA: Electric Power Monthly, 표 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=table_5_06_a) — 주별 주거용 평균 가격, 2026년 10월',
        ],
      },
    },
  },
}
