// Slug: is-balcony-solar-legal-new-york
// EXCEPTION to PROMPT_BITES_WRITING_GUIDE.md: part of the balcony-solar
// state-regulation series. See is-balcony-solar-legal-utah.ts header for the
// full exception rationale.
// STATUS 2026-12-13: NOT YET LAW. Delivered to the governor 2026-12-08, decision
// due 2026-12-19 (Assembly bill page A9111C, Canary Media 2026-12-09). Re-verify
// after 2026-12-19: title answer, tables, FAQ, hero images and the hub page depend on it.
import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'US Balcony Solar Regulation',
    heroImage: '/images/is-balcony-solar-legal-new-york-overview-hero-en.webp',
    title: 'Is Balcony Solar Legal in New York?',
    dateModified: '2026-12-13',
    seoTitle: 'Is Balcony Solar Legal in New York? | Prompt Bites | PromptQuorum',
    metaDescription: 'Not yet: the SUNNY Act was sent to Governor Hochul on December 8, 2026. She has until December 19. It would allow plug-in devices up to 1,200W.',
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
        answer: 'Not yet. The SUNNY Act (A.9111C/S.8512C), which would legalize plug-in solar up to 1,200W, reached Governor Kathy Hochul on December 8, 2026. She has until December 19 to sign or veto it. As of December 13, no signature or veto is recorded. The bill would not override landlord, co-op or HOA rules.',
        bullets: [
          'Passed the legislature (final Senate and Assembly votes on May 28, 2026); delivered to the Governor on December 8, 2026',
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
          'New York\'s SUNNY Act is not law yet. It reached Governor Hochul on December 8, 2026, and her deadline to act is December 19.',
          'If it becomes law, certified plug-in devices up to 1,200W would need no utility interconnection agreement or net metering, only a notice to the utility within 30 days.',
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
          { 'Field': 'Status', 'New York SUNNY Act': 'Delivered to the Governor on December 8, 2026; not signed as of December 13' },
          { 'Field': 'Decision deadline', 'New York SUNNY Act': 'December 19, 2026' },
          { 'Field': 'Wattage cap', 'New York SUNNY Act': '1,200W through a standard electrical outlet' },
          { 'Field': 'Certification', 'New York SUNNY Act': 'Complete plug-in system, accredited national testing laboratory' },
          { 'Field': 'Utility notice', 'New York SUNNY Act': 'Within 30 days after installation; no prior approval' },
          { 'Field': 'HOA / landlord', 'New York SUNNY Act': 'Not preempted by the bill' },
        ],
        tableFormat: true,
      },
      timeline: {
        title: 'What Happens Next, and What Can You Do Before December 19?',
        content: [
          '<strong>If Governor Hochul neither signs nor vetoes the bill within 10 days (Sundays excepted), it becomes law, unless the legislature\'s adjournment prevents its return; then it needs her approval</strong> ([New York Constitution, Article IV, section 7](https://www.nysenate.gov/legislation/laws/CNS/A4S7)). Canary Media reports the deadline as December 19 and says the sponsor and the Governor\'s office are discussing possible amendments, so the final rules could differ from the text described here ([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)).',
        ],
        items: [
          'Read your lease, co-op house rules or HOA rules, and ask in writing before you buy.',
          'Ask the seller for the certification of the complete system, not only of the microinverter.',
          'Do not block a fire escape, window exit or other escape route with panels or cables.',
          'Do not plug a system into your home wiring until the law has taken effect.',
          'After installing, send your utility the required notice within 30 days.',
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
          'The bill asks for certification of the complete system but does not name a standard. Intertek has certified the Mango Power S kit to UL 3700, the UL standard outline for plug-in solar, according to an announcement reported by [pv magazine](https://pv-magazine-usa.com/2026/09/21/plug-in-solar-roundup-mango-power-gets-ul-3700-bright-saver-kicks-off-crowdfunding/). PromptQuorum has not tested it, and a certification does not make a kit legal in New York before the law takes effect.',
          '<strong>Want to compare hardware?</strong> See the <a href="/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">current US home-battery picks for balcony solar</a> or the <a href="/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">EcoFlow vs. Anker vs. Zendure ecosystem comparison</a> — plain product links, not a claim that any specific kit is certified or available in New York today.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About New York Balcony Solar',
        faqs: [
          {
            q: 'Is balcony solar legal in New York right now?',
            a: 'Not yet. The SUNNY Act reached Governor Hochul on December 8, 2026, and no signature or veto is recorded as of December 13. She has until December 19.',
          },
          {
            q: 'What is the SUNNY Act in New York?',
            a: 'It is bill A.9111C/S.8512C, the Solar Up Now New York Act. It would allow certified plug-in solar devices up to 1,200W without a utility interconnection agreement or net metering.',
          },
          {
            q: 'What happens if Governor Hochul does nothing?',
            a: 'Under the state constitution, a bill not returned within 10 days (Sundays excepted) becomes law, unless the legislature\'s adjournment prevents its return; then it needs her approval. A veto would stop it unless both houses override by a two-thirds vote.',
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
    dateModified: '2026-12-13',
    seoTitle: 'Ist Balkonsolar in New York legal? | Prompt Bites | PromptQuorum',
    metaDescription: 'Noch nicht: Der SUNNY Act liegt seit dem 8. Dezember 2026 bei Gouverneurin Hochul, Frist 19. Dezember. Er würde Steckersolar bis 1.200 W erlauben.',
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
        answer: 'Noch nicht. Der SUNNY Act (A.9111C/S.8512C), der steckerfertige Solargeräte bis 1.200 W erlauben würde, wurde Gouverneurin Kathy Hochul am 8. Dezember 2026 zugestellt. Sie hat bis zum 19. Dezember Zeit, ihn zu unterzeichnen oder ein Veto einzulegen. Bis zum 13. Dezember ist weder das eine noch das andere vermerkt. Regeln von Vermietern, Genossenschaften oder HOAs würde er nicht außer Kraft setzen.',
        bullets: [
          'Vom Parlament verabschiedet (letzte Abstimmungen in Senat und Versammlung am 28. Mai 2026); am 8. Dezember 2026 der Gouverneurin zugestellt',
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
          'Der SUNNY Act ist noch kein Gesetz. Er ging am 8. Dezember 2026 an Gouverneurin Hochul; ihre Frist endet am 19. Dezember.',
          'Wird er Gesetz, bräuchten zertifizierte Steckergeräte bis 1.200 W weder Netzanschlussvertrag noch Net Metering, nur eine Meldung an den Versorger innerhalb von 30 Tagen.',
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
          { 'Feld': 'Status', 'New York SUNNY Act': 'Am 8.12.2026 der Gouverneurin zugestellt; am 13.12. nicht unterzeichnet' },
          { 'Feld': 'Entscheidungsfrist', 'New York SUNNY Act': '19. Dezember 2026' },
          { 'Feld': 'Leistungsgrenze', 'New York SUNNY Act': '1.200 W über eine normale Steckdose' },
          { 'Feld': 'Zertifizierung', 'New York SUNNY Act': 'Komplettes Stecksystem, akkreditiertes nationales Prüflabor' },
          { 'Feld': 'Meldung an Versorger', 'New York SUNNY Act': 'Innerhalb von 30 Tagen nach Installation; keine Vorabgenehmigung' },
          { 'Feld': 'HOA / Vermieter', 'New York SUNNY Act': 'Durch den Entwurf nicht eingeschränkt' },
        ],
        tableFormat: true,
      },
      timeline: {
        title: 'Wie geht es weiter, und was können Sie vor dem 19. Dezember tun?',
        content: [
          '<strong>Unterzeichnet Gouverneurin Hochul nicht und legt sie auch kein Veto ein, wird der Entwurf nach 10 Tagen (ohne Sonntage) Gesetz, außer die Vertagung des Parlaments verhindert die Rückgabe; dann braucht er ihre Zustimmung</strong> ([Verfassung von New York, Artikel IV, Abschnitt 7](https://www.nysenate.gov/legislation/laws/CNS/A4S7)). Canary Media nennt den 19. Dezember als Frist und berichtet, dass der Initiator und das Büro der Gouverneurin über mögliche Änderungen sprechen. Die endgültigen Regeln könnten also vom hier beschriebenen Text abweichen ([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)).',
        ],
        items: [
          'Lesen Sie Mietvertrag, Genossenschafts- oder HOA-Regeln und fragen Sie vor dem Kauf schriftlich nach.',
          'Verlangen Sie vom Händler die Zertifizierung des kompletten Systems, nicht nur des Mikrowechselrichters.',
          'Versperren Sie weder Feuerleiter noch Fluchtfenster oder andere Fluchtwege mit Modulen oder Kabeln.',
          'Schließen Sie kein System an Ihre Hausinstallation an, bevor das Gesetz in Kraft ist.',
          'Melden Sie die Installation innerhalb von 30 Tagen Ihrem Versorger.',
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
          '<strong>Der durchschnittliche Haushaltsstrompreis in New York lag im September 2026 bei 28,42 Cent/kWh, in den USA insgesamt bei 18,17 Cent/kWh und in Utah bei 13,41 Cent/kWh</strong> ([EIA, Tabelle 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)). Solar United Neighbors schätzt, dass ein 1.200-W-System für unter 3.000 US-Dollar einem Haushalt in New York etwa 400 bis 800 US-Dollar pro Jahr sparen könnte ([laut Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)). Ihr Ergebnis hängt von Sonne, Schatten, Ausrichtung und Ihrem Verbrauch zu Hause ab.',
          'Der Entwurf verlangt eine Zertifizierung des kompletten Systems, nennt aber keine Norm. Intertek hat laut einer von [pv magazine](https://pv-magazine-usa.com/2026/09/21/plug-in-solar-roundup-mango-power-gets-ul-3700-bright-saver-kicks-off-crowdfunding/) berichteten Mitteilung das Set Mango Power S nach UL 3700 zertifiziert, dem UL-Prüfstandard für Steckersolar. PromptQuorum hat es nicht getestet, und eine Zertifizierung macht ein Set in New York nicht legal, bevor das Gesetz in Kraft ist.',
          '<strong>Möchten Sie Hardware vergleichen?</strong> Sehen Sie sich die <a href="/de/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">aktuellen US-Heimbatterie-Empfehlungen für Balkonkraftwerke</a> oder den <a href="/de/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">Vergleich von EcoFlow, Anker und Zendure</a> an – reine Produktlinks, keine Aussage darüber, dass ein bestimmtes Set in New York zertifiziert oder heute erhältlich ist.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Kurze Antworten zu Balkonsolar in New York',
        faqs: [
          {
            q: 'Ist Balkonsolar in New York derzeit legal?',
            a: 'Noch nicht. Der SUNNY Act wurde Gouverneurin Hochul am 8. Dezember 2026 zugestellt; bis zum 13. Dezember ist weder Unterschrift noch Veto vermerkt. Ihre Frist endet am 19. Dezember.',
          },
          {
            q: 'Was ist der SUNNY Act in New York?',
            a: 'Der Entwurf A.9111C/S.8512C, der Solar Up Now New York Act. Er würde zertifizierte Steckergeräte bis 1.200 W ohne Netzanschlussvertrag oder Net Metering erlauben.',
          },
          {
            q: 'Was passiert, wenn Gouverneurin Hochul nichts tut?',
            a: 'Nach der Staatsverfassung wird ein Entwurf, der nicht innerhalb von 10 Tagen (ohne Sonntage) zurückgegeben wird, Gesetz, außer die Vertagung des Parlaments verhindert die Rückgabe; dann braucht er ihre Zustimmung. Ein Veto würde ihn stoppen, sofern nicht beide Kammern es mit Zweidrittelmehrheit überstimmen.',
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
    dateModified: '2026-12-13',
    seoTitle: '¿Es legal la energía solar de balcón en Nueva York? | Prompt Bites | PromptQuorum',
    metaDescription: 'Todavía no: la SUNNY Act llegó a la gobernadora Hochul el 8 de diciembre de 2026 y tiene hasta el 19. Permitiría equipos enchufables de hasta 1.200 W.',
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
        answer: 'Todavía no. La SUNNY Act (A.9111C/S.8512C), que legalizaría equipos solares enchufables de hasta 1.200 W, llegó a la gobernadora Kathy Hochul el 8 de diciembre de 2026. Tiene hasta el 19 de diciembre para firmarla o vetarla. Al 13 de diciembre no consta firma ni veto. El proyecto no anula las normas de arrendadores, cooperativas o HOA.',
        bullets: [
          'Aprobada por la legislatura (votaciones finales del Senado y la Asamblea el 28 de mayo de 2026); enviada a la gobernadora el 8 de diciembre de 2026',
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
          'La SUNNY Act aún no es ley. Llegó a la gobernadora Hochul el 8 de diciembre de 2026 y su plazo vence el 19 de diciembre.',
          'Si se convierte en ley, los equipos enchufables certificados de hasta 1.200 W no necesitarían acuerdo de interconexión ni medición neta, solo un aviso a la compañía eléctrica en 30 días.',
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
          { 'Campo': 'Estado', 'Nueva York SUNNY Act': 'Enviada a la gobernadora el 8/12/2026; sin firma al 13/12' },
          { 'Campo': 'Plazo de decisión', 'Nueva York SUNNY Act': '19 de diciembre de 2026' },
          { 'Campo': 'Límite de potencia', 'Nueva York SUNNY Act': '1.200 W mediante un enchufe estándar' },
          { 'Campo': 'Certificación', 'Nueva York SUNNY Act': 'Sistema enchufable completo, laboratorio nacional acreditado' },
          { 'Campo': 'Aviso a la compañía', 'Nueva York SUNNY Act': 'En los 30 días tras la instalación; sin aprobación previa' },
          { 'Campo': 'HOA / arrendador', 'Nueva York SUNNY Act': 'El proyecto no las anula' },
        ],
        tableFormat: true,
      },
      timeline: {
        title: '¿Qué pasa ahora y qué puede hacer antes del 19 de diciembre?',
        content: [
          '<strong>Si la gobernadora Hochul no firma ni veta el proyecto en 10 días (sin contar domingos), se convierte en ley, salvo que la clausura de la legislatura impida devolverlo; en ese caso necesita su aprobación</strong> ([Constitución de Nueva York, artículo IV, sección 7](https://www.nysenate.gov/legislation/laws/CNS/A4S7)). Canary Media sitúa el plazo en el 19 de diciembre e informa de que el promotor y la oficina de la gobernadora hablan de posibles enmiendas, así que las reglas finales podrían diferir del texto descrito aquí ([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)).',
        ],
        items: [
          'Lea su contrato de alquiler o las normas de la cooperativa o HOA y pregunte por escrito antes de comprar.',
          'Pida al vendedor la certificación del sistema completo, no solo del microinversor.',
          'No bloquee con paneles o cables una escalera de incendios, una ventana de salida u otra vía de escape.',
          'No conecte ningún sistema a la instalación de su vivienda antes de que la ley esté en vigor.',
          'Tras instalar, avise a su compañía eléctrica en un plazo de 30 días.',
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
          '<strong>El precio medio de la electricidad residencial en Nueva York fue de 28.42 ¢/kWh en septiembre de 2026, frente a 18.17 ¢/kWh en EE. UU. y 13.41 ¢/kWh en Utah</strong> ([EIA, tabla 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)). Solar United Neighbors calcula que un sistema de 1.200 W de menos de 3.000 dólares podría ahorrar a un hogar de Nueva York entre 400 y 800 dólares al año ([según Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)). Su resultado depende del sol, las sombras, la orientación y su consumo en casa.',
          'El proyecto exige certificar el sistema completo, pero no nombra una norma. Intertek certificó el kit Mango Power S según UL 3700, la norma de UL para solar enchufable, según un anuncio recogido por [pv magazine](https://pv-magazine-usa.com/2026/09/21/plug-in-solar-roundup-mango-power-gets-ul-3700-bright-saver-kicks-off-crowdfunding/). PromptQuorum no lo ha probado, y una certificación no hace legal un kit en Nueva York antes de que la ley entre en vigor.',
          '<strong>¿Quiere comparar equipos?</strong> Consulta las <a href="/es/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">recomendaciones actuales de baterías domésticas en EE. UU. para energía solar de balcón</a> o la <a href="/es/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">comparación del ecosistema EcoFlow vs. Anker vs. Zendure</a> — son simples enlaces a productos, no una afirmación de que un kit específico esté certificado o disponible en Nueva York hoy.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre energía solar de balcón en Nueva York',
        faqs: [
          {
            q: '¿Es legal ahora la energía solar de balcón en Nueva York?',
            a: 'Todavía no. La SUNNY Act llegó a la gobernadora Hochul el 8 de diciembre de 2026 y al 13 de diciembre no consta firma ni veto. Su plazo vence el 19 de diciembre.',
          },
          {
            q: '¿Qué es la SUNNY Act de Nueva York?',
            a: 'Es el proyecto A.9111C/S.8512C, la Solar Up Now New York Act. Permitiría equipos enchufables certificados de hasta 1.200 W sin acuerdo de interconexión ni medición neta.',
          },
          {
            q: '¿Qué pasa si la gobernadora Hochul no hace nada?',
            a: 'Según la constitución estatal, un proyecto no devuelto en 10 días (sin domingos) se convierte en ley, salvo que la clausura de la legislatura impida devolverlo; entonces necesita su aprobación. Un veto lo detendría, a menos que ambas cámaras lo anulen por dos tercios.',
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
    dateModified: '2026-12-13',
    seoTitle: 'Le solaire de balcon est-il légal à New York ? | Prompt Bites | PromptQuorum',
    metaDescription: 'Pas encore : le SUNNY Act a été transmis à la gouverneure Hochul le 8 décembre 2026. Elle a jusqu\'au 19. Il autoriserait des kits jusqu\'à 1 200 W.',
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
        answer: 'Pas encore. Le SUNNY Act (A.9111C/S.8512C), qui autoriserait le solaire enfichable jusqu\'à 1 200 W, a été transmis à la gouverneure Kathy Hochul le 8 décembre 2026. Elle a jusqu\'au 19 décembre pour le signer ou y opposer son veto. Au 13 décembre, ni signature ni veto ne sont enregistrés. Le texte n\'annule pas les règles des bailleurs, coopératives ou HOA.',
        bullets: [
          'Adopté par la législature (derniers votes du Sénat et de l’Assemblée le 28 mai 2026) ; transmis à la gouverneure le 8 décembre 2026',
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
          'Le SUNNY Act n’est pas encore une loi. Il est arrivé chez la gouverneure Hochul le 8 décembre 2026 et son délai expire le 19 décembre.',
          'S’il devient loi, les appareils enfichables certifiés jusqu’à 1 200 W n’exigeraient ni accord de raccordement ni net metering, seulement un avis au fournisseur sous 30 jours.',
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
          { 'Champ': 'Statut', 'New York SUNNY Act': 'Transmis à la gouverneure le 8/12/2026 ; non signé au 13/12' },
          { 'Champ': 'Échéance de décision', 'New York SUNNY Act': '19 décembre 2026' },
          { 'Champ': 'Plafond de puissance', 'New York SUNNY Act': '1 200 W sur une prise standard' },
          { 'Champ': 'Certification', 'New York SUNNY Act': 'Système enfichable complet, laboratoire national accrédité' },
          { 'Champ': 'Avis au fournisseur', 'New York SUNNY Act': 'Sous 30 jours après l’installation ; sans autorisation préalable' },
          { 'Champ': 'HOA / bailleur', 'New York SUNNY Act': 'Non écartés par le texte' },
        ],
        tableFormat: true,
      },
      timeline: {
        title: 'Que se passe-t-il ensuite, et que faire avant le 19 décembre ?',
        content: [
          '<strong>Si la gouverneure Hochul ne signe ni n’oppose de veto dans les 10 jours (dimanches exclus), le texte devient loi, sauf si l’ajournement de la législature empêche son renvoi ; il lui faut alors son approbation</strong> ([Constitution de New York, article IV, section 7](https://www.nysenate.gov/legislation/laws/CNS/A4S7)). Canary Media situe l’échéance au 19 décembre et indique que l’auteure du texte et le cabinet de la gouverneure discutent d’éventuels amendements : les règles finales pourraient donc différer du texte décrit ici ([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)).',
        ],
        items: [
          'Lisez votre bail ou le règlement de la coopérative ou de la HOA et demandez un accord écrit avant d’acheter.',
          'Demandez au vendeur la certification du système complet, pas seulement du micro-onduleur.',
          'N’obstruez pas un escalier de secours, une fenêtre d’évacuation ou une issue avec des panneaux ou des câbles.',
          'Ne branchez aucun système sur votre installation avant l’entrée en vigueur de la loi.',
          'Après l’installation, prévenez votre fournisseur sous 30 jours.',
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
          '<strong>Le prix moyen de l’électricité résidentielle à New York était de 28.42 cents/kWh en septembre 2026, contre 18.17 cents/kWh aux États-Unis et 13.41 cents/kWh dans l’Utah</strong> ([EIA, tableau 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)). Solar United Neighbors estime qu’un système de 1 200 W à moins de 3 000 $ pourrait faire économiser à un ménage new-yorkais environ 400 à 800 $ par an ([selon Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)). Le résultat dépend de l’ensoleillement, des ombres, de l’orientation et de votre consommation à domicile.',
          'Le texte exige la certification du système complet sans nommer de norme. Intertek a certifié le kit Mango Power S selon UL 3700, la norme d’UL pour le solaire enfichable, d’après une annonce rapportée par [pv magazine](https://pv-magazine-usa.com/2026/09/21/plug-in-solar-roundup-mango-power-gets-ul-3700-bright-saver-kicks-off-crowdfunding/). PromptQuorum ne l’a pas testé, et une certification ne rend pas un kit légal à New York avant l’entrée en vigueur de la loi.',
          "<strong>Envie de comparer du matériel ?</strong> Consultez les <a href='/fr/balcony-solar/best-balcony-solar-home-battery-us-2026' class='text-primary hover:underline'>meilleures batteries domestiques américaines actuelles pour le solaire de balcon</a> ou la <a href='/fr/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar' class='text-primary hover:underline'>comparaison de l'écosystème EcoFlow, Anker et Zendure</a> — de simples liens produits, sans affirmer qu'un kit précis est certifié ou disponible à New York aujourd'hui.",
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur le solaire de balcon à New York',
        faqs: [
          {
            q: 'Le solaire de balcon est-il légal à New York aujourd’hui ?',
            a: 'Pas encore. Le SUNNY Act a été transmis à la gouverneure Hochul le 8 décembre 2026 ; au 13 décembre, ni signature ni veto ne sont enregistrés. Son délai expire le 19 décembre.',
          },
          {
            q: 'Qu’est-ce que le SUNNY Act à New York ?',
            a: 'C’est le projet A.9111C/S.8512C, le Solar Up Now New York Act. Il autoriserait les appareils enfichables certifiés jusqu’à 1 200 W sans accord de raccordement ni net metering.',
          },
          {
            q: 'Que se passe-t-il si la gouverneure Hochul ne fait rien ?',
            a: 'Selon la constitution de l’État, un texte non renvoyé sous 10 jours (dimanches exclus) devient loi, sauf si l’ajournement de la législature empêche son renvoi ; il lui faut alors son approbation. Un veto l’arrêterait, sauf vote contraire des deux chambres aux deux tiers.',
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
    dateModified: '2026-12-13',
    seoTitle: 'ニューヨーク州でバルコニーソーラーは合法ですか？ | Prompt Bites | PromptQuorum',
    metaDescription: 'まだ合法ではない。SUNNY法案は2026年12月8日にホークル知事へ送付され、期限は12月19日。成立すれば1,200Wまでのプラグイン式太陽光が認められる。',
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
        answer: 'まだ合法ではない。1,200Wまでのプラグイン式太陽光を認めるSUNNY法案（A.9111C/S.8512C）は、2026年12月8日にキャシー・ホークル知事へ送付された。知事は12月19日までに署名か拒否権行使を判断する。12月13日時点で署名も拒否権も記録されていない。法案は家主、co-op、HOAの規則を無効にするものではない。',
        bullets: [
          '州議会は可決済み（上下両院の最終採決は2026年5月28日）。2026年12月8日に知事へ送付',
          '出力上限は1,200W。完成品のプラグインシステムとして認証を受け、州の防火・建築基準に従って設置する',
          '家主、co-opやコンドミニアムの理事会、HOAによる制限を禁じるものではない',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'SUNNY法案はまだ法律ではない。2026年12月8日にホークル知事へ届き、判断期限は12月19日である。',
          '成立すれば、1,200Wまでの認証済み機器は系統連系契約もネットメータリングも不要で、30日以内の電力会社への通知だけでよくなる。',
          '法案には家主、co-op理事会、HOAによる制限から守る規定がない。',
          'ニューヨーク州の家庭向け電気料金は2026年9月の平均で28.42セント/kWhで、全米平均の18.17セント/kWhを大きく上回る。',
        ],
      },
      body1: {
        title: 'SUNNY法案とは何か、ニューヨーク州で何を求めるのか？',
        content: [
          '<strong>SUNNY法案（Solar Up Now New York）は、小型のプラグイン式太陽光機器に独立した区分を設けるA.9111C/S.8512C法案である。</strong>対象は通常のコンセントに接続し、出力が最大1,200Wの機器。認定された全国的な試験機関から完成品のプラグイン式太陽光システムとして登録または認証を受け、州の防火・建築基準とメーカーの指示に従い、停電時に建物や系統へ通電しない安全機能を備える必要がある（[法案ページ](https://assembly.state.ny.us/leg/?bn=A09111&term=2025&Summary=Y&Actions=Y&Memo=Y)）。',
          '<strong>電力会社は機器の事前承認を求めたり、料金を課したりできなくなる。</strong>所有者は設置後30日以内に電力会社へ通知する。系統へ流れた電力は、別途契約がなければ支払いの対象にならない。法律は成立から90日目に施行される。',
          '<strong>法案は家主、co-opやコンドミニアムの理事会、HOAの権限を上書きしない。</strong>コロラド州とニュージャージー州はこうした禁止を防ぐ規定を設けたが、ニューヨーク州の法案にはない。州の現行の太陽光権利法は屋根設置を想定しており、バルコニーの手すりのパネルには及ばない可能性がある（[pv magazine](https://pv-magazine-usa.com/2026/06/01/new-york-legislature-passes-sunny-act-plug-in-solar-legislation/)）。',
        ],
        columns: ['項目', 'ニューヨーク州 SUNNY Act'],
        rows: [
          { '項目': '状況', 'ニューヨーク州 SUNNY Act': '2026年12月8日に知事へ送付、12月13日時点で未署名' },
          { '項目': '判断期限', 'ニューヨーク州 SUNNY Act': '2026年12月19日' },
          { '項目': '出力上限', 'ニューヨーク州 SUNNY Act': '通常のコンセント経由で1,200W' },
          { '項目': '認証', 'ニューヨーク州 SUNNY Act': '完成品のプラグインシステム（認定された全国的な試験機関）' },
          { '項目': '電力会社への通知', 'ニューヨーク州 SUNNY Act': '設置後30日以内（事前承認は不要）' },
          { '項目': 'HOA／家主', 'ニューヨーク州 SUNNY Act': '法案では制限されない' },
        ],
        tableFormat: true,
      },
      timeline: {
        title: '今後の流れと、12月19日までにできること',
        content: [
          '<strong>ホークル知事が10日以内（日曜を除く）に署名も拒否もしなければ法案は法律になる。ただし議会の休会で返付できない場合は、知事の承認が必要である</strong>（[ニューヨーク州憲法第4条第7節](https://www.nysenate.gov/legislation/laws/CNS/A4S7)）。Canary Mediaは期限を12月19日とし、法案提出者と知事室が修正の可能性を協議していると伝えている。最終的な規則はここで説明した条文と異なる可能性がある（[Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)）。',
        ],
        items: [
          '賃貸契約やco-op、HOAの規則を読み、購入前に書面で確認する。',
          '販売者にマイクロインバーターだけでなくシステム全体の認証を示してもらう。',
          '避難はしごや避難用の窓などの経路を、パネルやケーブルでふさがない。',
          '法律が施行されるまで、システムを住宅の配線につながない。',
          '設置後30日以内に電力会社へ通知する。',
        ],
        callouts: [
          { type: 'note', text: 'これは一般的な情報であり、法律や電気工事の助言ではない。設置の前に、法案の状況、建物の規則、電力会社の条件を確認してほしい。' },
        ],
      },
      body2: {
        title: 'ニューヨーク州でバルコニーソーラーはいくら節約できるのか？',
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
          '<strong>ニューヨーク州の家庭向け平均電気料金は2026年9月に28.42セント/kWhで、全米は18.17セント/kWh、ユタ州は13.41セント/kWhだった</strong>（[EIA 表5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)）。Solar United Neighborsは、3,000ドル未満の1,200Wシステムで、ニューヨーク州の家庭は年間約400〜800ドルを節約できる可能性があると試算している（[Canary Mediaの報道](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)）。結果は日照、影、向き、在宅時の使用量で変わる。',
          '法案はシステム全体の認証を求めるが、規格名は挙げていない。[pv magazine](https://pv-magazine-usa.com/2026/09/21/plug-in-solar-roundup-mango-power-gets-ul-3700-bright-saver-kicks-off-crowdfunding/)が伝えた発表によると、IntertekはMango Power Sキットを、プラグイン式太陽光向けのUL規格UL 3700で認証した。PromptQuorumはこの製品をテストしていない。認証があっても、法律の施行前にニューヨーク州で合法になるわけではない。',
          '実際の製品を比較したい場合は、<a href="/ja/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">バルコニーソーラー向け米国home batteryの最新おすすめ</a>や<a href="/ja/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">EcoFlow・Anker・Zendureのエコシステム比較</a>をご覧いただきたい — これらは単なる製品リンクであり、特定のキットがニューヨーク州で認証済み・販売中であると主張するものではない。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'ニューヨーク州のバルコニーソーラーに関するクイックアンサー',
        faqs: [
          {
            q: 'ニューヨーク州でバルコニーソーラーは今合法ですか？',
            a: 'まだ合法ではない。SUNNY法案は2026年12月8日にホークル知事へ送付され、12月13日時点で署名も拒否権も記録されていない。期限は12月19日である。',
          },
          {
            q: 'ニューヨーク州のSUNNY法案とは何ですか？',
            a: 'A.9111C/S.8512C、Solar Up Now New York法案である。成立すれば1,200Wまでの認証済みプラグイン機器を、系統連系契約やネットメータリングなしで使えるようになる。',
          },
          {
            q: 'ホークル知事が何もしなければどうなりますか？',
            a: '州憲法では、10日以内（日曜を除く）に返付されない法案は法律になる。ただし議会の休会で返付できない場合は知事の承認が必要である。拒否権が行使されると、両院が3分の2で覆さない限り成立しない。',
          },
          {
            q: '賃借人やニューヨーク市の集合住宅にも適用されますか？',
            a: '州法なのでニューヨーク市にも及ぶ。ただし賃借人やco-opの所有者に設置権を与えるものではなく、賃貸契約や建物の規則は引き続き適用される。',
          },
          {
            q: '家主やco-op理事会は禁止できますか？',
            a: 'SUNNY法案はそれを防がない。コロラド州やニュージャージー州と異なり、家主、co-op、コンドミニアム、HOAによる制限を禁じる規定がない。',
          },
          {
            q: 'ニューヨーク州ではどんな認証が必要になりますか？',
            a: '認定された全国的な試験機関から完成品のプラグイン式太陽光システムとして登録または認証を受け、防火・建築基準に従って設置する必要がある。法案はUL 3700を名指ししていない。',
          },
          {
            q: 'ニューヨーク州ではいくら節約できますか？',
            a: 'Solar United Neighborsは、3,000ドル未満の1,200Wシステムで年間約400〜800ドルと試算している。あくまで試算であり、保証ではない。',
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
    dateModified: '2026-12-13',
    seoTitle: '纽约州的阳台太阳能合法吗？ | Prompt Bites | PromptQuorum',
    metaDescription: '尚未合法：SUNNY法案已于2026年12月8日送交霍楚尔州长，决定期限为12月19日。法案若生效，将允许最高1200瓦的插电式太阳能设备。',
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
        answer: '目前还不合法。SUNNY法案（A.9111C/S.8512C）将允许最高1200瓦的插电式太阳能，已于2026年12月8日送交州长凯西·霍楚尔。她须在12月19日前签署或否决。截至12月13日，没有签署或否决的记录。法案不会推翻房东、合作公寓或业主协会的规定。',
        bullets: [
          '州议会已通过（参众两院最后表决均在2026年5月28日）；2026年12月8日送交州长',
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
          'SUNNY法案还不是法律。它于2026年12月8日送到霍楚尔州长手中，决定期限为12月19日。',
          '若生效，最高1200瓦的认证插电设备无需并网协议和净计量，只需在30天内通知电力公司。',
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
          { '项目': '状态', '纽约州 SUNNY法案': '2026年12月8日送交州长；12月13日尚未签署' },
          { '项目': '决定期限', '纽约州 SUNNY法案': '2026年12月19日' },
          { '项目': '功率上限', '纽约州 SUNNY法案': '经标准插座，1200瓦' },
          { '项目': '认证', '纽约州 SUNNY法案': '完整插电系统，经认可的国家级检测实验室' },
          { '项目': '通知电力公司', '纽约州 SUNNY法案': '安装后30天内；无需事先批准' },
          { '项目': '业主协会／房东', '纽约州 SUNNY法案': '法案未予限制' },
        ],
        tableFormat: true,
      },
      timeline: {
        title: '接下来会怎样？12月19日前可以做什么？',
        content: [
          '<strong>若霍楚尔州长在10天内（周日不计）既不签署也不否决，法案即成为法律；除非议会休会使法案无法退回，此时仍需她批准</strong>（[纽约州宪法第4条第7节](https://www.nysenate.gov/legislation/laws/CNS/A4S7)）。Canary Media称期限为12月19日，并报道法案发起人与州长办公室正在商讨可能的修正，因此最终规则可能与本文描述的文本不同（[Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)）。',
        ],
        items: [
          '购买前查看租约、合作公寓或业主协会规定，并书面征得同意。',
          '要求卖家出示整套系统的认证，而不只是微型逆变器的认证。',
          '电池板和线缆不得堵住消防梯、逃生窗或其他逃生通道。',
          '法律施行前，不要把系统接入住宅线路。',
          '安装后30天内通知电力公司。',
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
          '法案要求对整套系统认证，但没有指定标准。据[pv magazine](https://pv-magazine-usa.com/2026/09/21/plug-in-solar-roundup-mango-power-gets-ul-3700-bright-saver-kicks-off-crowdfunding/)报道的公告，Intertek已按UL针对插电式太阳能的UL 3700认证了Mango Power S套件。PromptQuorum尚未测试该产品；即使有认证，在法律施行前它在纽约州也并不合法。',
          '想比较实际产品？请参阅<a href="/zh/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">当前美国阳台太阳能家用电池推荐</a>或<a href="/zh/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">EcoFlow、Anker与Zendure生态系统对比</a>——这些只是普通的产品链接,并不代表任何特定套件已在纽约州获得认证或已上市销售。',
        ],
      },
      faq: {
        id: 'faq',
        title: '关于纽约州阳台太阳能的快速问答',
        faqs: [
          {
            q: '纽约州的阳台太阳能现在合法吗？',
            a: '目前还不合法。SUNNY法案已于2026年12月8日送交霍楚尔州长，截至12月13日没有签署或否决记录，期限为12月19日。',
          },
          {
            q: '纽约州的SUNNY法案是什么？',
            a: '即A.9111C/S.8512C号法案（Solar Up Now New York Act）。它将允许最高1200瓦的认证插电设备在没有并网协议和净计量的情况下使用。',
          },
          {
            q: '如果霍楚尔州长什么都不做会怎样？',
            a: '按州宪法，10天内（周日不计）未退回的法案即成为法律；除非议会休会使其无法退回，此时仍需她批准。若被否决，须两院以三分之二多数推翻才能生效。',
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
    dateModified: '2026-12-13',
    seoTitle: 'A energia solar de varanda é legal em Nova York? | Prompt Bites | PromptQuorum',
    metaDescription: 'Ainda não: o SUNNY Act chegou à governadora Hochul em 8 de dezembro de 2026, com prazo até o dia 19. Liberaria aparelhos plug-in de até 1.200 W.',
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
        answer: 'Ainda não. O SUNNY Act (A.9111C/S.8512C), que legalizaria a energia solar plug-in até 1.200 W, chegou à governadora Kathy Hochul em 8 de dezembro de 2026. Ela tem até 19 de dezembro para sancionar ou vetar. Até 13 de dezembro, não há registro de sanção nem de veto. O projeto não anula regras de locadores, cooperativas ou HOAs.',
        bullets: [
          'Aprovado pelo legislativo (votações finais do Senado e da Assembleia em 28 de maio de 2026); enviado à governadora em 8 de dezembro de 2026',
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
          'O SUNNY Act ainda não é lei. Chegou à governadora Hochul em 8 de dezembro de 2026, e o prazo dela termina em 19 de dezembro.',
          'Se virar lei, aparelhos plug-in certificados de até 1.200 W dispensariam acordo de interconexão e net metering, bastando avisar a concessionária em 30 dias.',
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
          { 'Campo': 'Situação', 'Nova York SUNNY Act': 'Enviado à governadora em 8/12/2026; sem sanção até 13/12' },
          { 'Campo': 'Prazo de decisão', 'Nova York SUNNY Act': '19 de dezembro de 2026' },
          { 'Campo': 'Limite de potência', 'Nova York SUNNY Act': '1.200 W em tomada padrão' },
          { 'Campo': 'Certificação', 'Nova York SUNNY Act': 'Sistema plug-in completo, laboratório nacional acreditado' },
          { 'Campo': 'Aviso à concessionária', 'Nova York SUNNY Act': 'Em até 30 dias após a instalação; sem aprovação prévia' },
          { 'Campo': 'HOA / locador', 'Nova York SUNNY Act': 'O projeto não as anula' },
        ],
        tableFormat: true,
      },
      timeline: {
        title: 'O que vem agora e o que fazer antes de 19 de dezembro?',
        content: [
          '<strong>Se a governadora Hochul não sancionar nem vetar em 10 dias (sem contar domingos), o projeto vira lei, salvo se o encerramento do legislativo impedir a devolução; nesse caso ele depende da aprovação dela</strong> ([Constituição de Nova York, artigo IV, seção 7](https://www.nysenate.gov/legislation/laws/CNS/A4S7)). A Canary Media informa o prazo de 19 de dezembro e diz que o autor do projeto e o gabinete da governadora discutem possíveis emendas, então as regras finais podem diferir do texto descrito aqui ([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)).',
        ],
        items: [
          'Leia o contrato de aluguel ou as regras da cooperativa ou HOA e peça autorização por escrito antes de comprar.',
          'Peça ao vendedor a certificação do sistema completo, não só do microinversor.',
          'Não bloqueie escada de incêndio, janela de saída ou outra rota de fuga com painéis ou cabos.',
          'Não ligue nenhum sistema à fiação da casa antes de a lei estar em vigor.',
          'Depois de instalar, avise a concessionária em até 30 dias.',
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
          '<strong>O preço médio da eletricidade residencial em Nova York foi de 28.42 centavos de dólar por kWh em setembro de 2026, contra 18.17 nos EUA e 13.41 em Utah</strong> ([EIA, tabela 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)). A Solar United Neighbors estima que um sistema de 1.200 W abaixo de US$ 3.000 pode economizar a uma família de Nova York cerca de US$ 400 a US$ 800 por ano ([segundo a Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)). O resultado depende de sol, sombra, orientação e do seu consumo em casa.',
          'O projeto exige certificar o sistema completo, mas não cita uma norma. A Intertek certificou o kit Mango Power S pela UL 3700, a norma da UL para solar plug-in, segundo anúncio relatado pela [pv magazine](https://pv-magazine-usa.com/2026/09/21/plug-in-solar-roundup-mango-power-gets-ul-3700-bright-saver-kicks-off-crowdfunding/). O PromptQuorum não o testou, e uma certificação não torna um kit legal em Nova York antes de a lei entrar em vigor.',
          '<strong>Quer comparar equipamentos?</strong> Veja as <a href="/pt/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">recomendações atuais de baterias domésticas nos EUA para energia solar de varanda</a> ou a <a href="/pt/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">comparação do ecossistema EcoFlow vs. Anker vs. Zendure</a> — são apenas links de produtos, não uma afirmação de que um kit específico é certificado ou está disponível em Nova York hoje.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre energia solar de varanda em Nova York',
        faqs: [
          {
            q: 'A energia solar de varanda é legal em Nova York agora?',
            a: 'Ainda não. O SUNNY Act chegou à governadora Hochul em 8 de dezembro de 2026 e, até 13 de dezembro, não há sanção nem veto registrados. O prazo termina em 19 de dezembro.',
          },
          {
            q: 'O que é o SUNNY Act de Nova York?',
            a: 'É o projeto A.9111C/S.8512C, o Solar Up Now New York Act. Permitiria aparelhos plug-in certificados de até 1.200 W sem acordo de interconexão nem net metering.',
          },
          {
            q: 'O que acontece se a governadora Hochul não fizer nada?',
            a: 'Pela constituição estadual, um projeto não devolvido em 10 dias (sem domingos) vira lei, salvo se o encerramento do legislativo impedir a devolução; aí depende da aprovação dela. Um veto o barraria, a menos que as duas casas o derrubem por dois terços.',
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
    dateModified: '2026-12-13',
    seoTitle: 'هل الطاقة الشمسية للشرفات قانونية في نيويورك؟ | Prompt Bites | PromptQuorum',
    metaDescription: 'ليس بعد: أُرسل قانون SUNNY إلى الحاكمة هوكول في 8 ديسمبر 2026 ومهلتها حتى 19 ديسمبر. سيسمح بأجهزة شمسية بمقبس حتى 1200 واط.',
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
        answer: 'ليس بعد. أُرسل مشروع قانون SUNNY ‏(A.9111C/S.8512C)، الذي سيجيز الأنظمة الشمسية الموصولة بالمقبس حتى 1200 واط، إلى الحاكمة كاثي هوكول في 8 ديسمبر 2026. أمامها حتى 19 ديسمبر للتوقيع أو النقض. حتى 13 ديسمبر لم يُسجَّل توقيع ولا نقض. ولا يلغي المشروع قواعد المؤجّرين أو التعاونيات السكنية أو جمعيات الملاك (HOA).',
        bullets: [
          'أقرّته الهيئة التشريعية (التصويت الأخير في مجلس الشيوخ والجمعية في 28 مايو 2026)، وأُرسل إلى الحاكمة في 8 ديسمبر 2026',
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
          'قانون SUNNY ليس نافذًا بعد. وصل إلى الحاكمة هوكول في 8 ديسمبر 2026 وتنتهي مهلتها في 19 ديسمبر.',
          'إذا أصبح قانونًا، فلن تحتاج الأجهزة المعتمدة حتى 1200 واط إلى اتفاقية ربط بالشبكة ولا إلى صافي القياس، بل إلى إخطار شركة الكهرباء خلال 30 يومًا.',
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
          { 'الحقل': 'الحالة', 'قانون SUNNY في نيويورك': 'أُرسل إلى الحاكمة في 8/12/2026 ولم يُوقَّع حتى 13/12' },
          { 'الحقل': 'مهلة القرار', 'قانون SUNNY في نيويورك': '19 ديسمبر 2026' },
          { 'الحقل': 'حد القدرة', 'قانون SUNNY في نيويورك': '1200 واط عبر مقبس عادي' },
          { 'الحقل': 'الاعتماد', 'قانون SUNNY في نيويورك': 'نظام كامل، من مختبر فحص وطني معترف به' },
          { 'الحقل': 'إخطار شركة الكهرباء', 'قانون SUNNY في نيويورك': 'خلال 30 يومًا من التركيب دون موافقة مسبقة' },
          { 'الحقل': 'HOA / المؤجّر', 'قانون SUNNY في نيويورك': 'لا يلغي المشروع قيودهم' },
        ],
        tableFormat: true,
      },
      timeline: {
        title: 'ماذا يحدث لاحقًا، وماذا يمكنك فعله قبل 19 ديسمبر؟',
        content: [
          '<strong>إذا لم توقّع الحاكمة هوكول المشروع ولم تنقضه خلال 10 أيام (باستثناء أيام الأحد) فإنه يصبح قانونًا، إلا إذا حال انفضاض الهيئة التشريعية دون إعادته، وعندها يحتاج إلى موافقتها</strong> ([دستور نيويورك، المادة 4، القسم 7](https://www.nysenate.gov/legislation/laws/CNS/A4S7)). تذكر Canary Media أن المهلة هي 19 ديسمبر وأن مقدّمة المشروع ومكتب الحاكمة يناقشان تعديلات محتملة، لذا قد تختلف القواعد النهائية عن النص الموصوف هنا ([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)).',
        ],
        items: [
          'اقرأ عقد الإيجار أو قواعد التعاونية أو HOA واطلب الموافقة كتابيًا قبل الشراء.',
          'اطلب من البائع اعتماد النظام الكامل لا المحوّل الصغير وحده.',
          'لا تسدّ سلّم الحريق أو نافذة الخروج أو أي ممر هروب بالألواح أو الكابلات.',
          'لا توصل أي نظام بأسلاك منزلك قبل دخول القانون حيز التنفيذ.',
          'بعد التركيب أخطر شركة الكهرباء خلال 30 يومًا.',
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
          'يشترط المشروع اعتماد النظام الكامل لكنه لا يسمّي معيارًا. ووفق إعلان نقلته [pv magazine](https://pv-magazine-usa.com/2026/09/21/plug-in-solar-roundup-mango-power-gets-ul-3700-bright-saver-kicks-off-crowdfunding/)، اعتمدت Intertek مجموعة Mango Power S بحسب UL 3700، وهو معيار UL للأنظمة الشمسية الموصولة بالمقبس. لم يختبرها PromptQuorum، ولا يجعل الاعتماد أي مجموعة قانونية في نيويورك قبل نفاذ القانون.',
          '<strong>هل تريد مقارنة الأجهزة؟</strong> اطّلع على <a href="/ar/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">أفضل بطاريات المنازل الأمريكية الحالية للطاقة الشمسية للشرفات</a> أو <a href="/ar/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">مقارنة منظومة EcoFlow وAnker وZendure</a> — وهي مجرد روابط منتجات عادية، وليست ادعاءً بأن أي مجموعة معينة معتمدة أو متاحة في نيويورك اليوم.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة عن الطاقة الشمسية للشرفات في نيويورك',
        faqs: [
          {
            q: 'هل الطاقة الشمسية للشرفات قانونية في نيويورك الآن؟',
            a: 'ليس بعد. أُرسل قانون SUNNY إلى الحاكمة هوكول في 8 ديسمبر 2026، وحتى 13 ديسمبر لم يُسجَّل توقيع ولا نقض. وتنتهي المهلة في 19 ديسمبر.',
          },
          {
            q: 'ما هو قانون SUNNY في نيويورك؟',
            a: 'هو المشروع A.9111C/S.8512C المعروف باسم Solar Up Now New York Act. سيسمح بأجهزة معتمدة حتى 1200 واط دون اتفاقية ربط ولا صافي قياس.',
          },
          {
            q: 'ماذا يحدث إذا لم تفعل الحاكمة هوكول شيئًا؟',
            a: 'وفق دستور الولاية، يصبح المشروع الذي لا يُعاد خلال 10 أيام (باستثناء الأحد) قانونًا، إلا إذا حال انفضاض الهيئة التشريعية دون إعادته، وعندها يحتاج إلى موافقتها. والنقض يوقفه ما لم يتجاوزه المجلسان بأغلبية الثلثين.',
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
    dateModified: '2026-12-13',
    seoTitle: '뉴욕주에서 발코니 태양광은 합법입니까? | Prompt Bites | PromptQuorum',
    metaDescription: '아직 합법이 아닙니다. SUNNY 법안은 2026년 12월 8일 호컬 주지사에게 전달되었고 기한은 12월 19일입니다. 1,200W 이하 플러그인 태양광을 허용합니다.',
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
        answer: '아직 아닙니다. 1,200W 이하 플러그인 태양광을 허용하는 SUNNY 법안(A.9111C/S.8512C)은 2026년 12월 8일 캐시 호컬 주지사에게 전달되었습니다. 주지사는 12월 19일까지 서명하거나 거부해야 합니다. 12월 13일 현재 서명이나 거부 기록은 없습니다. 이 법안은 임대인, 코옵, HOA의 규칙을 무효화하지 않습니다.',
        bullets: [
          '주의회 통과(상·하원 최종 표결 2026년 5월 28일), 2026년 12월 8일 주지사에게 전달',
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
          'SUNNY 법안은 아직 법률이 아닙니다. 2026년 12월 8일 호컬 주지사에게 전달되었고 결정 기한은 12월 19일입니다.',
          '법률이 되면 1,200W 이하 인증 기기는 계통 연계 계약이나 넷미터링 없이, 30일 이내에 전력회사에 알리기만 하면 됩니다.',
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
          { '항목': '현황', '뉴욕주 SUNNY Act': '2026년 12월 8일 주지사에게 전달, 12월 13일 현재 미서명' },
          { '항목': '결정 기한', '뉴욕주 SUNNY Act': '2026년 12월 19일' },
          { '항목': '출력 상한', '뉴욕주 SUNNY Act': '일반 콘센트 기준 1,200W' },
          { '항목': '인증', '뉴욕주 SUNNY Act': '완성형 플러그인 시스템, 공인 국가 시험 기관' },
          { '항목': '전력회사 통지', '뉴욕주 SUNNY Act': '설치 후 30일 이내, 사전 승인 불필요' },
          { '항목': 'HOA / 임대인', '뉴욕주 SUNNY Act': '법안이 제한하지 않음' },
        ],
        tableFormat: true,
      },
      timeline: {
        title: '앞으로의 절차와 12월 19일 전에 할 일',
        content: [
          '<strong>호컬 주지사가 10일 이내(일요일 제외)에 서명도 거부도 하지 않으면 법안은 법률이 됩니다. 다만 의회 휴회로 법안을 돌려보낼 수 없는 경우에는 주지사의 승인이 필요합니다</strong>([뉴욕주 헌법 제4조 제7절](https://www.nysenate.gov/legislation/laws/CNS/A4S7)). Canary Media는 기한을 12월 19일로 보도했고, 발의자와 주지사실이 수정 가능성을 협의 중이라고 전했습니다. 따라서 최종 규칙은 여기서 설명한 조문과 다를 수 있습니다([Canary Media](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)).',
        ],
        items: [
          '임대차 계약서나 코옵·HOA 규정을 읽고, 구매 전에 서면으로 확인하십시오.',
          '판매자에게 마이크로인버터뿐 아니라 시스템 전체의 인증을 요청하십시오.',
          '패널이나 케이블로 비상계단, 탈출 창 등 대피로를 막지 마십시오.',
          '법률이 시행되기 전에는 시스템을 집 배선에 연결하지 마십시오.',
          '설치 후 30일 이내에 전력회사에 알리십시오.',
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
          '<strong>2026년 9월 뉴욕주 가정용 평균 전기 요금은 kWh당 28.42센트였고, 미국 전체는 18.17센트, 유타주는 13.41센트였습니다</strong>([EIA 표 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)). Solar United Neighbors는 3,000달러 미만의 1,200W 시스템으로 뉴욕주 가정이 연간 약 400~800달러를 절약할 수 있다고 추정합니다([Canary Media 보도](https://www.canarymedia.com/articles/balcony-solar/new-york-governor-balcony-solar-bill)). 결과는 일조, 그늘, 방향, 가정 내 사용량에 따라 달라집니다.',
          '법안은 시스템 전체의 인증을 요구하지만 규격을 지정하지 않습니다. [pv magazine](https://pv-magazine-usa.com/2026/09/21/plug-in-solar-roundup-mango-power-gets-ul-3700-bright-saver-kicks-off-crowdfunding/)이 전한 발표에 따르면 Intertek이 Mango Power S 키트를 플러그인 태양광용 UL 규격인 UL 3700으로 인증했습니다. PromptQuorum은 이 제품을 시험하지 않았으며, 인증이 있어도 법률 시행 전에는 뉴욕주에서 합법이 아닙니다.',
          '실제 제품을 비교하려면 <a href="/ko/balcony-solar/best-balcony-solar-home-battery-us-2026" class="text-primary hover:underline">발코니 태양광용 미국 홈 배터리 최신 추천 제품</a> 또는 <a href="/ko/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar" class="text-primary hover:underline">EcoFlow, Anker, Zendure 생태계 비교</a>를 확인하십시오 — 이는 단순한 제품 링크일 뿐, 특정 키트가 뉴욕주에서 인증되었거나 현재 판매 중이라는 주장이 아닙니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '뉴욕주 발코니 태양광에 관한 빠른 답변',
        faqs: [
          {
            q: '뉴욕주에서 발코니 태양광은 지금 합법입니까?',
            a: '아직 아닙니다. SUNNY 법안은 2026년 12월 8일 호컬 주지사에게 전달되었고, 12월 13일 현재 서명이나 거부 기록이 없습니다. 기한은 12월 19일입니다.',
          },
          {
            q: '뉴욕주의 SUNNY 법안이란 무엇입니까?',
            a: 'A.9111C/S.8512C, Solar Up Now New York 법안입니다. 1,200W 이하 인증 플러그인 기기를 계통 연계 계약이나 넷미터링 없이 사용할 수 있게 합니다.',
          },
          {
            q: '호컬 주지사가 아무것도 하지 않으면 어떻게 됩니까?',
            a: '주 헌법에 따르면 10일 이내(일요일 제외)에 돌려보내지 않은 법안은 법률이 됩니다. 다만 의회 휴회로 돌려보낼 수 없으면 주지사의 승인이 필요합니다. 거부권이 행사되면 양원이 3분의 2로 재의결해야 성립합니다.',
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
