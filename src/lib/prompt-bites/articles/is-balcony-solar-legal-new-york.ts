// Slug: is-balcony-solar-legal-new-york
// EXCEPTION to PROMPT_BITES_WRITING_GUIDE.md: part of the balcony-solar
// state-regulation series. See is-balcony-solar-legal-utah.ts header for the
// full exception rationale.
// STATUS 2026-12-23: VETOED. Governor Hochul vetoed A.9111C/S.8512C on 2026-12-19
// (Canary Media 2026-12-21 + state tracker). No dedicated plug-in law in NY; existing
// utility interconnection rules apply. Re-check in 2027 for a new bill. Hero images still show the old "delivered to the Governor" bullet.
import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'US Balcony Solar Regulation',
    heroImage: '/images/is-balcony-solar-legal-new-york-overview-hero-en.webp',
    title: 'Is Balcony Solar Legal in New York?',
    dateModified: '2026-12-23',
    seoTitle: 'Is Balcony Solar Legal in New York? | Prompt Bites | PromptQuorum',
    metaDescription: 'No: Governor Hochul vetoed New York\'s SUNNY Act in 2026 over fire safety concerns. Plug-in solar still falls under existing utility interconnection rules.',
    publishDate: '2026-09-02',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-01-02',
    current_hardware_mentioned: ['EcoFlow STREAM Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'US renters and homeowners checking whether balcony solar is legal in New York',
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
      'is-balcony-solar-legal-vermont',
      'is-balcony-solar-legal-connecticut',
      'is-balcony-solar-legal-new-jersey',
      'is-balcony-solar-legal-california',
    ],
    is_living_page: false,
    quickAnswerTop: {
      en: {
        question: 'Is balcony solar legal in New York?',
        answer: 'No dedicated law allows it. Governor Kathy Hochul vetoed the SUNNY Act (A.9111C/S.8512C), which would have legalized plug-in solar up to 1,200W, on December 19, 2026, citing unresolved fire safety concerns; her office said she will look for ways to advance the issue next year. For a New York renter, this means no plug-in solar law applies today: existing utility interconnection rules do, so check with your utility, such as Con Edison, before you plug anything in. The bill would not have overridden landlord, co-op or HOA rules either.',
        bullets: [
          'Passed the legislature (final Senate and Assembly votes on May 28, 2026); vetoed by Governor Hochul on December 19, 2026',
          'Would cap devices at 1,200W, certified as a complete plug-in system and installed to state fire and building code',
          'Would NOT bar landlords, co-op or condo boards, or HOAs from restricting the devices',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'New York\'s SUNNY Act will not become law: Governor Hochul vetoed it on December 19, 2026, over unresolved fire safety concerns ([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-plug-in-solar-bill-last-minute-veto)).',
          'Had it become law, certified plug-in devices up to 1,200W would have needed no utility interconnection agreement or net metering, only a notice to the utility within 30 days. After the veto, existing interconnection rules apply.',
          'The bill contains no protection against landlord, co-op board or HOA restrictions.',
          'New York households paid an average 28.42¢/kWh in September 2026, well above the U.S. average of 18.17¢/kWh.',
        ],
      },
      body1: {
        title: 'What Is the SUNNY Act and What Would It Require in New York?',
        content: [
          '<strong>The SUNNY (Solar Up Now New York) Act is a bill, A.9111C/S.8512C, that would create a separate category for small plug-in solar devices.</strong> It covers devices that connect through a standard electrical outlet and put out at most 1,200W. Each one must be listed or certified by an accredited national testing laboratory as a complete plug-in photovoltaic system, follow the state fire and building code and the maker\'s instructions, and include a safety feature that stops it from energizing the building or the grid during an outage ([bill page](https://assembly.state.ny.us/leg/?bn=A09111&term=2025&Summary=Y&Actions=Y&Memo=Y)).',
          '<strong>Utilities could not require approval or charge fees for the device.</strong> Owners would have to notify their utility within 30 days of installation. Power exported to the grid would not be paid for unless the owner signs a separate agreement. The bill would take effect on the 90th day after becoming law.',
          '<strong>The bill does not override landlords, co-op boards, condo boards or HOAs.</strong> Colorado and New Jersey passed protections against such bans; New York\'s bill has none. The state\'s existing solar-rights law is written around rooftop systems and may not cover a panel on a balcony railing ([pv magazine](https://pv-magazine-usa.com/2026/06/01/new-york-legislature-passes-sunny-act-plug-in-solar-legislation/)).',
        ],
        columns: ['Field', 'New York SUNNY Act'],
        rows: [
          { 'Field': 'Status', 'New York SUNNY Act': 'Vetoed by the Governor on December 19, 2026' },
          { 'Field': 'Veto reason', 'New York SUNNY Act': 'Unresolved fire safety concerns' },
          { 'Field': 'Wattage cap', 'New York SUNNY Act': '1,200W through a standard electrical outlet' },
          { 'Field': 'Certification', 'New York SUNNY Act': 'Complete plug-in system, accredited national testing laboratory' },
          { 'Field': 'Utility notice', 'New York SUNNY Act': 'Within 30 days after installation; no prior approval' },
          { 'Field': 'HOA / landlord', 'New York SUNNY Act': 'Not preempted by the bill' },
        ],
        tableFormat: true,
      },
      timeline: {
        title: 'What Happens Next, and What Can You Do Now?',
        content: [
          '<strong>Governor Hochul vetoed the SUNNY Act on December 19, 2026; according to Canary Media, she is the first U.S. governor to veto balcony solar legislation.</strong> She said she supports plug-in solar but rejected the bill over unresolved fire safety concerns, and her office said she will look for ways to advance the issue next year ([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-plug-in-solar-bill-last-minute-veto), [Canary Media state tracker](https://www.canarymedia.com/articles/solar/states-passing-balcony-solar-laws)). Both houses could override a veto by a two-thirds vote ([New York Constitution, Article IV, section 7](https://www.nysenate.gov/legislation/laws/CNS/A4S7)); Canary Media\'s report does not mention such a vote. Until a new law passes, plug-in solar in New York stays under the existing utility interconnection rules.',
        ],
        items: [
          'Read your lease, co-op house rules or HOA rules, and ask in writing before you buy.',
          'Ask the seller for the certification of the complete system, not only of the microinverter.',
          'Do not block a fire escape, window exit or other escape route with panels or cables.',
          'Do not plug a system into your home wiring before your utility, for example Con Edison, has told you which interconnection rules apply.',
          'Follow your utility\'s interconnection process; the 30-day notice in the vetoed bill does not apply.',
        ],
        callouts: [
          { type: 'note', text: 'This is general information, not legal or electrical advice. Check the current bill status, your building rules and your utility before you install anything.' },
        ],
      },
      body2: {
        title: 'What Could Balcony Solar Save in New York?',
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=EcoFlow%20STREAM%20Ultra',
            productName: 'EcoFlow STREAM Ultra',
            productCategory: 'balcony-solar-battery',
            priceRange: '1200-1350',
            label: 'Check EcoFlow STREAM Ultra price on Amazon',
          },
        ],
        content: [
          '<strong>New York\'s average residential electricity price was 28.42¢/kWh in September 2026, against 18.17¢/kWh for the United States and 13.41¢/kWh for Utah</strong> ([EIA, Table 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)). Solar United Neighbors estimates that a 1,200W system costing under $3,000 could save a New York household about $400 to $800 a year ([as reported by Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)). Your result depends on sun, shade, orientation and how much power you use at home.',
          'The bill asks for certification of the complete system but does not name a standard. Intertek has certified the Mango Power S kit to UL 3700, the UL standard outline for plug-in solar, according to an announcement reported by [pv magazine](https://pv-magazine-usa.com/2026/09/21/plug-in-solar-roundup-mango-power-gets-ul-3700-bright-saver-kicks-off-crowdfunding/). PromptQuorum has not tested it, and a certification does not make a kit legal in New York, where the SUNNY Act was vetoed and no plug-in solar law is in force.',
          '<strong>Want to compare hardware?</strong> See the <a href="/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">current US home-battery picks for balcony solar</a> or the <a href="/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">EcoFlow vs. Anker vs. Zendure ecosystem comparison</a> — plain product links, not a claim that any specific kit is certified or available in New York today.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About New York Balcony Solar',
        faqs: [
          {
            q: 'Is balcony solar legal in New York right now?',
            a: 'No dedicated law allows it. Governor Hochul vetoed the SUNNY Act on December 19, 2026, citing unresolved fire safety concerns. Existing utility interconnection rules apply, so ask your utility, such as Con Edison, before you plug in a system.',
          },
          {
            q: 'What is the SUNNY Act in New York?',
            a: 'It was bill A.9111C/S.8512C, the Solar Up Now New York Act. It would have allowed certified plug-in solar devices up to 1,200W without a utility interconnection agreement or net metering. Governor Hochul vetoed it on December 19, 2026.',
          },
          {
            q: 'What happens after Governor Hochul\'s veto?',
            a: 'The bill does not become law unless both houses override the veto by a two-thirds vote; Canary Media\'s report does not mention such a vote. Her office said she will look for ways to advance plug-in solar next year (2027).',
          },
          {
            q: 'Does plug-in solar apply to renters and New York City apartments?',
            a: 'The bill is a state law and would cover New York City. It does not give renters or co-op owners a right to install, so you still need to follow your lease or house rules.',
          },
          {
            q: 'Can my landlord or co-op board ban balcony solar?',
            a: 'The SUNNY Act would not stop them. Unlike Colorado and New Jersey, it has no rule against landlord, co-op, condo or HOA restrictions.',
          },
          {
            q: 'What certification would New York require?',
            a: 'The device would need to be listed or certified as a complete plug-in photovoltaic system by an accredited national testing laboratory and installed to the state fire and building code. The bill does not name UL 3700.',
          },
          {
            q: 'How much could a balcony solar system save in New York?',
            a: 'Solar United Neighbors estimates about $400 to $800 a year for a 1,200W system costing under $3,000. That is an estimate, not a guarantee.',
          },
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'US Balcony Solar Regulation',
    heroImage: '/images/is-balcony-solar-legal-new-york-overview-hero-de.webp',
    title: 'Ist Balkonsolar in New York legal?',
    dateModified: '2026-12-23',
    seoTitle: 'Ist Balkonsolar in New York legal? | Prompt Bites | PromptQuorum',
    metaDescription: 'Nein: Gouverneurin Hochul hat den SUNNY Act 2026 wegen Brandschutzbedenken per Veto gestoppt. Für Steckersolar gelten weiter die Netzanschlussregeln.',
    publishDate: '2026-09-02',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-01-02',
    current_hardware_mentioned: ['EcoFlow STREAM Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'US-Mieter und Eigenheimbesitzer, die prüfen, ob Balkonsolar in New York legal ist',
    affiliateDisclosure: true,
    parentArticle: '/de/balcony-solar/balcony-solar-legal-us-states',
    siblingBites: [
      'is-balcony-solar-legal-utah',
      'is-balcony-solar-legal-maine',
      'is-balcony-solar-legal-virginia',
      'is-balcony-solar-legal-maryland',
      'is-balcony-solar-legal-colorado',
      'is-balcony-solar-legal-new-hampshire',
      'is-balcony-solar-legal-vermont',
      'is-balcony-solar-legal-connecticut',
      'is-balcony-solar-legal-new-jersey',
      'is-balcony-solar-legal-california',
    ],
    is_living_page: false,
    quickAnswerTop: {
      de: {
        question: 'Ist Balkonsolar in New York legal?',
        answer: 'Nein, ein eigenes Gesetz gibt es nicht. Gouverneurin Kathy Hochul hat den SUNNY Act (A.9111C/S.8512C), der steckerfertige Solargeräte bis 1.200 W erlaubt hätte, am 19. Dezember 2026 wegen ungeklärter Brandschutzbedenken per Veto gestoppt; ihr Büro will im nächsten Jahr nach Wegen suchen, das Thema voranzubringen. Für Mieter in New York heißt das: Ein Steckersolar-Gesetz gibt es nicht, es gelten die bestehenden Netzanschlussregeln der Versorger. Fragen Sie Ihren Versorger, etwa Con Edison, bevor Sie etwas einstecken. Regeln von Vermietern, Genossenschaften oder HOAs hätte der Entwurf ohnehin nicht außer Kraft gesetzt.',
        bullets: [
          'Vom Parlament verabschiedet (letzte Abstimmungen in Senat und Versammlung am 28. Mai 2026); am 19. Dezember 2026 per Veto der Gouverneurin gestoppt',
          'Obergrenze 1.200 W, zertifiziert als komplettes Stecksystem und nach staatlichen Brandschutz- und Bauvorschriften installiert',
          'Würde Vermietern, Genossenschaften, Eigentümergemeinschaften oder HOAs Einschränkungen NICHT verbieten',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Der SUNNY Act wird kein Gesetz: Gouverneurin Hochul hat am 19. Dezember 2026 wegen ungeklärter Brandschutzbedenken ihr Veto eingelegt ([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-plug-in-solar-bill-last-minute-veto)).',
          'Als Gesetz hätten zertifizierte Steckergeräte bis 1.200 W weder Netzanschlussvertrag noch Net Metering gebraucht, nur eine Meldung an den Versorger innerhalb von 30 Tagen. Nach dem Veto gelten die bestehenden Netzanschlussregeln.',
          'Der Entwurf schützt nicht vor Verboten durch Vermieter, Genossenschaften oder HOAs.',
          'Haushalte in New York zahlten im September 2026 durchschnittlich 28,42 Cent/kWh, deutlich mehr als der US-Schnitt von 18,17 Cent/kWh.',
        ],
      },
      body1: {
        title: 'Was ist der SUNNY Act und was würde er in New York verlangen?',
        content: [
          '<strong>Der SUNNY Act (Solar Up Now New York) ist der Gesetzentwurf A.9111C/S.8512C, der für kleine steckerfertige Solargeräte eine eigene Kategorie schaffen würde.</strong> Er gilt für Geräte, die über eine normale Steckdose angeschlossen werden und höchstens 1.200 W abgeben. Jedes Gerät muss von einem akkreditierten nationalen Prüflabor als komplettes Steckersolarsystem gelistet oder zertifiziert sein, die staatlichen Brandschutz- und Bauvorschriften sowie die Herstelleranleitung einhalten und eine Schutzfunktion haben, die bei einem Ausfall das Einspeisen in Gebäude oder Netz verhindert ([Seite zum Entwurf](https://assembly.state.ny.us/leg/?bn=A09111&term=2025&Summary=Y&Actions=Y&Memo=Y)).',
          '<strong>Versorger dürften keine Genehmigung verlangen und keine Gebühren für das Gerät erheben.</strong> Eigentümer müssten ihren Versorger innerhalb von 30 Tagen nach der Installation informieren. Ins Netz eingespeister Strom würde ohne gesonderten Vertrag nicht vergütet. Das Gesetz träte am 90. Tag nach Zustandekommen in Kraft.',
          '<strong>Der Entwurf setzt sich nicht über Vermieter, Genossenschaftsvorstände, Eigentümergemeinschaften oder HOAs hinweg.</strong> Colorado und New Jersey haben Schutz vor solchen Verboten beschlossen, New Yorks Entwurf enthält keinen. Das bestehende Solarrecht des Staates ist auf Dachanlagen zugeschnitten und erfasst ein Modul am Balkongeländer möglicherweise nicht ([pv magazine](https://pv-magazine-usa.com/2026/06/01/new-york-legislature-passes-sunny-act-plug-in-solar-legislation/)).',
        ],
        columns: ['Feld', 'New York SUNNY Act'],
        rows: [
          { 'Feld': 'Status', 'New York SUNNY Act': 'Am 19.12.2026 per Veto der Gouverneurin gestoppt' },
          { 'Feld': 'Grund des Vetos', 'New York SUNNY Act': 'Ungeklärte Brandschutzbedenken' },
          { 'Feld': 'Leistungsgrenze', 'New York SUNNY Act': '1.200 W über eine normale Steckdose' },
          { 'Feld': 'Zertifizierung', 'New York SUNNY Act': 'Komplettes Stecksystem, akkreditiertes nationales Prüflabor' },
          { 'Feld': 'Meldung an Versorger', 'New York SUNNY Act': 'Innerhalb von 30 Tagen nach Installation; keine Vorabgenehmigung' },
          { 'Feld': 'HOA / Vermieter', 'New York SUNNY Act': 'Durch den Entwurf nicht eingeschränkt' },
        ],
        tableFormat: true,
      },
      timeline: {
        title: 'Wie geht es weiter, und was können Sie jetzt tun?',
        content: [
          '<strong>Gouverneurin Hochul hat den SUNNY Act am 19. Dezember 2026 per Veto gestoppt; laut Canary Media hat damit zum ersten Mal ein US-Gouverneur ein Balkonsolar-Gesetz abgelehnt.</strong> Sie erklärte, sie unterstütze Steckersolar, lehnte den Entwurf aber wegen ungeklärter Brandschutzbedenken ab; ihr Büro will im nächsten Jahr nach Wegen suchen, das Thema voranzubringen ([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-plug-in-solar-bill-last-minute-veto), [Canary-Media-Übersicht der Bundesstaaten](https://www.canarymedia.com/articles/solar/states-passing-balcony-solar-laws)). Beide Kammern könnten ein Veto mit Zweidrittelmehrheit überstimmen ([Verfassung von New York, Artikel IV, Abschnitt 7](https://www.nysenate.gov/legislation/laws/CNS/A4S7)); der Bericht von Canary Media erwähnt keine solche Abstimmung. Bis ein neues Gesetz kommt, gelten in New York für Steckersolar die bestehenden Netzanschlussregeln der Versorger.',
        ],
        items: [
          'Lesen Sie Mietvertrag, Genossenschafts- oder HOA-Regeln und fragen Sie vor dem Kauf schriftlich nach.',
          'Verlangen Sie vom Händler die Zertifizierung des kompletten Systems, nicht nur des Mikrowechselrichters.',
          'Versperren Sie weder Feuerleiter noch Fluchtfenster oder andere Fluchtwege mit Modulen oder Kabeln.',
          'Schließen Sie kein System an Ihre Hausinstallation an, bevor Ihr Versorger, etwa Con Edison, Ihnen gesagt hat, welche Netzanschlussregeln gelten.',
          'Folgen Sie dem Netzanschlussverfahren Ihres Versorgers; die 30-Tage-Meldung des abgelehnten Entwurfs gilt nicht.',
        ],
        callouts: [
          { type: 'note', text: 'Dies ist eine allgemeine Information, keine Rechts- oder Elektroberatung. Prüfen Sie vor der Installation den Stand des Entwurfs, die Hausregeln und die Vorgaben Ihres Versorgers.' },
        ],
      },
      body2: {
        title: 'Was könnte Balkonsolar in New York einsparen?',
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=EcoFlow%20STREAM%20Ultra',
            productName: 'EcoFlow STREAM Ultra',
            productCategory: 'balcony-solar-battery',
            priceRange: '1200-1350',
            label: 'EcoFlow STREAM Ultra Preis bei Amazon prüfen',
          },
        ],
        content: [
          '<strong>Der durchschnittliche Haushaltsstrompreis in New York lag im September 2026 bei 28,42 Cent/kWh, in den USA insgesamt bei 18,17 Cent/kWh und in Utah bei 13,41 Cent/kWh</strong> ([EIA, Tabelle 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)). Solar United Neighbors schätzt, dass ein 1.200-W-System für unter 3.000 US-Dollar einem Haushalt in New York etwa 400 bis 800 US-Dollar pro Jahr sparen könnte ([laut Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)). Preise in US-Dollar; die Preise in Deutschland können abweichen. Ihr Ergebnis hängt von Sonne, Schatten, Ausrichtung und Ihrem Verbrauch zu Hause ab.',
          'Der Entwurf verlangt eine Zertifizierung des kompletten Systems, nennt aber keine Norm. Intertek hat laut einer von [pv magazine](https://pv-magazine-usa.com/2026/09/21/plug-in-solar-roundup-mango-power-gets-ul-3700-bright-saver-kicks-off-crowdfunding/) berichteten Mitteilung das Set Mango Power S nach UL 3700 zertifiziert, dem UL-Prüfstandard für Steckersolar. PromptQuorum hat es nicht getestet, und eine Zertifizierung macht ein Set in New York nicht legal, denn der SUNNY Act wurde per Veto gestoppt und ein Steckersolar-Gesetz gibt es dort nicht.',
          '<strong>Möchten Sie Hardware vergleichen?</strong> Sehen Sie sich die <a href="/de/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">aktuellen US-Heimbatterie-Empfehlungen für Balkonkraftwerke</a> oder den <a href="/de/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">Vergleich von EcoFlow, Anker und Zendure</a> an – reine Produktlinks, keine Aussage darüber, dass ein bestimmtes Set in New York zertifiziert oder heute erhältlich ist.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Kurze Antworten zu Balkonsolar in New York',
        faqs: [
          {
            q: 'Ist Balkonsolar in New York derzeit legal?',
            a: 'Ein eigenes Gesetz dafür gibt es nicht. Gouverneurin Hochul hat den SUNNY Act am 19. Dezember 2026 wegen ungeklärter Brandschutzbedenken per Veto gestoppt. Es gelten die bestehenden Netzanschlussregeln; fragen Sie Ihren Versorger, etwa Con Edison, bevor Sie ein System einstecken.',
          },
          {
            q: 'Was ist der SUNNY Act in New York?',
            a: 'Der Entwurf A.9111C/S.8512C, der Solar Up Now New York Act. Er hätte zertifizierte Steckergeräte bis 1.200 W ohne Netzanschlussvertrag oder Net Metering erlaubt. Gouverneurin Hochul hat ihn am 19. Dezember 2026 per Veto gestoppt.',
          },
          {
            q: 'Was passiert nach dem Veto von Gouverneurin Hochul?',
            a: 'Der Entwurf wird kein Gesetz, außer beide Kammern überstimmen das Veto mit Zweidrittelmehrheit; der Bericht von Canary Media erwähnt keine solche Abstimmung. Ihr Büro will im nächsten Jahr (2027) nach Wegen suchen, Steckersolar voranzubringen.',
          },
          {
            q: 'Gilt das auch für Mieter und Wohnungen in New York City?',
            a: 'Als Gesetz des Bundesstaats würde es auch in New York City gelten. Ein Recht auf Installation gibt es Mietern oder Genossenschaftsmitgliedern aber nicht; Mietvertrag und Hausregeln gelten weiter.',
          },
          {
            q: 'Kann mein Vermieter oder Genossenschaftsvorstand Balkonsolar verbieten?',
            a: 'Der SUNNY Act würde das nicht verhindern. Anders als in Colorado und New Jersey enthält er keine Regel gegen Verbote durch Vermieter, Genossenschaften, Eigentümergemeinschaften oder HOAs.',
          },
          {
            q: 'Welche Zertifizierung würde New York verlangen?',
            a: 'Das Gerät müsste als komplettes Steckersolarsystem von einem akkreditierten nationalen Prüflabor gelistet oder zertifiziert und nach Brandschutz- und Bauvorschriften installiert sein. UL 3700 wird im Entwurf nicht genannt.',
          },
          {
            q: 'Wie viel könnte ein Balkonsolarsystem in New York einsparen?',
            a: 'Solar United Neighbors schätzt etwa 400 bis 800 US-Dollar pro Jahr für ein 1.200-W-System unter 3.000 US-Dollar. Das ist eine Schätzung, keine Garantie.',
          },
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'US Balcony Solar Regulation',
    heroImage: '/images/is-balcony-solar-legal-new-york-overview-hero-es.webp',
    title: '¿Es legal la energía solar de balcón en Nueva York?',
    dateModified: '2026-12-23',
    seoTitle: '¿Es legal la energía solar de balcón en Nueva York? | Prompt Bites | PromptQuorum',
    metaDescription: 'No: la gobernadora Hochul vetó la SUNNY Act en 2026 por dudas sobre incendios. La solar enchufable sigue sujeta a las reglas de interconexión vigentes.',
    publishDate: '2026-09-02',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-01-02',
    current_hardware_mentioned: ['EcoFlow STREAM Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'Inquilinos y propietarios en EE. UU. que quieren saber si la energía solar de balcón es legal en Nueva York',
    affiliateDisclosure: true,
    parentArticle: '/es/balcony-solar/balcony-solar-legal-us-states',
    siblingBites: [
      'is-balcony-solar-legal-utah',
      'is-balcony-solar-legal-maine',
      'is-balcony-solar-legal-virginia',
      'is-balcony-solar-legal-maryland',
      'is-balcony-solar-legal-colorado',
      'is-balcony-solar-legal-new-hampshire',
      'is-balcony-solar-legal-vermont',
      'is-balcony-solar-legal-connecticut',
      'is-balcony-solar-legal-new-jersey',
      'is-balcony-solar-legal-california',
    ],
    is_living_page: false,
    quickAnswerTop: {
      es: {
        question: '¿Es legal la energía solar de balcón en Nueva York?',
        answer: 'No hay una ley propia. La gobernadora Kathy Hochul vetó el 19 de diciembre de 2026 la SUNNY Act (A.9111C/S.8512C), que habría legalizado equipos solares enchufables de hasta 1.200 W, por dudas de seguridad contra incendios sin resolver; su oficina dijo que buscará formas de impulsar el tema el próximo año. Para un inquilino en Nueva York, esto significa que hoy no hay ley de solar enchufable: rigen las reglas de interconexión de la compañía eléctrica, así que consulta a tu compañía, por ejemplo Con Edison, antes de enchufar nada. El proyecto tampoco habría anulado las normas de arrendadores, cooperativas o HOA.',
        bullets: [
          'Aprobada por la legislatura (votaciones finales del Senado y la Asamblea el 28 de mayo de 2026); vetada por la gobernadora el 19 de diciembre de 2026',
          'Límite de 1.200 W, certificación como sistema enchufable completo e instalación según los códigos estatales de incendios y construcción',
          'NO impediría que arrendadores, juntas de cooperativas o condominios o HOA restrinjan los equipos',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'La SUNNY Act no será ley: la gobernadora Hochul la vetó el 19 de diciembre de 2026 por dudas de seguridad contra incendios sin resolver ([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-plug-in-solar-bill-last-minute-veto)).',
          'De haberse aprobado, los equipos enchufables certificados de hasta 1.200 W no habrían necesitado acuerdo de interconexión ni medición neta, solo un aviso a la compañía eléctrica en 30 días. Tras el veto, rigen las reglas de interconexión vigentes.',
          'El proyecto no protege frente a restricciones de arrendadores, juntas de cooperativas o HOA.',
          'Los hogares de Nueva York pagaban en promedio 28.42 ¢/kWh en septiembre de 2026, bastante más que el promedio de EE. UU. de 18.17 ¢/kWh.',
        ],
      },
      body1: {
        title: '¿Qué es la SUNNY Act y qué exigiría en Nueva York?',
        content: [
          '<strong>La SUNNY Act (Solar Up Now New York) es el proyecto A.9111C/S.8512C, que crearía una categoría propia para pequeños equipos solares enchufables.</strong> Se aplica a equipos que se conectan a un enchufe estándar y entregan como máximo 1.200 W. Cada uno debe estar listado o certificado por un laboratorio nacional de pruebas acreditado como sistema fotovoltaico enchufable completo, cumplir el código estatal de incendios y construcción y las instrucciones del fabricante, e incluir una protección que impida energizar el edificio o la red durante un corte ([página del proyecto](https://assembly.state.ny.us/leg/?bn=A09111&term=2025&Summary=Y&Actions=Y&Memo=Y)).',
          '<strong>Las compañías eléctricas no podrían exigir aprobación ni cobrar cargos por el equipo.</strong> El propietario tendría que avisar a su compañía en los 30 días posteriores a la instalación. La energía enviada a la red no se pagaría sin un acuerdo aparte. La ley entraría en vigor el día 90 después de aprobarse.',
          '<strong>El proyecto no se impone a arrendadores, juntas de cooperativas o condominios ni HOA.</strong> Colorado y Nueva Jersey aprobaron protecciones contra esas prohibiciones; el proyecto de Nueva York no tiene ninguna. La ley solar vigente del estado está pensada para tejados y quizá no cubra un panel en la barandilla de un balcón ([pv magazine](https://pv-magazine-usa.com/2026/06/01/new-york-legislature-passes-sunny-act-plug-in-solar-legislation/)).',
        ],
        columns: ['Campo', 'Nueva York SUNNY Act'],
        rows: [
          { 'Campo': 'Estado', 'Nueva York SUNNY Act': 'Vetada por la gobernadora el 19/12/2026' },
          { 'Campo': 'Motivo del veto', 'Nueva York SUNNY Act': 'Dudas de seguridad contra incendios sin resolver' },
          { 'Campo': 'Límite de potencia', 'Nueva York SUNNY Act': '1.200 W mediante un enchufe estándar' },
          { 'Campo': 'Certificación', 'Nueva York SUNNY Act': 'Sistema enchufable completo, laboratorio nacional acreditado' },
          { 'Campo': 'Aviso a la compañía', 'Nueva York SUNNY Act': 'En los 30 días tras la instalación; sin aprobación previa' },
          { 'Campo': 'HOA / arrendador', 'Nueva York SUNNY Act': 'El proyecto no las anula' },
        ],
        tableFormat: true,
      },
      timeline: {
        title: '¿Qué pasa ahora y qué puedes hacer?',
        content: [
          '<strong>La gobernadora Hochul vetó la SUNNY Act el 19 de diciembre de 2026; según Canary Media, es la primera vez que un gobernador de EE. UU. veta una ley de solar de balcón.</strong> Dijo que apoya la solar enchufable, pero rechazó el proyecto por dudas de seguridad contra incendios sin resolver, y su oficina dijo que buscará formas de impulsar el tema el próximo año ([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-plug-in-solar-bill-last-minute-veto), [seguimiento por estados de Canary Media](https://www.canarymedia.com/articles/solar/states-passing-balcony-solar-laws)). Ambas cámaras podrían anular un veto por dos tercios ([Constitución de Nueva York, artículo IV, sección 7](https://www.nysenate.gov/legislation/laws/CNS/A4S7)); el informe de Canary Media no menciona esa votación. Mientras no haya una nueva ley, la solar enchufable en Nueva York sigue sujeta a las reglas de interconexión vigentes de las compañías eléctricas.',
        ],
        items: [
          'Lea su contrato de alquiler o las normas de la cooperativa o HOA y pregunte por escrito antes de comprar.',
          'Pida al vendedor la certificación del sistema completo, no solo del microinversor.',
          'No bloquee con paneles o cables una escalera de incendios, una ventana de salida u otra vía de escape.',
          'No conectes ningún sistema a la instalación de tu vivienda antes de que tu compañía eléctrica, por ejemplo Con Edison, te diga qué reglas de interconexión se aplican.',
          'Sigue el proceso de interconexión de tu compañía eléctrica; el aviso de 30 días del proyecto vetado no se aplica.',
        ],
        callouts: [
          { type: 'note', text: 'Esta es información general, no asesoramiento legal ni eléctrico. Antes de instalar, compruebe el estado del proyecto, las normas de su edificio y las de su compañía eléctrica.' },
        ],
      },
      body2: {
        title: '¿Cuánto podría ahorrar la energía solar de balcón en Nueva York?',
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=EcoFlow%20STREAM%20Ultra',
            productName: 'EcoFlow STREAM Ultra',
            productCategory: 'balcony-solar-battery',
            priceRange: '1200-1350',
            label: 'Consulta el precio del EcoFlow STREAM Ultra en Amazon',
          },
        ],
        content: [
          '<strong>El precio medio de la electricidad residencial en Nueva York fue de 28.42 ¢/kWh en septiembre de 2026, frente a 18.17 ¢/kWh en EE. UU. y 13.41 ¢/kWh en Utah</strong> ([EIA, tabla 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)). Solar United Neighbors calcula que un sistema de 1.200 W de menos de 3.000 dólares podría ahorrar a un hogar de Nueva York entre 400 y 800 dólares al año ([según Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)). Los precios en tu país pueden variar según impuestos locales. Su resultado depende del sol, las sombras, la orientación y su consumo en casa.',
          'El proyecto exige certificar el sistema completo, pero no nombra una norma. Intertek certificó el kit Mango Power S según UL 3700, la norma de UL para solar enchufable, según un anuncio recogido por [pv magazine](https://pv-magazine-usa.com/2026/09/21/plug-in-solar-roundup-mango-power-gets-ul-3700-bright-saver-kicks-off-crowdfunding/). PromptQuorum no lo ha probado, y una certificación no hace legal un kit en Nueva York, donde la SUNNY Act fue vetada y no hay ley de solar enchufable en vigor.',
          '<strong>¿Quiere comparar equipos?</strong> Consulta las <a href="/es/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">recomendaciones actuales de baterías domésticas en EE. UU. para energía solar de balcón</a> o la <a href="/es/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">comparación del ecosistema EcoFlow vs. Anker vs. Zendure</a> — son simples enlaces a productos, no una afirmación de que un kit específico esté certificado o disponible en Nueva York hoy.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre energía solar de balcón en Nueva York',
        faqs: [
          {
            q: '¿Es legal ahora la energía solar de balcón en Nueva York?',
            a: 'No hay una ley propia. La gobernadora Hochul vetó la SUNNY Act el 19 de diciembre de 2026 por dudas de seguridad contra incendios sin resolver. Rigen las reglas de interconexión vigentes, así que consulta a tu compañía eléctrica, por ejemplo Con Edison, antes de enchufar un sistema.',
          },
          {
            q: '¿Qué es la SUNNY Act de Nueva York?',
            a: 'Era el proyecto A.9111C/S.8512C, la Solar Up Now New York Act. Habría permitido equipos enchufables certificados de hasta 1.200 W sin acuerdo de interconexión ni medición neta. La gobernadora Hochul lo vetó el 19 de diciembre de 2026.',
          },
          {
            q: '¿Qué pasa tras el veto de la gobernadora Hochul?',
            a: 'El proyecto no se convierte en ley, salvo que ambas cámaras anulen el veto por dos tercios; el informe de Canary Media no menciona esa votación. Su oficina dijo que buscará formas de impulsar la solar enchufable el próximo año (2027).',
          },
          {
            q: '¿Se aplica a inquilinos y apartamentos en la ciudad de Nueva York?',
            a: 'Al ser una ley estatal, abarcaría la ciudad de Nueva York. No da a inquilinos ni cooperativistas derecho a instalar, así que siguen valiendo el contrato y las normas del edificio.',
          },
          {
            q: '¿Pueden mi arrendador o la junta de la cooperativa prohibirla?',
            a: 'La SUNNY Act no lo impediría. A diferencia de Colorado y Nueva Jersey, no tiene ninguna regla contra restricciones de arrendadores, cooperativas, condominios u HOA.',
          },
          {
            q: '¿Qué certificación exigiría Nueva York?',
            a: 'El equipo tendría que estar listado o certificado como sistema fotovoltaico enchufable completo por un laboratorio nacional acreditado e instalado según los códigos de incendios y construcción. El proyecto no menciona UL 3700.',
          },
          {
            q: '¿Cuánto podría ahorrar un sistema solar de balcón en Nueva York?',
            a: 'Solar United Neighbors estima entre 400 y 800 dólares al año para un sistema de 1.200 W de menos de 3.000 dólares. Es una estimación, no una garantía.',
          },
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'US Balcony Solar Regulation',
    heroImage: '/images/is-balcony-solar-legal-new-york-overview-hero-fr.webp',
    title: 'Le solaire de balcon est-il légal à New York ?',
    dateModified: '2026-12-23',
    seoTitle: 'Le solaire de balcon est-il légal à New York ? | Prompt Bites | PromptQuorum',
    metaDescription: 'Non : la gouverneure Hochul a opposé son veto au SUNNY Act en 2026 pour des raisons de sécurité incendie. Les règles de raccordement actuelles s’appliquent.',
    publishDate: '2026-09-02',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-01-02',
    current_hardware_mentioned: ['EcoFlow STREAM Ultra'],
    educationalLevel: 'Intermediate',
    audience: "Locataires et propriétaires américains qui vérifient si le solaire de balcon est légal à New York",
    affiliateDisclosure: true,
    parentArticle: '/fr/balcony-solar/balcony-solar-legal-us-states',
    siblingBites: [
      'is-balcony-solar-legal-utah',
      'is-balcony-solar-legal-maine',
      'is-balcony-solar-legal-virginia',
      'is-balcony-solar-legal-maryland',
      'is-balcony-solar-legal-colorado',
      'is-balcony-solar-legal-new-hampshire',
      'is-balcony-solar-legal-vermont',
      'is-balcony-solar-legal-connecticut',
      'is-balcony-solar-legal-new-jersey',
      'is-balcony-solar-legal-california',
    ],
    is_living_page: false,
    quickAnswerTop: {
      fr: {
        question: 'Le solaire de balcon est-il légal à New York ?',
        answer: 'Non, aucune loi dédiée. La gouverneure Kathy Hochul a opposé son veto le 19 décembre 2026 au SUNNY Act (A.9111C/S.8512C), qui aurait autorisé le solaire enfichable jusqu’à 1 200 W, en invoquant des questions de sécurité incendie non résolues ; son cabinet indique qu’elle cherchera l’an prochain des moyens de faire avancer le sujet. Pour un locataire new-yorkais, aucune loi sur le solaire enfichable ne s’applique donc aujourd’hui : ce sont les règles de raccordement existantes du fournisseur. Renseignez-vous auprès de votre fournisseur, par exemple Con Edison, avant de brancher quoi que ce soit. Le texte n’aurait pas non plus annulé les règles des bailleurs, coopératives ou HOA.',
        bullets: [
          'Adopté par la législature (derniers votes du Sénat et de l’Assemblée le 28 mai 2026) ; veto de la gouverneure le 19 décembre 2026',
          'Plafond de 1 200 W, certification comme système enfichable complet et installation selon les codes incendie et construction de l’État',
          'N’empêcherait PAS les bailleurs, conseils de coopérative ou de copropriété ni les HOA de restreindre ces appareils',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Le SUNNY Act ne deviendra pas loi : la gouverneure Hochul y a opposé son veto le 19 décembre 2026 pour des questions de sécurité incendie non résolues ([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-plug-in-solar-bill-last-minute-veto)).',
          'Adopté, il aurait dispensé les appareils enfichables certifiés jusqu’à 1 200 W d’accord de raccordement et de net metering, avec un simple avis au fournisseur sous 30 jours. Après le veto, les règles de raccordement existantes s’appliquent.',
          'Le texte ne protège pas contre les restrictions des bailleurs, coopératives ou HOA.',
          'Les ménages de New York payaient en moyenne 28.42 cents/kWh en septembre 2026, bien plus que la moyenne américaine de 18.17 cents/kWh.',
        ],
      },
      body1: {
        title: 'Qu’est-ce que le SUNNY Act et qu’exigerait-il à New York ?',
        content: [
          '<strong>Le SUNNY Act (Solar Up Now New York) est le projet A.9111C/S.8512C, qui créerait une catégorie distincte pour les petits appareils solaires enfichables.</strong> Il vise les appareils branchés sur une prise standard et délivrant au maximum 1 200 W. Chacun doit être répertorié ou certifié par un laboratoire d’essais national accrédité comme système photovoltaïque enfichable complet, respecter le code incendie et de construction de l’État ainsi que la notice du fabricant, et comporter une protection qui empêche d’alimenter le bâtiment ou le réseau pendant une coupure ([page du texte](https://assembly.state.ny.us/leg/?bn=A09111&term=2025&Summary=Y&Actions=Y&Memo=Y)).',
          '<strong>Les fournisseurs ne pourraient ni exiger une autorisation ni facturer de frais pour l’appareil.</strong> Le propriétaire devrait prévenir son fournisseur dans les 30 jours suivant l’installation. L’électricité injectée ne serait pas payée sans accord distinct. La loi entrerait en vigueur le 90e jour après son adoption définitive.',
          '<strong>Le texte ne prime pas sur les bailleurs, les conseils de coopérative ou de copropriété ni les HOA.</strong> Le Colorado et le New Jersey ont prévu des protections contre ces interdictions ; le texte de New York n’en contient aucune. Le droit solaire actuel de l’État vise les toitures et pourrait ne pas couvrir un panneau sur un garde-corps ([pv magazine](https://pv-magazine-usa.com/2026/06/01/new-york-legislature-passes-sunny-act-plug-in-solar-legislation/)).',
        ],
        columns: ['Champ', 'New York SUNNY Act'],
        rows: [
          { 'Champ': 'Statut', 'New York SUNNY Act': 'Veto de la gouverneure le 19/12/2026' },
          { 'Champ': 'Motif du veto', 'New York SUNNY Act': 'Sécurité incendie non résolue' },
          { 'Champ': 'Plafond de puissance', 'New York SUNNY Act': '1 200 W sur une prise standard' },
          { 'Champ': 'Certification', 'New York SUNNY Act': 'Système enfichable complet, laboratoire national accrédité' },
          { 'Champ': 'Avis au fournisseur', 'New York SUNNY Act': 'Sous 30 jours après l’installation ; sans autorisation préalable' },
          { 'Champ': 'HOA / bailleur', 'New York SUNNY Act': 'Non écartés par le texte' },
        ],
        tableFormat: true,
      },
      timeline: {
        title: 'Que se passe-t-il ensuite, et que faire maintenant ?',
        content: [
          '<strong>La gouverneure Hochul a opposé son veto au SUNNY Act le 19 décembre 2026 ; selon Canary Media, c’est la première fois qu’un gouverneur américain rejette une loi sur le solaire de balcon.</strong> Elle dit soutenir le solaire enfichable mais a rejeté le texte pour des questions de sécurité incendie non résolues, et son cabinet indique qu’elle cherchera l’an prochain des moyens de faire avancer le sujet ([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-plug-in-solar-bill-last-minute-veto), [suivi des États par Canary Media](https://www.canarymedia.com/articles/solar/states-passing-balcony-solar-laws)). Les deux chambres pourraient passer outre au veto à la majorité des deux tiers ([Constitution de New York, article IV, section 7](https://www.nysenate.gov/legislation/laws/CNS/A4S7)) ; l’article de Canary Media ne mentionne pas un tel vote. Tant qu’aucune nouvelle loi n’est adoptée, le solaire enfichable à New York reste soumis aux règles de raccordement existantes des fournisseurs.',
        ],
        items: [
          'Lisez votre bail ou le règlement de la coopérative ou de la HOA et demandez un accord écrit avant d’acheter.',
          'Demandez au vendeur la certification du système complet, pas seulement du micro-onduleur.',
          'N’obstruez pas un escalier de secours, une fenêtre d’évacuation ou une issue avec des panneaux ou des câbles.',
          'Ne branchez aucun système sur votre installation avant que votre fournisseur, par exemple Con Edison, vous ait indiqué les règles de raccordement applicables.',
          'Suivez la procédure de raccordement de votre fournisseur ; l’avis sous 30 jours prévu par le texte rejeté ne s’applique pas.',
        ],
        callouts: [
          { type: 'note', text: 'Ces informations sont générales et ne constituent ni un conseil juridique ni un conseil électrique. Avant d’installer, vérifiez l’état du texte, le règlement de votre immeuble et les règles de votre fournisseur.' },
        ],
      },
      body2: {
        title: 'Combien le solaire de balcon pourrait-il faire économiser à New York ?',
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=EcoFlow%20STREAM%20Ultra',
            productName: 'EcoFlow STREAM Ultra',
            productCategory: 'balcony-solar-battery',
            priceRange: '1200-1350',
            label: "Vérifier le prix de l'EcoFlow STREAM Ultra sur Amazon",
          },
        ],
        content: [
          '<strong>Le prix moyen de l’électricité résidentielle à New York était de 28.42 cents/kWh en septembre 2026, contre 18.17 cents/kWh aux États-Unis et 13.41 cents/kWh dans l’Utah</strong> ([EIA, tableau 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)). Solar United Neighbors estime qu’un système de 1 200 W à moins de 3 000 $ pourrait faire économiser à un ménage new-yorkais environ 400 à 800 $ par an ([selon Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)). Prix en dollars US ; les prix en France peuvent varier. Le résultat dépend de l’ensoleillement, des ombres, de l’orientation et de votre consommation à domicile.',
          'Le texte exige la certification du système complet sans nommer de norme. Intertek a certifié le kit Mango Power S selon UL 3700, la norme d’UL pour le solaire enfichable, d’après une annonce rapportée par [pv magazine](https://pv-magazine-usa.com/2026/09/21/plug-in-solar-roundup-mango-power-gets-ul-3700-bright-saver-kicks-off-crowdfunding/). PromptQuorum ne l’a pas testé, et une certification ne rend pas un kit légal à New York, où le SUNNY Act a fait l’objet d’un veto et où aucune loi sur le solaire enfichable n’est en vigueur.',
          "<strong>Envie de comparer du matériel ?</strong> Consultez les <a href='/fr/balcony-solar/best-balcony-solar-home-battery-us-2026' class='text-primary hover:underline'>meilleures batteries domestiques américaines actuelles pour le solaire de balcon</a> ou la <a href='/fr/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar' class='text-primary hover:underline'>comparaison de l'écosystème EcoFlow, Anker et Zendure</a> — de simples liens produits, sans affirmer qu'un kit précis est certifié ou disponible à New York aujourd'hui.",
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur le solaire de balcon à New York',
        faqs: [
          {
            q: 'Le solaire de balcon est-il légal à New York aujourd’hui ?',
            a: 'Aucune loi dédiée ne l’autorise. La gouverneure Hochul a opposé son veto au SUNNY Act le 19 décembre 2026 pour des questions de sécurité incendie non résolues. Les règles de raccordement existantes s’appliquent : interrogez votre fournisseur, par exemple Con Edison, avant de brancher un système.',
          },
          {
            q: 'Qu’est-ce que le SUNNY Act à New York ?',
            a: 'C’était le projet A.9111C/S.8512C, le Solar Up Now New York Act. Il aurait autorisé les appareils enfichables certifiés jusqu’à 1 200 W sans accord de raccordement ni net metering. La gouverneure Hochul y a opposé son veto le 19 décembre 2026.',
          },
          {
            q: 'Que se passe-t-il après le veto de la gouverneure Hochul ?',
            a: 'Le texte ne devient pas loi, sauf si les deux chambres passent outre au veto à la majorité des deux tiers ; l’article de Canary Media ne mentionne pas un tel vote. Son cabinet indique qu’elle cherchera l’an prochain (2027) des moyens de faire avancer le solaire enfichable.',
          },
          {
            q: 'Les locataires et les appartements de New York City sont-ils concernés ?',
            a: 'Loi d’État, il s’appliquerait à New York City. Il ne donne pas aux locataires ni aux coopérateurs un droit d’installation : le bail et le règlement continuent de s’appliquer.',
          },
          {
            q: 'Mon bailleur ou le conseil de coopérative peut-il l’interdire ?',
            a: 'Le SUNNY Act ne l’empêcherait pas. Contrairement au Colorado et au New Jersey, il ne contient aucune règle contre les restrictions des bailleurs, coopératives, copropriétés ou HOA.',
          },
          {
            q: 'Quelle certification New York exigerait-il ?',
            a: 'L’appareil devrait être répertorié ou certifié comme système photovoltaïque enfichable complet par un laboratoire national accrédité et installé selon les codes incendie et construction. Le texte ne cite pas UL 3700.',
          },
          {
            q: 'Combien un système solaire de balcon pourrait-il faire économiser à New York ?',
            a: 'Solar United Neighbors estime environ 400 à 800 $ par an pour un système de 1 200 W à moins de 3 000 $. C’est une estimation, pas une garantie.',
          },
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'US Balcony Solar Regulation',
    heroImage: '/images/is-balcony-solar-legal-new-york-overview-hero-ja.webp',
    title: 'ニューヨーク州でバルコニーソーラーは合法ですか？',
    dateModified: '2026-12-23',
    seoTitle: 'ニューヨーク州でバルコニーソーラーは合法ですか？ | Prompt Bites | PromptQuorum',
    metaDescription: 'いいえ。ホークル知事は2026年、防火上の懸念からSUNNY法案に拒否権を行使しました。プラグイン式太陽光には現行の系統連系ルールが適用されます。',
    publishDate: '2026-09-02',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-01-02',
    current_hardware_mentioned: ['EcoFlow STREAM Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'ニューヨーク州でバルコニーソーラーが合法かどうかを確認している米国の賃貸居住者・持ち家所有者',
    affiliateDisclosure: true,
    parentArticle: '/ja/balcony-solar/balcony-solar-legal-us-states',
    siblingBites: [
      'is-balcony-solar-legal-utah',
      'is-balcony-solar-legal-maine',
      'is-balcony-solar-legal-virginia',
      'is-balcony-solar-legal-maryland',
      'is-balcony-solar-legal-colorado',
      'is-balcony-solar-legal-new-hampshire',
      'is-balcony-solar-legal-vermont',
      'is-balcony-solar-legal-connecticut',
      'is-balcony-solar-legal-new-jersey',
      'is-balcony-solar-legal-california',
    ],
    is_living_page: false,
    quickAnswerTop: {
      ja: {
        question: 'ニューヨーク州でバルコニーソーラーは合法ですか？',
        answer: '専用の法律はありません。1,200Wまでのプラグイン式太陽光を認める予定だったSUNNY法案（A.9111C/S.8512C）に対し、キャシー・ホークル知事は2026年12月19日、未解決の防火上の懸念を理由に拒否権を行使しました。知事室は、来年この問題を前進させる方法を探るとしています。ニューヨーク州の賃貸居住者にとっては、プラグイン式太陽光の専用法がなく、電力会社の現行の系統連系ルールが適用されるということです。差し込む前に、Con Edisonなど契約先の電力会社に確認してください。なお、法案は家主、co-op、HOAの規則を無効にするものでもありませんでした。',
        bullets: [
          '州議会は可決済み（上下両院の最終採決は2026年5月28日）。2026年12月19日に知事が拒否権を行使',
          '出力上限は1,200W。完成品のプラグインシステムとして認証を受け、州の防火・建築基準に従って設置します',
          '家主、co-opやコンドミニアムの理事会、HOAによる制限を禁じるものではありません',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'SUNNY法案は法律になりません。ホークル知事が2026年12月19日、未解決の防火上の懸念を理由に拒否権を行使しました（[Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-plug-in-solar-bill-last-minute-veto)）。',
          '成立していれば、1,200Wまでの認証済み機器は系統連系契約もネットメータリングも不要で、30日以内の電力会社への通知だけで済むはずでした。拒否権の行使後は、現行の系統連系ルールが適用されます。',
          '法案には家主、co-op理事会、HOAによる制限から守る規定はありません。',
          'ニューヨーク州の家庭向け電気料金は2026年9月の平均で28.42セント/kWhで、全米平均の18.17セント/kWhを大きく上回ります。',
        ],
      },
      body1: {
        title: 'SUNNY法案とは何で、ニューヨーク州で何を求めるのですか？',
        content: [
          '<strong>SUNNY法案（Solar Up Now New York）は、小型のプラグイン式太陽光機器に独立した区分を設けるA.9111C/S.8512C法案です。</strong>対象は通常のコンセントに接続し、出力が最大1,200Wの機器です。認定された全国的な試験機関から完成品のプラグイン式太陽光システムとして登録または認証を受け、州の防火・建築基準とメーカーの指示に従い、停電時に建物や系統へ通電しない安全機能を備える必要があります（[法案ページ](https://assembly.state.ny.us/leg/?bn=A09111&term=2025&Summary=Y&Actions=Y&Memo=Y)）。',
          '<strong>電力会社は機器の事前承認を求めたり、料金を課したりできなくなります。</strong>所有者は設置後30日以内に電力会社へ通知します。系統へ流れた電力は、別途契約がなければ支払いの対象になりません。法律は成立から90日目に施行されます。',
          '<strong>法案は家主、co-opやコンドミニアムの理事会、HOAの権限を上書きしません。</strong>コロラド州とニュージャージー州はこうした禁止を防ぐ規定を設けましたが、ニューヨーク州の法案にはありません。州の現行の太陽光権利法は屋根設置を想定しており、バルコニーの手すりのパネルには及ばない可能性があります（[pv magazine](https://pv-magazine-usa.com/2026/06/01/new-york-legislature-passes-sunny-act-plug-in-solar-legislation/)）。',
        ],
        columns: ['項目', 'ニューヨーク州 SUNNY Act'],
        rows: [
          { '項目': '状況', 'ニューヨーク州 SUNNY Act': '2026年12月19日に知事が拒否権を行使' },
          { '項目': '拒否の理由', 'ニューヨーク州 SUNNY Act': '未解決の防火上の懸念' },
          { '項目': '出力上限', 'ニューヨーク州 SUNNY Act': '通常のコンセント経由で1,200W' },
          { '項目': '認証', 'ニューヨーク州 SUNNY Act': '完成品のプラグインシステム（認定された全国的な試験機関）' },
          { '項目': '電力会社への通知', 'ニューヨーク州 SUNNY Act': '設置後30日以内（事前承認は不要）' },
          { '項目': 'HOA／家主', 'ニューヨーク州 SUNNY Act': '法案では制限されません' },
        ],
        tableFormat: true,
      },
      timeline: {
        title: '今後の流れと、今できること',
        content: [
          '<strong>ホークル知事は2026年12月19日、SUNNY法案に拒否権を行使しました。Canary Mediaによると、バルコニーソーラー法案に拒否権を行使した米国の知事は初めてです。</strong>知事はプラグイン式太陽光を支持するとしつつ、未解決の防火上の懸念を理由に法案を退けました。知事室は、来年この問題を前進させる方法を探るとしています（[Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-plug-in-solar-bill-last-minute-veto)、[Canary Mediaの州別一覧](https://www.canarymedia.com/articles/solar/states-passing-balcony-solar-laws)）。両院は3分の2の賛成で拒否権を覆すことができます（[ニューヨーク州憲法第4条第7節](https://www.nysenate.gov/legislation/laws/CNS/A4S7)）が、Canary Mediaの記事はそうした採決に触れていません。新しい法律ができるまで、ニューヨーク州のプラグイン式太陽光には電力会社の現行の系統連系ルールが適用されます。',
        ],
        items: [
          '賃貸契約やco-op、HOAの規則を読み、購入前に書面で確認してください。',
          '販売者にマイクロインバーターだけでなくシステム全体の認証を示してもらってください。',
          '避難はしごや避難用の窓などの経路を、パネルやケーブルでふさがないでください。',
          'Con Edisonなど契約先の電力会社から適用される系統連系ルールの説明を受けるまで、システムを住宅の配線につながないでください。',
          '電力会社の系統連系手続きに従ってください。拒否された法案の「30日以内の通知」は適用されません。',
        ],
        callouts: [
          { type: 'note', text: 'これは一般的な情報であり、法律や電気工事の助言ではありません。設置の前に、法案の状況、建物の規則、電力会社の条件を確認してください。' },
        ],
      },
      body2: {
        title: 'ニューヨーク州でバルコニーソーラーはいくら節約できますか？',
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=EcoFlow%20STREAM%20Ultra',
            productName: 'EcoFlow STREAM Ultra',
            productCategory: 'balcony-solar-battery',
            priceRange: '1200-1350',
            label: 'AmazonでEcoFlow STREAM Ultraの価格を確認',
          },
        ],
        content: [
          '<strong>ニューヨーク州の家庭向け平均電気料金は2026年9月に28.42セント/kWhで、全米は18.17セント/kWh、ユタ州は13.41セント/kWhでした</strong>（[EIA 表5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)）。Solar United Neighborsは、3,000ドル未満の1,200Wシステムで、ニューヨーク州の家庭は年間約400〜800ドルを節約できる可能性があると試算しています（[Canary Mediaの報道](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)）。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。結果は日照、影、向き、在宅時の使用量で変わります。',
          '法案はシステム全体の認証を求めていますが、規格名は挙げていません。[pv magazine](https://pv-magazine-usa.com/2026/09/21/plug-in-solar-roundup-mango-power-gets-ul-3700-bright-saver-kicks-off-crowdfunding/)が伝えた発表によると、IntertekはMango Power Sキットを、プラグイン式太陽光向けのUL規格UL 3700で認証しました。PromptQuorumはこの製品をテストしていません。SUNNY法案は拒否され、ニューヨーク州にはプラグイン式太陽光の専用法がないため、認証があっても合法になるわけではありません。',
          '実際の製品を比較したい場合は、<a href="/ja/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">バルコニーソーラー向け米国home batteryの最新おすすめ</a>や<a href="/ja/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">EcoFlow・Anker・Zendureのエコシステム比較</a>をご覧ください — これらは単なる製品リンクであり、特定のキットがニューヨーク州で認証済み・販売中であると主張するものではありません。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'ニューヨーク州のバルコニーソーラーに関するクイックアンサー',
        faqs: [
          {
            q: 'ニューヨーク州でバルコニーソーラーは今合法ですか？',
            a: '専用の法律はありません。ホークル知事は2026年12月19日、未解決の防火上の懸念を理由にSUNNY法案に拒否権を行使しました。現行の系統連系ルールが適用されるため、システムを差し込む前にCon Edisonなど契約先の電力会社に確認してください。',
          },
          {
            q: 'ニューヨーク州のSUNNY法案とは何ですか？',
            a: 'A.9111C/S.8512C、Solar Up Now New York法案でした。成立していれば、1,200Wまでの認証済みプラグイン機器を系統連系契約やネットメータリングなしで使えるはずでした。ホークル知事は2026年12月19日に拒否権を行使しました。',
          },
          {
            q: 'ホークル知事の拒否権行使の後はどうなりますか？',
            a: '両院が3分の2の賛成で拒否権を覆さない限り、法案は法律になりません。Canary Mediaの記事はそうした採決に触れていません。知事室は、来年（2027年）プラグイン式太陽光を前進させる方法を探るとしています。',
          },
          {
            q: '賃借人やニューヨーク市の集合住宅にも適用されますか？',
            a: '州法なのでニューヨーク市にも及ぶはずでした。ただし賃借人やco-opの所有者に設置権を与えるものではなく、賃貸契約や建物の規則は引き続き適用されます。',
          },
          {
            q: '家主やco-op理事会は禁止できますか？',
            a: 'SUNNY法案はそれを防ぐものではありませんでした。コロラド州やニュージャージー州と異なり、家主、co-op、コンドミニアム、HOAによる制限を禁じる規定はありませんでした。',
          },
          {
            q: 'ニューヨーク州ではどんな認証が必要になりますか？',
            a: '認定された全国的な試験機関から完成品のプラグイン式太陽光システムとして登録または認証を受け、防火・建築基準に従って設置する必要があります。法案はUL 3700を名指ししていません。',
          },
          {
            q: 'ニューヨーク州ではいくら節約できますか？',
            a: 'Solar United Neighborsは、3,000ドル未満の1,200Wシステムで年間約400〜800ドルと試算しています。あくまで試算であり、保証ではありません。',
          },
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'US Balcony Solar Regulation',
    heroImage: '/images/is-balcony-solar-legal-new-york-overview-hero-zh.webp',
    title: '纽约州的阳台太阳能合法吗？',
    dateModified: '2026-12-23',
    seoTitle: '纽约州的阳台太阳能合法吗？ | Prompt Bites | PromptQuorum',
    metaDescription: '否：霍楚尔州长于2026年以消防安全顾虑否决了SUNNY法案。纽约的插电式太阳能仍适用电力公司现行的并网规则。',
    publishDate: '2026-09-02',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-01-02',
    current_hardware_mentioned: ['EcoFlow STREAM Ultra'],
    educationalLevel: 'Intermediate',
    audience: '正在核实阳台太阳能在纽约州是否合法的美国租户和房主',
    affiliateDisclosure: true,
    parentArticle: '/zh/balcony-solar/balcony-solar-legal-us-states',
    siblingBites: [
      'is-balcony-solar-legal-utah',
      'is-balcony-solar-legal-maine',
      'is-balcony-solar-legal-virginia',
      'is-balcony-solar-legal-maryland',
      'is-balcony-solar-legal-colorado',
      'is-balcony-solar-legal-new-hampshire',
      'is-balcony-solar-legal-vermont',
      'is-balcony-solar-legal-connecticut',
      'is-balcony-solar-legal-new-jersey',
      'is-balcony-solar-legal-california',
    ],
    is_living_page: false,
    quickAnswerTop: {
      zh: {
        question: '纽约州的阳台太阳能合法吗？',
        answer: '没有专门的法律。SUNNY法案（A.9111C/S.8512C）原本将允许最高1200瓦的插电式太阳能，但州长凯西·霍楚尔于2026年12月19日以尚未解决的消防安全顾虑为由将其否决；州长办公室表示，她明年会寻找推进此事的办法。对纽约的租户来说，这意味着目前没有插电式太阳能专门法律，适用电力公司现行的并网规则；插电之前，请先向电力公司（例如Con Edison）确认。该法案原本也不会推翻房东、合作公寓或业主协会的规定。',
        bullets: [
          '州议会已通过（参众两院最后表决均在2026年5月28日）；2026年12月19日被州长否决',
          '功率上限1200瓦，须作为完整插电系统获得认证，并按州防火与建筑规范安装',
          '不会禁止房东、合作公寓或共管公寓董事会、业主协会限制这类设备',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'SUNNY法案不会成为法律：霍楚尔州长于2026年12月19日以尚未解决的消防安全顾虑为由将其否决（[Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-plug-in-solar-bill-last-minute-veto)）。',
          '若法案生效，最高1200瓦的认证插电设备本无需并网协议和净计量，只需在30天内通知电力公司。否决之后，适用现行并网规则。',
          '法案没有任何条款阻止房东、合作公寓董事会或业主协会施加限制。',
          '2026年9月纽约州居民电价平均为每千瓦时28.42美分，远高于全美平均的18.17美分。',
        ],
      },
      body1: {
        title: '什么是SUNNY法案，它对纽约州有何要求？',
        content: [
          '<strong>SUNNY法案（Solar Up Now New York）即A.9111C/S.8512C号法案，将为小型插电式太阳能设备单独设立类别。</strong>适用于接入标准插座、最大输出1200瓦的设备。每台设备须由经认可的国家级检测实验室作为完整插电式光伏系统列名或认证，遵守州防火与建筑规范及厂家说明，并具备在停电时阻止向建筑或电网送电的安全功能（[法案页面](https://assembly.state.ny.us/leg/?bn=A09111&term=2025&Summary=Y&Actions=Y&Memo=Y)）。',
          '<strong>电力公司不得要求事先批准，也不得就该设备收费。</strong>业主须在安装后30天内通知电力公司。送入电网的电量，若无单独协议则不予付费。法律在生效成立后第90天施行。',
          '<strong>法案不凌驾于房东、合作公寓或共管公寓董事会和业主协会之上。</strong>科罗拉多州和新泽西州已立法限制此类禁令，纽约的法案没有相应条款。纽约现行太阳能权利法主要针对屋顶系统，可能不涵盖阳台栏杆上的电池板（[pv magazine](https://pv-magazine-usa.com/2026/06/01/new-york-legislature-passes-sunny-act-plug-in-solar-legislation/)）。',
        ],
        columns: ['项目', '纽约州 SUNNY法案'],
        rows: [
          { '项目': '状态', '纽约州 SUNNY法案': '2026年12月19日被州长否决' },
          { '项目': '否决理由', '纽约州 SUNNY法案': '尚未解决的消防安全顾虑' },
          { '项目': '功率上限', '纽约州 SUNNY法案': '经标准插座，1200瓦' },
          { '项目': '认证', '纽约州 SUNNY法案': '完整插电系统，经认可的国家级检测实验室' },
          { '项目': '通知电力公司', '纽约州 SUNNY法案': '安装后30天内；无需事先批准' },
          { '项目': '业主协会／房东', '纽约州 SUNNY法案': '法案未予限制' },
        ],
        tableFormat: true,
      },
      timeline: {
        title: '接下来会怎样？现在可以做什么？',
        content: [
          '<strong>霍楚尔州长于2026年12月19日否决了SUNNY法案；据Canary Media报道，这是美国州长首次否决阳台太阳能立法。</strong>她表示支持插电式太阳能，但因尚未解决的消防安全顾虑否决了该法案；州长办公室表示，她明年会寻找推进此事的办法（[Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-plug-in-solar-bill-last-minute-veto)、[Canary Media各州追踪](https://www.canarymedia.com/articles/solar/states-passing-balcony-solar-laws)）。两院可以三分之二多数推翻否决（[纽约州宪法第4条第7节](https://www.nysenate.gov/legislation/laws/CNS/A4S7)），但Canary Media的报道未提及此类表决。在新法律通过之前，纽约的插电式太阳能仍适用电力公司现行的并网规则。',
        ],
        items: [
          '购买前查看租约、合作公寓或业主协会规定，并书面征得同意。',
          '要求卖家出示整套系统的认证，而不只是微型逆变器的认证。',
          '电池板和线缆不得堵住消防梯、逃生窗或其他逃生通道。',
          '在电力公司（例如Con Edison）告知适用哪些并网规则之前，不要把系统接入住宅线路。',
          '按电力公司的并网流程办理；被否决法案中的30天通知规定不适用。',
        ],
        callouts: [
          { type: 'note', text: '本文为一般信息，不构成法律或电气方面的建议。安装前请核实法案进展、楼宇规定和电力公司要求。' },
        ],
      },
      body2: {
        title: '阳台太阳能在纽约州能省多少钱？',
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=EcoFlow%20STREAM%20Ultra',
            productName: 'EcoFlow STREAM Ultra',
            productCategory: 'balcony-solar-battery',
            priceRange: '1200-1350',
            label: '在 Amazon 查看 EcoFlow STREAM Ultra 价格',
          },
        ],
        content: [
          '<strong>2026年9月纽约州居民平均电价为每千瓦时28.42美分，全美为18.17美分，犹他州为13.41美分</strong>（[EIA表5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)）。Solar United Neighbors估计，一套价格低于3000美元的1200瓦系统每年可为纽约家庭节省约400至800美元（[据Canary Media报道](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)）。实际效果取决于日照、遮挡、朝向和在家用电量。',
          '法案要求对整套系统认证，但没有指定标准。据[pv magazine](https://pv-magazine-usa.com/2026/09/21/plug-in-solar-roundup-mango-power-gets-ul-3700-bright-saver-kicks-off-crowdfunding/)报道的公告，Intertek已按UL针对插电式太阳能的UL 3700认证了Mango Power S套件。PromptQuorum尚未测试该产品；SUNNY法案已被否决，纽约州没有插电式太阳能专门法律，即使有认证也不会因此合法。',
          '想比较实际产品？请参阅<a href="/zh/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">当前美国阳台太阳能家用电池推荐</a>或<a href="/zh/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">EcoFlow、Anker与Zendure生态系统对比</a>——这些只是普通的产品链接,并不代表任何特定套件已在纽约州获得认证或已上市销售。',
        ],
      },
      faq: {
        id: 'faq',
        title: '关于纽约州阳台太阳能的快速问答',
        faqs: [
          {
            q: '纽约州的阳台太阳能现在合法吗？',
            a: '没有专门的法律。霍楚尔州长于2026年12月19日以尚未解决的消防安全顾虑为由否决了SUNNY法案。目前适用现行并网规则，插入系统前请先向电力公司（例如Con Edison）确认。',
          },
          {
            q: '纽约州的SUNNY法案是什么？',
            a: '即A.9111C/S.8512C号法案（Solar Up Now New York Act）。它原本将允许最高1200瓦的认证插电设备在没有并网协议和净计量的情况下使用。霍楚尔州长已于2026年12月19日将其否决。',
          },
          {
            q: '霍楚尔州长否决之后会怎样？',
            a: '除非两院以三分之二多数推翻否决，法案不会成为法律；Canary Media的报道未提及此类表决。州长办公室表示，她明年（2027年）会寻找推进插电式太阳能的办法。',
          },
          {
            q: '租户和纽约市公寓适用吗？',
            a: '这是州法，适用于纽约市。但它不赋予租户或合作公寓业主安装权，租约和楼宇规定仍然有效。',
          },
          {
            q: '房东或合作公寓董事会可以禁止吗？',
            a: 'SUNNY法案不会阻止他们。与科罗拉多州和新泽西州不同，它没有限制房东、合作公寓、共管公寓或业主协会的条款。',
          },
          {
            q: '纽约州会要求什么认证？',
            a: '设备须由经认可的国家级检测实验室作为完整插电式光伏系统列名或认证，并按防火与建筑规范安装。法案没有点名UL 3700。',
          },
          {
            q: '在纽约州能省多少钱？',
            a: 'Solar United Neighbors估计，低于3000美元的1200瓦系统每年约省400至800美元。这是估算，不是保证。',
          },
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'US Balcony Solar Regulation',
    heroImage: '/images/is-balcony-solar-legal-new-york-overview-hero-pt.webp',
    title: 'A energia solar de varanda é legal em Nova York?',
    dateModified: '2026-12-23',
    seoTitle: 'A energia solar de varanda é legal em Nova York? | Prompt Bites | PromptQuorum',
    metaDescription: 'Não: a governadora Hochul vetou o SUNNY Act em 2026 por dúvidas sobre incêndio. A energia solar plug-in em Nova York segue as regras de interconexão atuais.',
    publishDate: '2026-09-02',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-01-02',
    current_hardware_mentioned: ['EcoFlow STREAM Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'Locatários e proprietários nos EUA que querem saber se a energia solar de varanda é legal em Nova York',
    affiliateDisclosure: true,
    parentArticle: '/pt/balcony-solar/balcony-solar-legal-us-states',
    siblingBites: [
      'is-balcony-solar-legal-utah',
      'is-balcony-solar-legal-maine',
      'is-balcony-solar-legal-virginia',
      'is-balcony-solar-legal-maryland',
      'is-balcony-solar-legal-colorado',
      'is-balcony-solar-legal-new-hampshire',
      'is-balcony-solar-legal-vermont',
      'is-balcony-solar-legal-connecticut',
      'is-balcony-solar-legal-new-jersey',
      'is-balcony-solar-legal-california',
    ],
    is_living_page: false,
    quickAnswerTop: {
      pt: {
        question: 'A energia solar de varanda é legal em Nova York?',
        answer: 'Não há lei própria. A governadora Kathy Hochul vetou em 19 de dezembro de 2026 o SUNNY Act (A.9111C/S.8512C), que legalizaria a energia solar plug-in até 1.200 W, por preocupações de segurança contra incêndio não resolvidas; o gabinete dela disse que ela vai buscar formas de avançar o tema no ano que vem. Para um inquilino em Nova York, isso significa que hoje não há lei de solar plug-in: valem as regras de interconexão da concessionária, então consulte a sua concessionária, como a Con Edison, antes de ligar qualquer coisa na tomada. O projeto também não anularia regras de locadores, cooperativas ou HOAs.',
        bullets: [
          'Aprovado pelo legislativo (votações finais do Senado e da Assembleia em 28 de maio de 2026); vetado pela governadora em 19 de dezembro de 2026',
          'Limite de 1.200 W, certificação como sistema plug-in completo e instalação conforme os códigos estaduais de incêndio e construção',
          'NÃO impediria locadores, conselhos de cooperativas ou condomínios e HOAs de restringir os aparelhos',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'O SUNNY Act não vai virar lei: a governadora Hochul o vetou em 19 de dezembro de 2026 por preocupações de segurança contra incêndio não resolvidas ([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-plug-in-solar-bill-last-minute-veto)).',
          'Se tivesse virado lei, aparelhos plug-in certificados de até 1.200 W dispensariam acordo de interconexão e net metering, bastando avisar a concessionária em 30 dias. Após o veto, valem as regras de interconexão atuais.',
          'O projeto não protege contra restrições de locadores, cooperativas ou HOAs.',
          'As residências de Nova York pagavam em média 28.42 centavos de dólar por kWh em setembro de 2026, bem acima da média dos EUA, de 18.17.',
        ],
      },
      body1: {
        title: 'O que é o SUNNY Act e o que ele exigiria em Nova York?',
        content: [
          '<strong>O SUNNY Act (Solar Up Now New York) é o projeto A.9111C/S.8512C, que criaria uma categoria própria para pequenos aparelhos solares plug-in.</strong> Vale para aparelhos ligados a uma tomada padrão com saída máxima de 1.200 W. Cada um precisa ser listado ou certificado por um laboratório nacional de testes acreditado como sistema fotovoltaico plug-in completo, seguir o código estadual de incêndio e construção e as instruções do fabricante, e ter uma proteção que impeça energizar o prédio ou a rede durante uma queda de energia ([página do projeto](https://assembly.state.ny.us/leg/?bn=A09111&term=2025&Summary=Y&Actions=Y&Memo=Y)).',
          '<strong>As concessionárias não poderiam exigir aprovação nem cobrar taxas pelo aparelho.</strong> O dono precisaria avisar a concessionária em até 30 dias após a instalação. A energia enviada à rede não seria paga sem um acordo à parte. A lei entraria em vigor no 90º dia após ser promulgada.',
          '<strong>O projeto não se sobrepõe a locadores, conselhos de cooperativas ou condomínios nem a HOAs.</strong> Colorado e Nova Jersey aprovaram proteções contra essas proibições; o projeto de Nova York não tem nenhuma. A lei solar atual do estado trata de telhados e talvez não cubra um painel no guarda-corpo da varanda ([pv magazine](https://pv-magazine-usa.com/2026/06/01/new-york-legislature-passes-sunny-act-plug-in-solar-legislation/)).',
        ],
        columns: ['Campo', 'Nova York SUNNY Act'],
        rows: [
          { 'Campo': 'Situação', 'Nova York SUNNY Act': 'Vetado pela governadora em 19/12/2026' },
          { 'Campo': 'Motivo do veto', 'Nova York SUNNY Act': 'Segurança contra incêndio não resolvida' },
          { 'Campo': 'Limite de potência', 'Nova York SUNNY Act': '1.200 W em tomada padrão' },
          { 'Campo': 'Certificação', 'Nova York SUNNY Act': 'Sistema plug-in completo, laboratório nacional acreditado' },
          { 'Campo': 'Aviso à concessionária', 'Nova York SUNNY Act': 'Em até 30 dias após a instalação; sem aprovação prévia' },
          { 'Campo': 'HOA / locador', 'Nova York SUNNY Act': 'O projeto não as anula' },
        ],
        tableFormat: true,
      },
      timeline: {
        title: 'O que vem agora e o que você pode fazer?',
        content: [
          '<strong>A governadora Hochul vetou o SUNNY Act em 19 de dezembro de 2026; segundo a Canary Media, é a primeira vez que um governador dos EUA veta uma lei de solar de varanda.</strong> Ela disse apoiar a solar plug-in, mas rejeitou o projeto por preocupações de segurança contra incêndio não resolvidas, e o gabinete dela disse que ela vai buscar formas de avançar o tema no ano que vem ([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-plug-in-solar-bill-last-minute-veto), [acompanhamento por estado da Canary Media](https://www.canarymedia.com/articles/solar/states-passing-balcony-solar-laws)). As duas casas podem derrubar um veto por dois terços ([Constituição de Nova York, artigo IV, seção 7](https://www.nysenate.gov/legislation/laws/CNS/A4S7)); a reportagem da Canary Media não menciona essa votação. Até que uma nova lei seja aprovada, a solar plug-in em Nova York continua sujeita às regras de interconexão atuais das concessionárias.',
        ],
        items: [
          'Leia o contrato de aluguel ou as regras da cooperativa ou HOA e peça autorização por escrito antes de comprar.',
          'Peça ao vendedor a certificação do sistema completo, não só do microinversor.',
          'Não bloqueie escada de incêndio, janela de saída ou outra rota de fuga com painéis ou cabos.',
          'Não ligue nenhum sistema à fiação da casa antes de a concessionária, como a Con Edison, informar quais regras de interconexão valem.',
          'Siga o processo de interconexão da concessionária; o aviso de 30 dias do projeto vetado não se aplica.',
        ],
        callouts: [
          { type: 'note', text: 'Estas são informações gerais, não aconselhamento jurídico nem elétrico. Antes de instalar, verifique a situação do projeto, as regras do prédio e as da sua concessionária.' },
        ],
      },
      body2: {
        title: 'Quanto a energia solar de varanda pode economizar em Nova York?',
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=EcoFlow%20STREAM%20Ultra',
            productName: 'EcoFlow STREAM Ultra',
            productCategory: 'balcony-solar-battery',
            priceRange: '1200-1350',
            label: 'Confira o preço do EcoFlow STREAM Ultra na Amazon',
          },
        ],
        content: [
          '<strong>O preço médio da eletricidade residencial em Nova York foi de 28.42 centavos de dólar por kWh em setembro de 2026, contra 18.17 nos EUA e 13.41 em Utah</strong> ([EIA, tabela 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)). A Solar United Neighbors estima que um sistema de 1.200 W abaixo de US$ 3.000 pode economizar a uma família de Nova York cerca de US$ 400 a US$ 800 por ano ([segundo a Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)). Os preços no Brasil podem variar bastante devido a impostos de importação. O resultado depende de sol, sombra, orientação e do seu consumo em casa.',
          'O projeto exige certificar o sistema completo, mas não cita uma norma. A Intertek certificou o kit Mango Power S pela UL 3700, a norma da UL para solar plug-in, segundo anúncio relatado pela [pv magazine](https://pv-magazine-usa.com/2026/09/21/plug-in-solar-roundup-mango-power-gets-ul-3700-bright-saver-kicks-off-crowdfunding/). O PromptQuorum não o testou, e uma certificação não torna um kit legal em Nova York, onde o SUNNY Act foi vetado e não há lei de solar plug-in em vigor.',
          '<strong>Quer comparar equipamentos?</strong> Veja as <a href="/pt/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">recomendações atuais de baterias domésticas nos EUA para energia solar de varanda</a> ou a <a href="/pt/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">comparação do ecossistema EcoFlow vs. Anker vs. Zendure</a> — são apenas links de produtos, não uma afirmação de que um kit específico é certificado ou está disponível em Nova York hoje.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre energia solar de varanda em Nova York',
        faqs: [
          {
            q: 'A energia solar de varanda é legal em Nova York agora?',
            a: 'Não há lei própria que permita. A governadora Hochul vetou o SUNNY Act em 19 de dezembro de 2026 por preocupações de segurança contra incêndio não resolvidas. Valem as regras de interconexão atuais, então consulte a sua concessionária, como a Con Edison, antes de ligar um sistema.',
          },
          {
            q: 'O que é o SUNNY Act de Nova York?',
            a: 'Era o projeto A.9111C/S.8512C, o Solar Up Now New York Act. Permitiria aparelhos plug-in certificados de até 1.200 W sem acordo de interconexão nem net metering. A governadora Hochul o vetou em 19 de dezembro de 2026.',
          },
          {
            q: 'O que acontece depois do veto da governadora Hochul?',
            a: 'O projeto não vira lei, a menos que as duas casas derrubem o veto por dois terços; a reportagem da Canary Media não menciona essa votação. O gabinete dela disse que ela vai buscar formas de avançar a solar plug-in no ano que vem (2027).',
          },
          {
            q: 'Vale para inquilinos e apartamentos na cidade de Nova York?',
            a: 'Por ser lei estadual, alcançaria a cidade de Nova York. Não dá a inquilinos nem cooperados o direito de instalar; contrato e regras do prédio continuam valendo.',
          },
          {
            q: 'O locador ou o conselho da cooperativa pode proibir?',
            a: 'O SUNNY Act não impediria. Diferente de Colorado e Nova Jersey, não há regra contra restrições de locadores, cooperativas, condomínios ou HOAs.',
          },
          {
            q: 'Que certificação Nova York exigiria?',
            a: 'O aparelho precisaria ser listado ou certificado como sistema fotovoltaico plug-in completo por um laboratório nacional acreditado e instalado conforme os códigos de incêndio e construção. O projeto não cita a UL 3700.',
          },
          {
            q: 'Quanto um sistema solar de varanda pode economizar em Nova York?',
            a: 'A Solar United Neighbors estima cerca de US$ 400 a US$ 800 por ano para um sistema de 1.200 W abaixo de US$ 3.000. É uma estimativa, não uma garantia.',
          },
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'US Balcony Solar Regulation',
    heroImage: '/images/is-balcony-solar-legal-new-york-overview-hero-ar.webp',
    title: 'هل الطاقة الشمسية للشرفات قانونية في نيويورك؟',
    dateModified: '2026-12-23',
    seoTitle: 'هل الطاقة الشمسية للشرفات قانونية في نيويورك؟ | Prompt Bites | PromptQuorum',
    metaDescription: 'لا: نقضت الحاكمة هوكول قانون SUNNY في 2026 بسبب مخاوف السلامة من الحرائق، وتخضع الأنظمة الشمسية بالمقبس في نيويورك لقواعد الربط الحالية.',
    publishDate: '2026-09-02',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-01-02',
    current_hardware_mentioned: ['EcoFlow STREAM Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'المستأجرون والملاك في الولايات المتحدة الذين يتحققون مما إذا كانت الطاقة الشمسية للشرفات قانونية في نيويورك',
    affiliateDisclosure: true,
    parentArticle: '/ar/balcony-solar/balcony-solar-legal-us-states',
    siblingBites: [
      'is-balcony-solar-legal-utah',
      'is-balcony-solar-legal-maine',
      'is-balcony-solar-legal-virginia',
      'is-balcony-solar-legal-maryland',
      'is-balcony-solar-legal-colorado',
      'is-balcony-solar-legal-new-hampshire',
      'is-balcony-solar-legal-vermont',
      'is-balcony-solar-legal-connecticut',
      'is-balcony-solar-legal-new-jersey',
      'is-balcony-solar-legal-california',
    ],
    is_living_page: false,
    quickAnswerTop: {
      ar: {
        question: 'هل الطاقة الشمسية للشرفات قانونية في نيويورك؟',
        answer: 'لا يوجد قانون خاص بها. نقضت الحاكمة كاثي هوكول في 19 ديسمبر 2026 مشروع قانون SUNNY ‏(A.9111C/S.8512C)، الذي كان سيجيز الأنظمة الشمسية الموصولة بالمقبس حتى 1200 واط، بسبب مخاوف لم تُحسم تتعلق بالسلامة من الحرائق، وقال مكتبها إنها ستبحث العام المقبل عن سبل لدفع هذه المسألة. ويعني ذلك للمستأجر في نيويورك أنه لا يوجد اليوم قانون للأنظمة الشمسية بالمقبس، وأن قواعد الربط الحالية لدى شركة الكهرباء هي السارية، لذا راجع شركة الكهرباء، مثل Con Edison، قبل توصيل أي شيء. ولم يكن المشروع ليلغي قواعد المؤجّرين أو التعاونيات السكنية أو جمعيات الملاك (HOA).',
        bullets: [
          'أقرّته الهيئة التشريعية (التصويت الأخير في مجلس الشيوخ والجمعية في 28 مايو 2026)، ونقضته الحاكمة في 19 ديسمبر 2026',
          'حد أقصى 1200 واط، مع اعتماد الجهاز كنظام كامل موصول بالمقبس وتركيبه وفق قانون الحريق والبناء في الولاية',
          'لا يمنع المؤجّرين أو مجالس التعاونيات والشقق أو جمعيات HOA من تقييد هذه الأجهزة',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'لن يصبح قانون SUNNY نافذًا: نقضته الحاكمة هوكول في 19 ديسمبر 2026 بسبب مخاوف لم تُحسم تتعلق بالسلامة من الحرائق ([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-plug-in-solar-bill-last-minute-veto)).',
          'لو أصبح قانونًا، لما احتاجت الأجهزة المعتمدة حتى 1200 واط إلى اتفاقية ربط بالشبكة ولا إلى صافي القياس، بل إلى إخطار شركة الكهرباء خلال 30 يومًا. وبعد النقض تسري قواعد الربط الحالية.',
          'لا يتضمن المشروع حماية من قيود المؤجّرين أو مجالس التعاونيات أو جمعيات HOA.',
          'بلغ متوسط سعر الكهرباء للمنازل في نيويورك 28.42 سنتًا للكيلوواط ساعة في سبتمبر 2026، أعلى بكثير من المتوسط الأمريكي البالغ 18.17 سنتًا.',
        ],
      },
      body1: {
        title: 'ما هو قانون SUNNY وما الذي سيشترطه في نيويورك؟',
        content: [
          '<strong>قانون SUNNY ‏(Solar Up Now New York) هو المشروع A.9111C/S.8512C الذي يستحدث فئة مستقلة للأجهزة الشمسية الصغيرة الموصولة بالمقبس.</strong> يشمل الأجهزة التي تُوصل بمقبس كهربائي عادي ولا يتجاوز خرجها 1200 واط. يجب أن يكون كل جهاز مدرجًا أو معتمدًا من مختبر فحص وطني معترف به بوصفه نظامًا كهروضوئيًا كاملًا، وأن يلتزم بقانون الحريق والبناء وتعليمات الشركة المصنّعة، وأن يحتوي على حماية تمنع تغذية المبنى أو الشبكة أثناء انقطاع الكهرباء ([صفحة المشروع](https://assembly.state.ny.us/leg/?bn=A09111&term=2025&Summary=Y&Actions=Y&Memo=Y)).',
          '<strong>لن يحق لشركات الكهرباء اشتراط موافقة مسبقة أو فرض رسوم على الجهاز.</strong> على المالك إخطار الشركة خلال 30 يومًا من التركيب. ولا يُدفع مقابل الكهرباء المصدَّرة إلى الشبكة دون اتفاق منفصل. ويدخل القانون حيز التنفيذ في اليوم التسعين بعد صدوره.',
          '<strong>لا يتجاوز المشروع سلطة المؤجّرين ومجالس التعاونيات والشقق وجمعيات HOA.</strong> أقرّت كولورادو ونيوجيرسي حماية من هذا الحظر، أما مشروع نيويورك فلا يتضمن شيئًا منها. وقانون الحقوق الشمسية الحالي في الولاية مصمم للأسطح وقد لا يشمل لوحًا على درابزين الشرفة ([pv magazine](https://pv-magazine-usa.com/2026/06/01/new-york-legislature-passes-sunny-act-plug-in-solar-legislation/)).',
        ],
        columns: ['الحقل', 'قانون SUNNY في نيويورك'],
        rows: [
          { 'الحقل': 'الحالة', 'قانون SUNNY في نيويورك': 'نقضته الحاكمة في 19/12/2026' },
          { 'الحقل': 'سبب النقض', 'قانون SUNNY في نيويورك': 'مخاوف لم تُحسم بشأن السلامة من الحرائق' },
          { 'الحقل': 'حد القدرة', 'قانون SUNNY في نيويورك': '1200 واط عبر مقبس عادي' },
          { 'الحقل': 'الاعتماد', 'قانون SUNNY في نيويورك': 'نظام كامل، من مختبر فحص وطني معترف به' },
          { 'الحقل': 'إخطار شركة الكهرباء', 'قانون SUNNY في نيويورك': 'خلال 30 يومًا من التركيب دون موافقة مسبقة' },
          { 'الحقل': 'HOA / المؤجّر', 'قانون SUNNY في نيويورك': 'لا يلغي المشروع قيودهم' },
        ],
        tableFormat: true,
      },
      timeline: {
        title: 'ماذا يحدث لاحقًا، وماذا يمكنك فعله الآن؟',
        content: [
          '<strong>نقضت الحاكمة هوكول قانون SUNNY في 19 ديسمبر 2026، وبحسب Canary Media فهذه أول مرة ينقض فيها حاكم ولاية أمريكية تشريعًا للطاقة الشمسية على الشرفات.</strong> وقالت إنها تؤيد الأنظمة الشمسية بالمقبس، لكنها رفضت المشروع بسبب مخاوف لم تُحسم تتعلق بالسلامة من الحرائق، وقال مكتبها إنها ستبحث العام المقبل عن سبل لدفع هذه المسألة ([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-plug-in-solar-bill-last-minute-veto)، [متابعة Canary Media للولايات](https://www.canarymedia.com/articles/solar/states-passing-balcony-solar-laws)). ويمكن للمجلسين تجاوز النقض بأغلبية الثلثين ([دستور نيويورك، المادة 4، القسم 7](https://www.nysenate.gov/legislation/laws/CNS/A4S7))، ولا يذكر تقرير Canary Media تصويتًا كهذا. وإلى أن يصدر قانون جديد، تظل الأنظمة الشمسية بالمقبس في نيويورك خاضعة لقواعد الربط الحالية لدى شركات الكهرباء.',
        ],
        items: [
          'اقرأ عقد الإيجار أو قواعد التعاونية أو HOA واطلب الموافقة كتابيًا قبل الشراء.',
          'اطلب من البائع اعتماد النظام الكامل لا المحوّل الصغير وحده.',
          'لا تسدّ سلّم الحريق أو نافذة الخروج أو أي ممر هروب بالألواح أو الكابلات.',
          'لا توصل أي نظام بأسلاك منزلك قبل أن تخبرك شركة الكهرباء، مثل Con Edison، بقواعد الربط السارية.',
          'اتبع إجراءات الربط لدى شركة الكهرباء؛ فمهلة الإخطار البالغة 30 يومًا في المشروع المنقوض لا تنطبق.',
        ],
        callouts: [
          { type: 'note', text: 'هذه معلومات عامة وليست استشارة قانونية أو كهربائية. تحقق قبل التركيب من حالة المشروع وقواعد مبناك وشروط شركة الكهرباء.' },
        ],
      },
      body2: {
        title: 'كم قد توفّر الطاقة الشمسية للشرفات في نيويورك؟',
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=EcoFlow%20STREAM%20Ultra',
            productName: 'EcoFlow STREAM Ultra',
            productCategory: 'balcony-solar-battery',
            priceRange: '1200-1350',
            label: 'تحقق من سعر EcoFlow STREAM Ultra على أمازون',
          },
        ],
        content: [
          '<strong>بلغ متوسط سعر الكهرباء للمنازل في نيويورك 28.42 سنتًا للكيلوواط ساعة في سبتمبر 2026، مقابل 18.17 سنتًا في الولايات المتحدة و13.41 سنتًا في يوتا</strong> ([جدول EIA ‏5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)). تقدّر Solar United Neighbors أن نظامًا بقدرة 1200 واط بأقل من 3000 دولار قد يوفّر لأسرة في نيويورك نحو 400 إلى 800 دولار سنويًا ([وفق Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)). وتعتمد النتيجة على الشمس والظل والاتجاه واستهلاكك في المنزل.',
          'يشترط المشروع اعتماد النظام الكامل لكنه لا يسمّي معيارًا. ووفق إعلان نقلته [pv magazine](https://pv-magazine-usa.com/2026/09/21/plug-in-solar-roundup-mango-power-gets-ul-3700-bright-saver-kicks-off-crowdfunding/)، اعتمدت Intertek مجموعة Mango Power S بحسب UL 3700، وهو معيار UL للأنظمة الشمسية الموصولة بالمقبس. لم يختبرها PromptQuorum، ولا يجعل الاعتماد أي مجموعة قانونية في نيويورك، إذ نُقض قانون SUNNY ولا يوجد قانون نافذ للأنظمة الشمسية بالمقبس.',
          '<strong>هل تريد مقارنة الأجهزة؟</strong> اطّلع على <a href="/ar/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">أفضل بطاريات المنازل الأمريكية الحالية للطاقة الشمسية للشرفات</a> أو <a href="/ar/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">مقارنة منظومة EcoFlow وAnker وZendure</a> — وهي مجرد روابط منتجات عادية، وليست ادعاءً بأن أي مجموعة معينة معتمدة أو متاحة في نيويورك اليوم.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة عن الطاقة الشمسية للشرفات في نيويورك',
        faqs: [
          {
            q: 'هل الطاقة الشمسية للشرفات قانونية في نيويورك الآن؟',
            a: 'لا يوجد قانون خاص يجيزها. نقضت الحاكمة هوكول قانون SUNNY في 19 ديسمبر 2026 بسبب مخاوف لم تُحسم تتعلق بالسلامة من الحرائق. وتسري قواعد الربط الحالية، لذا راجع شركة الكهرباء، مثل Con Edison، قبل توصيل أي نظام.',
          },
          {
            q: 'ما هو قانون SUNNY في نيويورك؟',
            a: 'كان المشروع A.9111C/S.8512C المعروف باسم Solar Up Now New York Act، وكان سيسمح بأجهزة معتمدة حتى 1200 واط دون اتفاقية ربط ولا صافي قياس. ونقضته الحاكمة هوكول في 19 ديسمبر 2026.',
          },
          {
            q: 'ماذا يحدث بعد نقض الحاكمة هوكول؟',
            a: 'لا يصبح المشروع قانونًا ما لم يتجاوز المجلسان النقض بأغلبية الثلثين، ولا يذكر تقرير Canary Media تصويتًا كهذا. وقال مكتبها إنها ستبحث العام المقبل (2027) عن سبل لدفع الأنظمة الشمسية بالمقبس.',
          },
          {
            q: 'هل يشمل المستأجرين وشقق مدينة نيويورك؟',
            a: 'هو قانون على مستوى الولاية فيشمل مدينة نيويورك. لكنه لا يمنح المستأجرين أو أصحاب الشقق التعاونية حق التركيب، فتبقى شروط العقد وقواعد المبنى سارية.',
          },
          {
            q: 'هل يمكن للمؤجّر أو مجلس التعاونية حظرها؟',
            a: 'لا يمنعهم قانون SUNNY من ذلك. فخلافًا لكولورادو ونيوجيرسي، لا يتضمن قاعدة ضد قيود المؤجّرين أو التعاونيات أو جمعيات HOA.',
          },
          {
            q: 'ما الاعتماد الذي ستشترطه نيويورك؟',
            a: 'يجب أن يُدرج الجهاز أو يُعتمد كنظام كهروضوئي كامل من مختبر وطني معترف به وأن يُركّب وفق قانون الحريق والبناء. ولا يذكر المشروع UL 3700.',
          },
          {
            q: 'كم يمكن أن يوفّر النظام في نيويورك؟',
            a: 'تقدّر Solar United Neighbors نحو 400 إلى 800 دولار سنويًا لنظام بقدرة 1200 واط بأقل من 3000 دولار. وهذا تقدير وليس ضمانًا.',
          },
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'US Balcony Solar Regulation',
    heroImage: '/images/is-balcony-solar-legal-new-york-overview-hero-ko.webp',
    title: '뉴욕주에서 발코니 태양광은 합법입니까?',
    dateModified: '2026-12-23',
    seoTitle: '뉴욕주에서 발코니 태양광은 합법입니까? | Prompt Bites | PromptQuorum',
    metaDescription: '아닙니다. 호컬 주지사가 2026년 화재 안전 우려로 SUNNY 법안에 거부권을 행사했습니다. 플러그인 태양광에는 기존 계통 연계 규정이 적용됩니다.',
    publishDate: '2026-09-02',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-01-02',
    current_hardware_mentioned: ['EcoFlow STREAM Ultra'],
    educationalLevel: 'Intermediate',
    audience: '뉴욕주에서 발코니 태양광이 합법인지 확인하는 미국 세입자 및 주택 소유자',
    affiliateDisclosure: true,
    parentArticle: '/ko/balcony-solar/balcony-solar-legal-us-states',
    siblingBites: [
      'is-balcony-solar-legal-utah',
      'is-balcony-solar-legal-maine',
      'is-balcony-solar-legal-virginia',
      'is-balcony-solar-legal-maryland',
      'is-balcony-solar-legal-colorado',
      'is-balcony-solar-legal-new-hampshire',
      'is-balcony-solar-legal-vermont',
      'is-balcony-solar-legal-connecticut',
      'is-balcony-solar-legal-new-jersey',
      'is-balcony-solar-legal-california',
    ],
    is_living_page: false,
    quickAnswerTop: {
      ko: {
        question: '뉴욕주에서 발코니 태양광은 합법입니까?',
        answer: '전용 법률은 없습니다. 캐시 호컬 주지사는 1,200W 이하 플러그인 태양광을 허용할 예정이던 SUNNY 법안(A.9111C/S.8512C)에 2026년 12월 19일 해결되지 않은 화재 안전 우려를 이유로 거부권을 행사했습니다. 주지사실은 내년에 이 문제를 진전시킬 방법을 찾겠다고 밝혔습니다. 뉴욕의 세입자에게는 현재 플러그인 태양광 전용 법률이 없고 전력회사의 기존 계통 연계 규정이 적용된다는 뜻입니다. 플러그를 꽂기 전에 Con Edison 등 해당 전력회사에 먼저 확인하십시오. 이 법안은 임대인, 코옵, HOA의 규칙을 무효화하지도 않았을 것입니다.',
        bullets: [
          '주의회 통과(상·하원 최종 표결 2026년 5월 28일), 2026년 12월 19일 주지사 거부권 행사',
          '출력 상한 1,200W, 완성형 플러그인 시스템 인증을 받고 주 화재·건축 규정에 따라 설치',
          '임대인, 코옵·콘도 이사회, HOA의 제한을 금지하지 않습니다',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'SUNNY 법안은 법률이 되지 않습니다. 호컬 주지사가 2026년 12월 19일 해결되지 않은 화재 안전 우려를 이유로 거부권을 행사했습니다([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-plug-in-solar-bill-last-minute-veto)).',
          '법률이 되었다면 1,200W 이하 인증 기기는 계통 연계 계약이나 넷미터링 없이 30일 이내에 전력회사에 알리기만 하면 되었을 것입니다. 거부권 행사 이후에는 기존 계통 연계 규정이 적용됩니다.',
          '법안에는 임대인, 코옵 이사회, HOA의 제한을 막는 조항이 없습니다.',
          '뉴욕주 가정용 전기 요금은 2026년 9월 평균 kWh당 28.42센트로, 미국 평균 18.17센트보다 훨씬 높습니다.',
        ],
      },
      body1: {
        title: 'SUNNY 법안이란 무엇이며 뉴욕주에서 무엇을 요구합니까?',
        content: [
          '<strong>SUNNY 법안(Solar Up Now New York)은 소형 플러그인 태양광 기기를 별도 범주로 두는 A.9111C/S.8512C 법안입니다.</strong> 일반 콘센트에 연결하고 출력이 최대 1,200W인 기기가 대상입니다. 각 기기는 공인된 국가 시험 기관에서 완성형 플러그인 태양광 시스템으로 등재 또는 인증을 받아야 하고, 주 화재·건축 규정과 제조사 지침을 따라야 하며, 정전 시 건물이나 전력망에 전기를 보내지 않는 안전 기능을 갖춰야 합니다([법안 페이지](https://assembly.state.ny.us/leg/?bn=A09111&term=2025&Summary=Y&Actions=Y&Memo=Y)).',
          '<strong>전력회사는 기기에 대해 사전 승인을 요구하거나 요금을 부과할 수 없게 됩니다.</strong> 소유자는 설치 후 30일 이내에 전력회사에 알려야 합니다. 전력망으로 보낸 전기는 별도 계약이 없으면 대가를 받지 못합니다. 법률은 성립 후 90일째에 시행됩니다.',
          '<strong>이 법안은 임대인, 코옵·콘도 이사회, HOA보다 우선하지 않습니다.</strong> 콜로라도주와 뉴저지주는 이런 금지를 막는 규정을 마련했지만 뉴욕주 법안에는 없습니다. 주의 현행 태양광 권리법은 지붕 설치를 기준으로 하여 발코니 난간의 패널은 적용되지 않을 수 있습니다([pv magazine](https://pv-magazine-usa.com/2026/06/01/new-york-legislature-passes-sunny-act-plug-in-solar-legislation/)).',
        ],
        columns: ['항목', '뉴욕주 SUNNY Act'],
        rows: [
          { '항목': '현황', '뉴욕주 SUNNY Act': '2026년 12월 19일 주지사 거부권 행사' },
          { '항목': '거부 사유', '뉴욕주 SUNNY Act': '해결되지 않은 화재 안전 우려' },
          { '항목': '출력 상한', '뉴욕주 SUNNY Act': '일반 콘센트 기준 1,200W' },
          { '항목': '인증', '뉴욕주 SUNNY Act': '완성형 플러그인 시스템, 공인 국가 시험 기관' },
          { '항목': '전력회사 통지', '뉴욕주 SUNNY Act': '설치 후 30일 이내, 사전 승인 불필요' },
          { '항목': 'HOA / 임대인', '뉴욕주 SUNNY Act': '법안이 제한하지 않음' },
        ],
        tableFormat: true,
      },
      timeline: {
        title: '앞으로의 절차와 지금 할 수 있는 일',
        content: [
          '<strong>호컬 주지사는 2026년 12월 19일 SUNNY 법안에 거부권을 행사했습니다. Canary Media에 따르면 미국 주지사가 발코니 태양광 법안에 거부권을 행사한 것은 처음입니다.</strong> 주지사는 플러그인 태양광을 지지한다고 밝히면서도 해결되지 않은 화재 안전 우려를 이유로 법안을 거부했으며, 주지사실은 내년에 이 문제를 진전시킬 방법을 찾겠다고 밝혔습니다([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-plug-in-solar-bill-last-minute-veto), [Canary Media 주별 현황](https://www.canarymedia.com/articles/solar/states-passing-balcony-solar-laws)). 양원은 3분의 2 찬성으로 거부권을 무효화할 수 있지만([뉴욕주 헌법 제4조 제7절](https://www.nysenate.gov/legislation/laws/CNS/A4S7)), Canary Media 기사는 그런 표결을 언급하지 않습니다. 새 법률이 생길 때까지 뉴욕의 플러그인 태양광에는 전력회사의 기존 계통 연계 규정이 적용됩니다.',
        ],
        items: [
          '임대차 계약서나 코옵·HOA 규정을 읽고, 구매 전에 서면으로 확인하십시오.',
          '판매자에게 마이크로인버터뿐 아니라 시스템 전체의 인증을 요청하십시오.',
          '패널이나 케이블로 비상계단, 탈출 창 등 대피로를 막지 마십시오.',
          'Con Edison 등 해당 전력회사가 어떤 계통 연계 규정이 적용되는지 알려 주기 전에는 시스템을 집 배선에 연결하지 마십시오.',
          '전력회사의 계통 연계 절차를 따르십시오. 거부된 법안의 30일 이내 통지 규정은 적용되지 않습니다.',
        ],
        callouts: [
          { type: 'note', text: '이 내용은 일반 정보이며 법률 또는 전기 자문이 아닙니다. 설치 전에 법안 진행 상황, 건물 규정, 전력회사 조건을 확인하십시오.' },
        ],
      },
      body2: {
        title: '뉴욕주에서 발코니 태양광은 얼마나 절약할 수 있습니까?',
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=EcoFlow%20STREAM%20Ultra',
            productName: 'EcoFlow STREAM Ultra',
            productCategory: 'balcony-solar-battery',
            priceRange: '1200-1350',
            label: 'Amazon에서 EcoFlow STREAM Ultra 가격 확인하기',
          },
        ],
        content: [
          '<strong>2026년 9월 뉴욕주 가정용 평균 전기 요금은 kWh당 28.42센트였고, 미국 전체는 18.17센트, 유타주는 13.41센트였습니다</strong>([EIA 표 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)). Solar United Neighbors는 3,000달러 미만의 1,200W 시스템으로 뉴욕주 가정이 연간 약 400~800달러를 절약할 수 있다고 추정합니다([Canary Media 보도](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)). 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. 결과는 일조, 그늘, 방향, 가정 내 사용량에 따라 달라집니다.',
          '법안은 시스템 전체의 인증을 요구하지만 규격을 지정하지 않습니다. [pv magazine](https://pv-magazine-usa.com/2026/09/21/plug-in-solar-roundup-mango-power-gets-ul-3700-bright-saver-kicks-off-crowdfunding/)이 전한 발표에 따르면 Intertek이 Mango Power S 키트를 플러그인 태양광용 UL 규격인 UL 3700으로 인증했습니다. PromptQuorum은 이 제품을 시험하지 않았으며, SUNNY 법안이 거부되어 뉴욕주에는 플러그인 태양광 전용 법률이 없으므로 인증이 있다고 합법이 되는 것은 아닙니다.',
          '실제 제품을 비교하려면 <a href="/ko/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">발코니 태양광용 미국 홈 배터리 최신 추천 제품</a> 또는 <a href="/ko/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">EcoFlow, Anker, Zendure 생태계 비교</a>를 확인하십시오 — 이는 단순한 제품 링크일 뿐, 특정 키트가 뉴욕주에서 인증되었거나 현재 판매 중이라는 주장이 아닙니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '뉴욕주 발코니 태양광에 관한 빠른 답변',
        faqs: [
          {
            q: '뉴욕주에서 발코니 태양광은 지금 합법입니까?',
            a: '전용 법률은 없습니다. 호컬 주지사가 2026년 12월 19일 해결되지 않은 화재 안전 우려를 이유로 SUNNY 법안에 거부권을 행사했습니다. 기존 계통 연계 규정이 적용되므로 시스템을 꽂기 전에 Con Edison 등 해당 전력회사에 확인하십시오.',
          },
          {
            q: '뉴욕주의 SUNNY 법안이란 무엇입니까?',
            a: 'A.9111C/S.8512C, Solar Up Now New York 법안이었습니다. 1,200W 이하 인증 플러그인 기기를 계통 연계 계약이나 넷미터링 없이 사용할 수 있게 할 예정이었습니다. 호컬 주지사는 2026년 12월 19일 거부권을 행사했습니다.',
          },
          {
            q: '호컬 주지사의 거부권 행사 이후에는 어떻게 됩니까?',
            a: '양원이 3분의 2 찬성으로 거부권을 무효화하지 않는 한 법안은 법률이 되지 않습니다. Canary Media 기사는 그런 표결을 언급하지 않습니다. 주지사실은 내년(2027년)에 플러그인 태양광을 진전시킬 방법을 찾겠다고 밝혔습니다.',
          },
          {
            q: '세입자와 뉴욕시 아파트에도 적용됩니까?',
            a: '주법이므로 뉴욕시에도 적용됩니다. 다만 세입자나 코옵 소유자에게 설치 권리를 주지는 않으므로 계약과 건물 규정을 따라야 합니다.',
          },
          {
            q: '임대인이나 코옵 이사회가 금지할 수 있습니까?',
            a: 'SUNNY 법안은 이를 막지 않습니다. 콜로라도주, 뉴저지주와 달리 임대인, 코옵, 콘도, HOA의 제한을 금지하는 규정이 없습니다.',
          },
          {
            q: '뉴욕주는 어떤 인증을 요구합니까?',
            a: '공인 국가 시험 기관에서 완성형 플러그인 태양광 시스템으로 등재 또는 인증을 받고 화재·건축 규정에 따라 설치해야 합니다. 법안은 UL 3700을 지정하지 않습니다.',
          },
          {
            q: '뉴욕주에서 얼마나 절약할 수 있습니까?',
            a: 'Solar United Neighbors는 3,000달러 미만의 1,200W 시스템에 대해 연간 약 400~800달러로 추정합니다. 추정치이며 보장이 아닙니다.',
          },
        ],
      },
    },
  },
}
