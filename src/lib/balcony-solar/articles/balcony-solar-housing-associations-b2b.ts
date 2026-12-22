// Slug: balcony-solar-housing-associations-b2b
// BSOL-28 — Tier 5 (2027 Trends), long-tail (new B2B/landlord angle — no prior
// coverage in the cluster), semi_annual.
import type { Language } from "@/lib/blog/blogContent";
import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    last_full_refresh: '2026-12-22',
    theme: 'Balcony Solar Long-Tail',
    heroImage: '/images/balcony-solar-housing-associations-b2b-2027-overview-hero-en.webp',
    title: 'Balcony Solar for Landlords and Housing Associations in 2027',
    seoTitle: 'Balcony Solar for Landlords and Housing Associations',
    intro: 'In Germany, tenants and condominium owners have had a legal claim to plug-in solar devices ("Steckersolargeräte") since October 17, 2024, which moves the landlord question from "may I?" to "how, and on what terms?". This page explains what the law says, what landlords and owner communities may require, how a large landlord (Vonovia) has handled requests, and what the EU building directive does and does not demand. It is general information about Germany, not legal advice.',
    metaDescription: 'Since October 2024, German tenants and condo owners can claim a plug-in solar device. What landlords may require, and what the EU EPBD says.',
    publishDate: '2026-07-18',
    dateModified: '2026-12-22',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    audience: 'Landlords, property managers, housing associations and tenants in Germany assessing plug-in solar',
    primaryTerm: 'balcony solar landlords housing associations',
    targetKeywords: [
      'balcony solar landlords',
      'balkonkraftwerk vermieter',
      'balcony solar tenant rights germany',
    ],
    leadAnswerBlock: '**Since October 17, 2024, German tenants can claim consent for plug-in solar under § 554 BGB, condominium owners under § 20 (2) no. 5 WEG. On November 25, 2026 the Federal Court of Justice held, per its press release, that a cooperative could not demand removal over appearance alone.**',
    quickAnswerTop: {
      en: {
        question: 'Can a landlord or housing association in Germany refuse balcony solar?',
        answer: 'Not without a valid reason. Since October 17, 2024, § 554 BGB (tenants) and § 20 (2) no. 5 WEG (condominium owners) cover plug-in solar devices. A tenant can ask for consent unless the measure is unreasonable for the landlord even after weighing the tenant\'s interests. Landlords and owner communities may still set requirements for how the device is mounted, but not so strict that the right is emptied. Whether the claim extends to batteries is disputed.',
        bullets: [
          'Tenants: § 554 (1) BGB; condominium owners: § 20 (2) no. 5 WEG; both in force since October 17, 2024',
          'Refusal requires that the measure be unreasonable for the landlord even after weighing the tenant\'s interests; this page makes no claim about any individual case',
          'Landlords and owner communities can set rules on mounting; Haufe notes that such requirements must not be excessive',
          'The Federal Court of Justice (VIII ZR 248/25, November 25, 2026) held in a housing-cooperative case that a changed appearance alone does not justify removal; the court decides case by case (BGH press release no. 226/2026)',
          'Vonovia agreed to an Aachen tenant\'s installation without reservation in January 2026 after a lawsuit backed by Deutsche Umwelthilfe. A 17 July 2026 report by drweb.de, citing inside digital, quotes Vonovia\'s technical guideline as prohibiting battery storage on balcony systems on fire-protection grounds and says Vonovia confirmed the document is genuine; Deutsche Umwelthilfe and Verbraucherzentrale NRW call a blanket ban problematic. According to the same report, Vonovia also cites insurance questions and protection of the building fabric and calls the guideline checked and lawful',
          'The EPBD (Directive (EU) 2024/1275) makes solar the norm for new buildings and certain existing non-residential buildings; it does not require landlords to install plug-in solar',
          'Case law is thin and mostly from local courts: vague liability concerns were rejected (Amtsgericht Hamburg-Wandsbek, December 2025), but landlords won where the installation was unsafe (Amtsgericht Köln, Amtsgericht Dresden). The DUH filed an injunction suit against Vonovia\'s permission agreement at the Oberlandesgericht Hamm (announced September 17, 2026; no ruling reported)',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways', },
      { label: 'What German Law Gives Tenants and Owners', anchor: '#legal-claim', },
      { label: 'Why the EU Building Directive Does Not Mandate Plug-In Solar', anchor: '#regulatory-driver', },
      { label: 'How Large Landlords Are Handling Requests', anchor: '#landlord-practice', },
      { label: 'What Courts and Case Law Say So Far', anchor: '#court-practice', },
      { label: 'What Landlords and Owner Communities Can Require, and What Renters Should Do', anchor: '#landlord-rules', },
      { label: 'The Bulk-Procurement Channel', anchor: '#b2b-channel', },
      { label: 'Sources', anchor: '#sources', },
      { label: 'Frequently Asked Questions', anchor: '#faq', },
      { label: 'Related Reading', anchor: '#related-reading', },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Since October 17, 2024, § 554 (1) BGB gives tenants, and § 20 (2) no. 5 WEG gives condominium owners, a claim to measures serving electricity generation by plug-in solar devices.',
          'A tenant\'s claim fails only if the measure is unreasonable for the landlord even after weighing the tenant\'s interests (§ 554 BGB). Agreements that disadvantage the tenant and deviate from the rule are void.',
          'Landlords and owner communities keep a say in how a device is mounted, but requirements must not be excessive. The statute text does not say whether a community resolution is formally required; reports on a July 2025 Federal Court of Justice (BGH) judgment suggest that a clearly visible installation without a resolution can be ordered removed, so ask your administrator and apply for a resolution before installing.',
          'On November 25, 2026 the Federal Court of Justice (VIII ZR 248/25) held in a housing-cooperative case that a tenant with a claim under § 554 BGB could not be made to remove a plug-in system only because it looked different from what the cooperative had allowed; the court decides case by case. PromptQuorum read the press release, not the full judgment.',
          'Vonovia agreed to an Aachen tenant\'s installation without reservation in January 2026. A 17 July 2026 report by drweb.de, citing inside digital, quotes Vonovia\'s technical guideline as prohibiting battery storage on balcony systems on fire-protection grounds and says Vonovia confirmed the document is genuine; Deutsche Umwelthilfe and Verbraucherzentrale NRW call a blanket ban problematic. According to the same report, Vonovia also cites insurance questions and protection of the building fabric and calls the guideline checked and lawful.',
          'The EU building directive does not require landlords to install plug-in solar, and PromptQuorum found no primary source for reports of landlord programs with 50,000+ units.',
          'Case law is thin and mostly from local courts: one court rejected vague liability concerns (Amtsgericht Hamburg-Wandsbek, December 2025), while others sided with landlords where the installation was unsafe (Amtsgericht Köln, Amtsgericht Dresden). On September 17, 2026 the DUH announced an injunction suit against Vonovia\'s standard permission agreement at the Oberlandesgericht Hamm; no ruling had been reported.',
        ],
      },
      legalClaim: {
        id: 'legal-claim',
        title: 'What German Law Gives Tenants and Owners',
        content: [
          '**Since October 17, 2024, German law lists plug-in solar devices among the measures tenants and condominium owners can demand.** § 554 (1) BGB lets a tenant ask the landlord to allow structural changes that serve electricity generation by plug-in solar devices ("Steckersolargeräte"), alongside accessibility, EV charging and burglary protection. The claim fails if the change is unreasonable for the landlord even after weighing the tenant\'s interests. § 554 (2) BGB makes agreements that disadvantage the tenant and deviate from the rule void. The tenant may agree to provide special security, with § 551 (3) BGB applying accordingly. The Act was promulgated in Bundesgesetzblatt 2024 I no. 306 of October 16, 2024 and, according to Haufe and Cleanthinking, took effect on October 17, 2024.',
          '**§ 20 (2) no. 5 WEG gives each condominium owner the same kind of claim.** The owner community decides on the implementation within proper administration. Haufe notes that consent can no longer be refused without good reason, that owners and landlords keep a say in how a device is mounted, and that the requirements must not be excessive. The statute text does not say whether a resolution is still formally required; Haufe and Cleanthinking report that the Federal Court of Justice (BGH, July 18, 2025, V ZR 29/24) let a community demand removal of a clearly visible plug-in system installed without a resolution. PromptQuorum did not read the full decision and has no primary source on which version of the law applied, so ask your administrator and apply for a resolution before installing. Under § 44 (1) sentence 2 WEG a court may adopt a resolution that was necessary but not passed. PromptQuorum read § 554 BGB, § 20 WEG and § 44 WEG on gesetze-im-internet.de on December 22, 2026.',
        ],
      },
      regulatoryDriver: {
        id: 'regulatory-driver',
        title: 'Why the EU Building Directive Does Not Mandate Plug-In Solar',
        content: [
          '**The EU building directive does not require landlords to install balcony solar.** The recast Energy Performance of Buildings Directive (EU) 2024/1275 entered into force on May 28, 2024, with a national transposition deadline of May 29, 2026. The European Commission describes installing solar energy as becoming the norm for new buildings, which must also be solar-ready, and as rolling out gradually to certain existing non-residential buildings where it makes sense. Neither category is a plug-in device on the balcony of an existing rental.',
          'PromptQuorum found no primary source for reports that large German landlords run programs with combined targets above 50,000 plug-in units, or for "emerging" institutional programs in the Netherlands, Austria and France. Treat such figures as unconfirmed.',
        ],
      },
      landlordPractice: {
        id: 'landlord-practice',
        title: 'How Large Landlords Are Handling Requests',
        content: [
          '**Large landlords decide case by case, and the practice is contested.** In January 2026 Vonovia agreed "without reservation" to an Aachen tenant\'s balcony system after a lawsuit supported by Deutsche Umwelthilfe (DUH); according to the DUH, Vonovia had demanded wind-load calculations, structural proofs and compliance with a vertical-glazing standard. The DUH wants Vonovia to revise its installation rules.',
          '**A 17 July 2026 report by drweb.de, citing inside digital, quotes Vonovia\'s technical guideline as prohibiting battery storage on balcony systems on fire-protection grounds and says Vonovia confirmed the document is genuine; Deutsche Umwelthilfe and Verbraucherzentrale NRW call a blanket ban problematic. According to the same report, Vonovia also cites insurance questions and protection of the building fabric and calls the guideline checked and lawful.** These are positions reported by third parties, not court rulings on storage; see [Balcony Solar Batteries in 2027](/balcony-solar/balcony-solar-battery-storage-standard-2027) for the storage rules.',
          '**On September 17, 2026 the DUH announced that it had filed an injunction suit against Vonovia\'s standard permission agreement ("Gestattungsvereinbarung") at the Oberlandesgericht Hamm; no ruling had been reported at that date.** According to the DUH, tenants with an outdoor socket must sign the agreement and accept an on-site inspection, bear the costs of any defects found and release Vonovia from liability, and drilling or routing cables indoors is generally not permitted for tenants without an outdoor socket. These are the DUH\'s descriptions of Vonovia\'s terms; PromptQuorum found no Vonovia statement on the suit.',
        ],
      },
      courtPractice: {
        id: 'court-practice',
        title: 'What Courts and Case Law Say So Far',
        content: [
          '**On November 25, 2026 the Federal Court of Justice (BGH, VIII ZR 248/25) held that a housing cooperative could not make a tenant remove a plug-in system only because it looked different from what the cooperative had allowed.** According to BGH press release no. 226/2026, the cooperative had consented to mounting below the parapet without visual impairment and the tenant mounted the system on the outside; the Amtsgericht Riesa (September 27, 2024, Az. 6 C 227/24) sided with the cooperative, the Landgericht Dresden (August 5, 2025, Az. 4 S 301/24) reversed, and the BGH dismissed the cooperative\'s appeal on points of law. According to the press release, the removal demand is barred under § 242 BGB because the tenant has a claim under § 554 (1) sentence 1 BGB; a changed appearance alone is not unreasonable and is judged case by case, and neither a "patchwork" concern nor an abstract risk of glare sufficed. Cooperative tenants can in principle rely on § 554 BGB too; according to the cooperative\'s submission, a resolution of its assembly against exterior installations did not defeat the claim here, and the BGH left exceptional cases open. PromptQuorum read the press release on December 22, 2026, not the full judgment; check the written reasons before relying on details.',
          '**In the cases reported so far, courts accepted conditions on how a device is installed and rejected a blanket refusal; the case law is thin and mostly at local-court level.** On December 2, 2025 the Amtsgericht Hamburg-Wandsbek (Az. 714 C 160/25) held that vague liability or appearance concerns did not justify a removal claim and, according to Cleanthinking, relied on the new product standard to allow a connection to a normal outdoor socket. Haufe and the VDIV reported the judgment as not yet final.',
          '**Courts have also ruled for landlords where the installation was unsafe.** The Amtsgericht Köln (December 13, 2024, Az. 208 C 460/23) ordered a tenant to remove two modules hung on the outside of a balcony railing without consent because of the risk in storms; according to Cleanthinking (October 18, 2026) the appeal is pending at the Landgericht Köln. The Amtsgericht Dresden (May 18, 2026, Az. 143 C 1125/25) dismissed a tenant\'s claim where two modules stood above the railing and left a gap of about 4 cm that, the landlord argued, children could get stuck in; the court agreed, as reported by Vermieter-Web (October 23, 2026).',
          '**The VDIV, an industry association of property managers, summarizes the conditions a landlord may generally impose as proof of private liability insurance, standard-compliant components, proper installation, registration in the Marktstammdatenregister and removal on move-out.** According to Cleanthinking, no court has yet decided whether a landlord may demand a deposit. These are secondary reports, not legal advice; check the full judgments before relying on any of them.',
        ],
      },
      landlordRules: {
        id: 'landlord-rules',
        title: 'What Landlords and Owner Communities Can Require, and What Renters Should Do',
        content: [
          '**Rules on how a device is mounted are allowed; rules that empty the claim are not.** The device itself is limited by the law and the product standard: the simplified connection in § 8(5a) EEG covers up to 800 VA of inverter output and 2 kW of installed module power, while the product standard DIN VDE V 0126-95 allows up to 960 W of modules with a normal household plug and up to 2,000 Wp with a special energy plug installed by an electrician. The operator registers the device in the Marktstammdatenregister (five technical details); since the Solarpaket I (May 2024) the grid operator no longer has to be informed directly.',
          '**For renters, the practical sequence is to ask in writing, name the device and the mounting method, offer to follow reasonable mounting rules and keep the answer.** If consent is refused without a reason, consumer advice centres and tenant associations can help. This is general information, not legal advice.',
          '**Conditions that the VDIV lists as generally permissible are narrow and concrete:** proof of private liability insurance, standard-compliant components, proper installation, registration and removal on move-out. A genuine safety defect can justify a refusal; the tenant-side losses reported above involved modules hung outside or standing above the railing, so describe the mounting method precisely in your request. This is general information, not legal advice.',
          '**What an application should contain, and how the Federal Network Agency counts output.** The Immowelt guide (updated August 27, 2026) lists a data sheet, a sketch of the planned position and details of the mounting system as documents to attach to the request and advises installing only after permission; according to Cleanthinking, condominium owners put the request on the agenda of the owners\' meeting. The FAQ of the Federal Network Agency (Bundesnetzagentur, version of February 21, 2025, read December 22, 2026) says the highest output the inverter can be set to counts for the 800 VA limit and that registration in the Marktstammdatenregister remains required. According to pv magazine (December 10, 2026) the Bundestag adopted the EEG amendment; the report names December 18 as a possible Bundesrat date, the outcome of which PromptQuorum did not follow (the report does not mention plug-in solar), so read the final text before relying on the § 8 (5a) EEG figures. This is general information, not legal advice.',
        ],
      },
      b2bChannel: {
        id: 'b2b-channel',
        title: 'The Bulk-Procurement Channel',
        content: [
          '**In principle, housing companies are a different sales channel for manufacturers and installers than consumer retail:** framework agreements and bulk orders could mean larger and longer-term orders. In the sources PromptQuorum read, however, the main route in Germany is still tenant-initiated requests under § 554 BGB, and PromptQuorum found no landlord-installed programs or unit counts. Housing cooperatives are a further route: according to the BGH press release of November 25, 2026 (VIII ZR 248/25), cooperative tenants can in principle rely on § 554 BGB too.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        links: [
          {
            url: 'https://www.gesetze-im-internet.de/bgb/__554.html',
            title: '§ 554 BGB — Gesetze im Internet',
            description: 'Statute text: tenant claim to structural changes for plug-in solar devices, reasonableness test, void contrary agreements',
          },
          {
            url: 'https://www.gesetze-im-internet.de/woeigg/__20.html',
            title: '§ 20 WEG — Gesetze im Internet',
            description: 'Statute text: condominium owner claim to measures for plug-in solar devices (para. 2 no. 5)',
          },
          {
            url: 'https://www.haufe.de/immobilien/verwaltung/balkonkraftwerk-das-gilt-fuer-weg-vermieter_258_626800.html',
            title: 'Haufe — Balkonkraftwerke: Das gilt für WEG & Vermieter',
            description: 'Summary of the October 17, 2024 rule change and what landlords and owner communities may require',
          },
          {
            url: 'https://www.duh.de/presse/pressemitteilungen/pressemitteilung/signalwirkung-fuer-hunderttausende-mieterinnen-und-mieter-vonovia-erlaubt-balkonkraftwerk-nach-recht/',
            title: 'Deutsche Umwelthilfe — press release of January 7, 2026',
            description: 'Vonovia agrees to an Aachen tenant\'s balcony system without reservation',
          },
          {
            url: 'https://www.drweb.de/vonovia-balkonkraftwerk-speicher-verbot/',
            title: 'drweb.de — Vonovia and balcony solar storage (July 17, 2026)',
            description: 'Report on Vonovia\'s technical guideline banning storage and the contested assessment',
          },
          {
            url: 'https://energy.ec.europa.eu/topics/energy-efficiency/energy-efficient-buildings/energy-performance-buildings-directive_en',
            title: 'European Commission — Energy Performance of Buildings Directive',
            description: 'Transposition deadline May 29, 2026; solar as the norm for new buildings and certain existing non-residential buildings',
          },
          {
            url: 'https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/gesetze-und-normen-fuer-steckersolar-was-gilt-was-gilt-noch-nicht-90740',
            title: 'Verbraucherzentrale — Gesetze und Normen für Steckersolar',
            description: 'Registration in the Marktstammdatenregister, 800 W and 2,000 W limits',
          },
          {
            url: 'https://www.dke.de/de/arbeitsfelder/energy/normenhinweise/faq-zur-dinvdev012695',
            title: 'DKE — FAQ zur DIN VDE V 0126-95',
            description: 'Product standard limits: 800 VA, 960 W with a normal plug, 2,000 Wp with a special energy plug',
          },
          {
            url: 'https://www.duh.de/presse/pressemitteilungen/pressemitteilung/deutsche-umwelthilfe-verklagt-vonovia-rechtswidrige-huerden-fuer-balkonkraftwerke-stoppen/',
            title: 'Deutsche Umwelthilfe — press release of September 17, 2026',
            description: 'Injunction suit against Vonovia\'s permission agreement at the Oberlandesgericht Hamm; the DUH\'s description of Vonovia\'s terms',
          },
          {
            url: 'https://vdiv.de/news-details/gerichte-staerken-anspruch-auf-balkonkraftwerke-vermieter-muessen-zustimmen',
            title: 'VDIV — Courts strengthen the claim to balcony solar (January 20, 2026)',
            description: 'Summary of the Amtsgericht Hamburg-Wandsbek judgment (Az. 714 C 160/25) and conditions landlords may impose',
          },
          {
            url: 'https://www.haufe.de/immobilien/wirtschaft-politik/balkonkraftwerk-rechtsfaelle-fuer-mieter-und-vermieter_84342_603696.html',
            title: 'Haufe — Streit um Balkonkraftwerke vor Gericht',
            description: 'Case-law overview: Amtsgericht Köln, Amtsgericht Hamburg-Wandsbek and the BGH judgment V ZR 29/24 on condominiums',
          },
          {
            url: 'https://www.cleanthinking.de/?p=1074097',
            title: 'Cleanthinking — tenants, owners and balcony solar (October 18, 2026)',
            description: 'Overview of the 2024 law, case law and open questions such as deposits',
          },
          {
            url: 'https://www.buhl.de/vermieter-web/?p=18171',
            title: 'Vermieter-Web — landlord consent for balcony solar (October 23, 2026)',
            description: 'Report on the Amtsgericht Dresden judgment of May 18, 2026 (Az. 143 C 1125/25)',
          },
          {
            url: 'https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2026/2026226.html',
            title: 'Bundesgerichtshof — press release no. 226/2026 (November 25, 2026)',
            description: 'Judgment VIII ZR 248/25: housing cooperative, tenant claim under § 554 BGB, appearance of a plug-in system',
          },
          {
            url: 'https://recht.bund.de/bgbl/1/2024/306/VO.html',
            title: 'Bundesgesetzblatt 2024 I no. 306',
            description: 'Promulgation of the Act of October 10, 2024 (published October 16, 2024)',
          },
          {
            url: 'https://www.gesetze-im-internet.de/woeigg/__44.html',
            title: '§ 44 WEG — Gesetze im Internet',
            description: 'Statute text: a court may adopt a necessary resolution that was not passed (para. 1 sentence 2)',
          },
          {
            url: 'https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/ErneuerbareEnergien/Solaranlagen/Balkon_table.html',
            title: 'Bundesnetzagentur — FAQ on balcony solar (version of February 21, 2025)',
            description: 'Marktstammdatenregister registration, no grid-operator notification, highest selectable inverter output',
          },
          {
            url: 'https://www.immowelt.de/ratgeber/news/balkonkraftwerk-2026-was-bei-vermieter-schuko-stecker-und-800-watt-gilt',
            title: 'Immowelt — guide to balcony solar and landlords (updated August 27, 2026)',
            description: 'Typical application documents and how to approach the landlord',
          },
          {
            url: 'https://www.pv-magazine.de/2026/12/10/bundestag-stimmt-eeg-novelle-und-netzanschlusspaket-zu/',
            title: 'pv magazine — Bundestag adopts EEG amendment (December 10, 2026)',
            description: 'Report on the vote on the EEG amendment and the grid-connection package',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can a landlord refuse balcony solar in Germany?',
            a: 'Not without a valid reason. Since October 17, 2024, § 554 (1) BGB gives tenants a claim to measures serving electricity generation by plug-in solar devices. The claim fails only if the measure is unreasonable for the landlord even after weighing the tenant\'s interests. This is general information, not legal advice.',
          },
          {
            q: 'Do condominium owners need a community resolution?',
            a: '§ 20 (2) no. 5 WEG gives each owner a claim to appropriate structural changes for plug-in solar devices, and the community decides on the implementation within proper administration. Haufe and Cleanthinking report that the Federal Court of Justice (V ZR 29/24, July 18, 2025) let a community demand removal of a clearly visible system installed without a resolution. PromptQuorum did not read the full decision, so ask your administrator and apply for a resolution before installing.',
          },
          {
            q: 'Do large German landlords run balcony solar programs?',
            a: 'PromptQuorum found no primary source for reports that large German landlords run programs with combined targets above 50,000 plug-in units. Treat such figures as unconfirmed. According to the DUH, which the VDIV repeats, Vonovia agreed to an Aachen tenant\'s installation without reservation in January 2026 after a lawsuit supported by Deutsche Umwelthilfe.',
          },
          {
            q: 'Does the EU building directive require landlords to install balcony solar?',
            a: 'No. The recast EPBD (Directive (EU) 2024/1275) makes solar installations the norm for new buildings, which must also be solar-ready, and rolls them out gradually to certain existing non-residential buildings. It does not require plug-in solar devices on existing rentals.',
          },
          {
            q: 'Can my landlord ban a battery with my balcony system?',
            a: 'This is contested. A 17 July 2026 report by drweb.de, citing inside digital, quotes Vonovia\'s technical guideline as prohibiting battery storage on balcony systems on fire-protection grounds and says Vonovia confirmed the document is genuine; Deutsche Umwelthilfe and Verbraucherzentrale NRW call a blanket ban problematic. According to the same report, Vonovia also cites insurance questions and protection of the building fabric and calls the guideline checked and lawful. Whether § 554 BGB covers storage is disputed. Ask in writing and seek advice; this is not legal advice.',
          },
          {
            q: 'Which limits apply to a plug-in solar device in Germany?',
            a: 'The simplified connection in § 8(5a) EEG covers up to 800 VA of inverter output and 2 kW of installed module power. The product standard DIN VDE V 0126-95 allows up to 960 W of modules with a normal household plug and up to 2,000 Wp with a special energy plug installed by an electrician. The standard does not cover devices with storage.',
          },
          {
            q: 'What conditions may a landlord attach to balcony solar?',
            a: 'The VDIV, an industry association of property managers, summarizes generally permissible conditions as proof of private liability insurance, standard-compliant components, proper installation, registration in the Marktstammdatenregister and removal on move-out. The Amtsgericht Hamburg-Wandsbek (December 2, 2025, Az. 714 C 160/25; reported as not yet final) rejected a blanket refusal citing vague liability risks. According to Cleanthinking, no court has decided whether a landlord may demand a deposit. This is general information, not legal advice.',
          },
          {
            q: 'Have German courts ruled on balcony solar disputes?',
            a: 'Yes, mostly at local-court level, and the picture is mixed. The Amtsgericht Hamburg-Wandsbek sided with a tenant against vague liability concerns, while the Amtsgericht Köln (December 13, 2024, Az. 208 C 460/23) and the Amtsgericht Dresden (May 18, 2026, Az. 143 C 1125/25) sided with landlords where the installation was a safety risk. The DUH\'s injunction suit against Vonovia\'s permission agreement is pending at the Oberlandesgericht Hamm. Check the full judgments before relying on any of them. On November 25, 2026 the Federal Court of Justice (VIII ZR 248/25) held in a housing-cooperative case that a changed appearance alone does not justify removal.',
          },
          {
            q: 'Can a housing cooperative demand removal of a balcony system because of how it looks?',
            a: 'Not on appearance alone, according to the Federal Court of Justice. In its judgment of November 25, 2026 (VIII ZR 248/25), as described in press release no. 226/2026, a changed appearance alone did not justify removal under § 554 BGB, which is judged case by case. In that case the tenant had mounted the system on the outside although the cooperative had allowed only mounting below the parapet; the court still held the removal demand barred. According to the cooperative\'s submission, a resolution of its assembly against exterior installations did not change that. PromptQuorum read the press release, not the full judgment. This is general information, not legal advice.',
          },
          {
            q: 'What can condominium owners do if the owners\' community refuses?',
            a: 'According to the statute text (read on December 22, 2026), § 44 (1) sentence 2 WEG allows a court to adopt a resolution that was necessary but not passed. Whether that route fits an individual case is a legal question; Haufe and Cleanthinking also report the BGH judgment V ZR 29/24 on installations without a resolution, so ask your administrator first. This is general information, not legal advice.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[What Is Balcony Solar?](/balcony-solar/what-is-balcony-solar) — includes the individual landlord/HOA permission FAQ',
          '[Balkonkraftwerk: Germany\'s Balcony Solar Rules](/balcony-solar/balkonkraftwerk-germany-rules) — registration, limits and the German regulatory backdrop',
          '[Balcony Solar Batteries in 2027: Is Storage Becoming Standard?](/balcony-solar/balcony-solar-battery-storage-standard-2027) — storage rules that landlord guidelines run into',
          '[How to Register Balcony Solar](/balcony-solar/how-to-register-balcony-solar) — step-by-step registration',
        ],
      },
    },
  },
  ar: {
    theme: 'Balcony Solar Long-Tail',
    heroImage: '/images/balcony-solar-housing-associations-b2b-2027-overview-hero-ar.webp',
    title: 'الطاقة الشمسية للشرفة لأصحاب العقارات وجمعيات الإسكان في 2027',
    seoTitle: 'الطاقة الشمسية للشرفة لأصحاب العقارات وجمعيات الإسكان',
    intro: 'في ألمانيا، يتمتع المستأجرون وملّاك الوحدات بحق قانوني في الأجهزة الشمسية القابلة للتوصيل بالمقبس («Steckersolargeräte») منذ 17 أكتوبر 2024، مما ينقل سؤال المؤجّر من «هل يجوز لي؟» إلى «كيف وبأي شروط؟». تشرح هذه الصفحة ما ينص عليه القانون، وما يجوز للمؤجّرين وجمعيات الملّاك اشتراطه، وكيف تعاملت شركة عقارية كبيرة (Vonovia) مع الطلبات، وما تتطلبه توجيهات الاتحاد الأوروبي للمباني وما لا تتطلبه. هذه معلومات عامة عن ألمانيا وليست استشارة قانونية.',
    metaDescription: 'منذ أكتوبر 2024 يحق للمستأجرين وملّاك الوحدات في ألمانيا المطالبة بجهاز شمسي قابل للتوصيل بالمقبس. ما يجوز للمؤجّر اشتراطه، وما تقوله EPBD.',
    publishDate: '2026-07-18',
    dateModified: '2026-12-22',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    audience: 'المؤجّرون ومديرو العقارات وجمعيات الإسكان والمستأجرون في ألمانيا الذين يقيّمون الطاقة الشمسية القابلة للتوصيل بالمقبس',
    primaryTerm: 'الطاقة الشمسية للشرفة لأصحاب العقارات وجمعيات الإسكان',
    targetKeywords: [
      'طاقة شمسية للشرفة لأصحاب العقارات',
      'حقوق المستأجر الطاقة الشمسية للشرفة ألمانيا',
      'طاقة شمسية للشرفة جمعيات الإسكان',
    ],
    leadAnswerBlock: '**منذ 17 أكتوبر 2024 يمكن للمستأجرين في ألمانيا طلب موافقة المؤجّر على جهاز شمسي قابل للتوصيل بموجب § 554 BGB، ولمالكي الوحدات بموجب § 20 (2) رقم 5 WEG. وبحسب بيانها الصحفي قضت المحكمة الاتحادية العدلية في 25 نوفمبر 2026 بأنه لا يجوز لتعاونية طلب الإزالة بسبب المظهر وحده.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يستطيع المؤجّر أو جمعية الإسكان في ألمانيا رفض الطاقة الشمسية للشرفة؟',
        answer: 'ليس دون سبب وجيه. منذ 17 أكتوبر 2024 يشمل § 554 BGB (المستأجرون) و§ 20 (2) رقم 5 WEG (ملّاك الوحدات) الأجهزة الشمسية القابلة للتوصيل بالمقبس. يستطيع المستأجر طلب الموافقة ما لم يكن الإجراء غير معقول للمؤجّر حتى بعد موازنته بمصالح المستأجر. وللمؤجّرين وجمعيات الملّاك أن يضعوا اشتراطات بشأن طريقة تركيب الجهاز، لكن دون أن تكون صارمة لدرجة تُفرغ الحق من مضمونه. أما امتداد الحق إلى البطاريات فمحل خلاف.',
        bullets: [
          'المستأجرون: § 554 (1) BGB؛ ملّاك الوحدات: § 20 (2) رقم 5 WEG؛ وكلاهما ساريان منذ 17 أكتوبر 2024',
          'يشترط الرفض أن يكون الإجراء غير معقول للمؤجّر حتى بعد موازنته بمصالح المستأجر؛ ولا تقدّم هذه الصفحة أي ادعاء بشأن حالة فردية',
          'يستطيع المؤجّرون وجمعيات الملّاك وضع قواعد للتركيب؛ وتشير Haufe إلى أن هذه الاشتراطات يجب ألا تكون مفرطة',
          'قضت المحكمة الاتحادية العدلية (VIII ZR 248/25، 25 نوفمبر 2026) في قضية تعاونية إسكان بأن تغيّر المظهر وحده لا يبرر الإزالة؛ ويُقدَّر ذلك في كل حالة على حدة (البيان الصحفي لـ BGH رقم 226/2026)',
          'وافقت Vonovia دون تحفظ على تركيب مستأجر في آخن في يناير 2026 بعد دعوى دعمتها Deutsche Umwelthilfe. ذكر تقرير نشره drweb.de في 17 يوليو 2026، نقلًا عن inside digital، أن الإرشادات الفنية لشركة Vonovia تحظر تخزين البطاريات على منشآت الشرفات لأسباب تتعلق بالحماية من الحريق، وأفاد بأن Vonovia أكدت صحة الوثيقة؛ وترى Deutsche Umwelthilfe وVerbraucherzentrale NRW أن الحظر الشامل إشكالي. ووفق التقرير نفسه، تشير Vonovia أيضًا إلى مسائل التأمين وحماية هيكل المبنى، وتصف الإرشادات بأنها مدقّقة ومتوافقة مع القانون',
          'تجعل EPBD (التوجيه (EU) 2024/1275) الطاقة الشمسية القاعدة في المباني الجديدة وبعض المباني القائمة غير السكنية؛ ولا تُلزم المؤجّرين بتركيب أجهزة شمسية قابلة للتوصيل بالمقبس',
          'الاجتهاد القضائي محدود ويأتي في معظمه من المحاكم المحلية: رُفضت مخاوف المسؤولية الغامضة (Amtsgericht Hamburg-Wandsbek، ديسمبر 2025)، لكن المؤجّرين كسبوا حين كان التركيب غير آمن (Amtsgericht Köln وAmtsgericht Dresden). رفعت DUH دعوى لوقف الممارسة ضد اتفاقية الإذن لدى Vonovia أمام Oberlandesgericht Hamm (أُعلن عنها في 17 سبتمبر 2026؛ ولم يُبلَّغ عن حكم)',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: '#key-takeaways', },
      { label: 'ما يمنحه القانون الألماني للمستأجرين وملّاك الوحدات', anchor: '#legal-claim', },
      { label: 'لماذا لا تفرض توجيهات الاتحاد الأوروبي للمباني الطاقة الشمسية القابلة للتوصيل بالمقبس', anchor: '#regulatory-driver', },
      { label: 'كيف تتعامل الشركات العقارية الكبيرة مع الطلبات', anchor: '#landlord-practice', },
      { label: 'ما تقوله المحاكم والاجتهاد القضائي حتى الآن', anchor: '#court-practice', },
      { label: 'ما يجوز للمؤجّرين وجمعيات الملّاك اشتراطه، وما ينبغي للمستأجرين فعله', anchor: '#landlord-rules', },
      { label: 'قناة الشراء بالجملة', anchor: '#b2b-channel', },
      { label: 'المصادر', anchor: '#sources', },
      { label: 'الأسئلة الشائعة', anchor: '#faq', },
      { label: 'قراءات ذات صلة', anchor: '#related-reading', },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'منذ 17 أكتوبر 2024 يمنح § 554 (1) BGB المستأجرين، و§ 20 (2) رقم 5 WEG ملّاك الوحدات، حقًا في إجراءات تخدم توليد الكهرباء بأجهزة شمسية قابلة للتوصيل بالمقبس.',
          'لا يسقط حق المستأجر إلا إذا كان الإجراء غير معقول للمؤجّر حتى بعد موازنته بمصالح المستأجر (§ 554 BGB). وأي اتفاق مخالف يضر بالمستأجر يكون باطلًا.',
          'يحتفظ المؤجّرون وجماعات الملّاك بحق إبداء الرأي في طريقة تركيب الجهاز، لكن لا يجوز أن تكون الاشتراطات مفرطة. لا ينص نص القانون على ما إذا كان قرار الجماعة لا يزال مطلوبًا شكليًا؛ وتفيد تقارير عن حكم المحكمة الاتحادية العدلية (BGH) الصادر في يوليو 2025 بأن التركيب الظاهر بوضوح دون قرار قد يُؤمر بإزالته. لذا اسأل مدير العقار واطلب قرارًا قبل التركيب.',
          'في 25 نوفمبر 2026 قضت المحكمة الاتحادية العدلية (VIII ZR 248/25) في قضية تعاونية إسكان بأنه لا يجوز إلزام مستأجر له حق بموجب § 554 BGB بإزالة منظومة قابلة للتوصيل بالمقبس لمجرد أن مظهرها يختلف عمّا سمحت به التعاونية؛ ويُقدَّر ذلك في كل حالة على حدة. قرأت PromptQuorum البيان الصحفي ولم تقرأ الحكم كاملًا.',
          'وافقت Vonovia دون تحفظ على تركيب مستأجر في آخن في يناير 2026. ذكر تقرير نشره drweb.de في 17 يوليو 2026، نقلًا عن inside digital، أن الإرشادات الفنية لشركة Vonovia تحظر تخزين البطاريات على منشآت الشرفات لأسباب تتعلق بالحماية من الحريق، وأفاد بأن Vonovia أكدت صحة الوثيقة؛ وترى Deutsche Umwelthilfe وVerbraucherzentrale NRW أن الحظر الشامل إشكالي. ووفق التقرير نفسه، تشير Vonovia أيضًا إلى مسائل التأمين وحماية هيكل المبنى، وتصف الإرشادات بأنها مدقّقة ومتوافقة مع القانون.',
          'لا تُلزم توجيهات الاتحاد الأوروبي للمباني المؤجّرين بتركيب أجهزة شمسية قابلة للتوصيل بالمقبس، ولم تجد PromptQuorum مصدرًا أوليًا لتقارير عن برامج مؤجّرين تتجاوز 50,000 وحدة.',
          'الاجتهاد القضائي محدود ويأتي في معظمه من المحاكم المحلية: فقد رفضت إحدى المحاكم مخاوف المسؤولية الغامضة (Amtsgericht Hamburg-Wandsbek، ديسمبر 2025)، بينما انحازت محاكم أخرى إلى المؤجّرين حين كان التركيب غير آمن (Amtsgericht Köln وAmtsgericht Dresden). وفي 17 سبتمبر 2026 أعلنت DUH رفع دعوى لوقف الممارسة ضد اتفاقية الإذن القياسية لدى Vonovia أمام Oberlandesgericht Hamm؛ ولم يُبلَّغ عن أي حكم.',
        ],
      },
      legalClaim: {
        id: 'legal-claim',
        title: 'ما يمنحه القانون الألماني للمستأجرين وملّاك الوحدات',
        content: [
          '**منذ 17 أكتوبر 2024 يدرج القانون الألماني الأجهزة الشمسية القابلة للتوصيل بالمقبس ضمن الإجراءات التي يحق للمستأجرين وملّاك الوحدات المطالبة بها.** يتيح § 554 (1) BGB للمستأجر أن يطلب من المؤجّر الإذن بتغييرات إنشائية تخدم توليد الكهرباء بأجهزة شمسية قابلة للتوصيل بالمقبس («Steckersolargeräte»)، إلى جانب إمكانية الوصول وشحن المركبات الكهربائية والحماية من السرقة. ويسقط الحق إذا كان التغيير غير معقول للمؤجّر حتى بعد موازنته بمصالح المستأجر. ويجعل § 554 (2) BGB الاتفاقات المخالفة التي تضر بالمستأجر باطلة. ويجوز للمستأجر أن يوافق على تقديم ضمان خاص، مع سريان § 551 (3) BGB بالقياس. صدر القانون في الجريدة الرسمية الاتحادية Bundesgesetzblatt 2024 I رقم 306 بتاريخ 16 أكتوبر 2024، وبحسب Haufe وCleanthinking دخل حيز النفاذ في 17 أكتوبر 2024.',
          '**يمنح § 20 (2) رقم 5 WEG كل مالك وحدة حقًا من النوع نفسه.** وتقرر الجماعة تنفيذه ضمن الإدارة الرشيدة. وتشير Haufe إلى أنه لم يعد يجوز رفض الموافقة دون سبب وجيه، وأن الملّاك والمؤجّرين يحتفظون بحق إبداء الرأي في طريقة التركيب، وأن الاشتراطات يجب ألا تكون مفرطة. ولا ينص نص القانون على ما إذا كان القرار لا يزال مطلوبًا شكليًا؛ وتفيد Haufe وCleanthinking بأن المحكمة الاتحادية العدلية (BGH، 18 يوليو 2025، V ZR 29/24) سمحت لجماعة ملّاك بطلب إزالة منظومة قابلة للتوصيل بالمقبس ظاهرة بوضوح رُكّبت دون قرار. لم تقرأ PromptQuorum الحكم كاملًا ولا يتوفر لديها مصدر أولي عن صيغة القانون التي طُبّقت، لذا اسأل مدير العقار واطلب قرارًا قبل التركيب. وبموجب § 44 (1) الجملة 2 WEG يجوز للمحكمة أن تتخذ قرارًا لازمًا لم تتخذه الجماعة. وقد قرأت PromptQuorum § 554 BGB و§ 20 WEG و§ 44 WEG على gesetze-im-internet.de في 22 ديسمبر 2026.',
        ],
      },
      regulatoryDriver: {
        id: 'regulatory-driver',
        title: 'لماذا لا تفرض توجيهات الاتحاد الأوروبي للمباني الطاقة الشمسية القابلة للتوصيل بالمقبس',
        content: [
          '**لا تُلزم توجيهات الاتحاد الأوروبي للمباني المؤجّرين بتركيب الطاقة الشمسية للشرفة.** دخل التوجيه المعاد صياغته بشأن الأداء الطاقي للمباني (EU) 2024/1275 حيّز التنفيذ في 28 مايو 2024، مع مهلة وطنية لنقله إلى القوانين المحلية حتى 29 مايو 2026. وتصف المفوضية الأوروبية تركيب الطاقة الشمسية بأنه يصبح القاعدة في المباني الجديدة، التي يجب أن تكون أيضًا مهيأة للطاقة الشمسية، وبأنه يُطبَّق تدريجيًا في بعض المباني القائمة غير السكنية حيثما يكون ذلك منطقيًا. وليست أي من الفئتين جهازًا قابلًا للتوصيل بالمقبس على شرفة مسكن مؤجَّر قائم.',
          'لم تعثر PromptQuorum على مصدر أولي للتقارير التي تفيد بأن كبار المؤجّرين في ألمانيا ينفذون برامج بأهداف مجمّعة تتجاوز 50,000 جهاز قابل للتوصيل بالمقبس، ولا للبرامج المؤسسية «الناشئة» في هولندا والنمسا وفرنسا. تعامل مع هذه الأرقام على أنها غير مؤكدة.',
        ],
      },
      landlordPractice: {
        id: 'landlord-practice',
        title: 'كيف تتعامل الشركات العقارية الكبيرة مع الطلبات',
        content: [
          '**تقرر الشركات العقارية الكبيرة كل حالة على حدة، والممارسة محل خلاف.** في يناير 2026 وافقت Vonovia «دون تحفظ» على منشأة شرفة لمستأجر في آخن بعد دعوى قضائية دعمتها Deutsche Umwelthilfe (DUH)؛ ووفق DUH كانت Vonovia قد طالبت بحسابات حمل الرياح وإثباتات إنشائية والامتثال لمعيار الزجاج الرأسي. وتريد DUH أن تراجع Vonovia قواعد التركيب لديها.',
          '**ذكر تقرير نشره drweb.de في 17 يوليو 2026، نقلًا عن inside digital، أن الإرشادات الفنية لشركة Vonovia تحظر تخزين البطاريات على منشآت الشرفات لأسباب تتعلق بالحماية من الحريق، وأفاد بأن Vonovia أكدت صحة الوثيقة؛ وترى Deutsche Umwelthilfe وVerbraucherzentrale NRW أن الحظر الشامل إشكالي. ووفق التقرير نفسه، تشير Vonovia أيضًا إلى مسائل التأمين وحماية هيكل المبنى، وتصف الإرشادات بأنها مدقّقة ومتوافقة مع القانون.** هذه مواقف ينقلها أطراف ثالثة، وليست أحكامًا قضائية بشأن التخزين؛ وللاطلاع على قواعد التخزين انظر [بطاريات الطاقة الشمسية للشرفة في 2027](/ar/balcony-solar/balcony-solar-battery-storage-standard-2027).',
          '**في 17 سبتمبر 2026 أعلنت DUH أنها رفعت دعوى لوقف الممارسة ضد اتفاقية الإذن القياسية لدى Vonovia («Gestattungsvereinbarung») أمام Oberlandesgericht Hamm؛ ولم يُبلَّغ عن أي حكم حتى ذلك التاريخ.** وبحسب DUH، يجب على المستأجرين الذين لديهم مقبس خارجي توقيع الاتفاقية وقبول فحص ميداني وتحمّل تكاليف العيوب المكتشفة وإبراء ذمة Vonovia من المسؤولية، أما المستأجرون بلا مقبس خارجي فلا يُسمح لهم من حيث المبدأ بالحفر أو تمديد الكابلات داخل المسكن. هذه أوصاف DUH لشروط Vonovia؛ ولم تعثر PromptQuorum على بيان من Vonovia بشأن الدعوى.',
        ],
      },
      courtPractice: {
        id: 'court-practice',
        title: 'ما تقوله المحاكم والاجتهاد القضائي حتى الآن',
        content: [
          '**في 25 نوفمبر 2026 قضت المحكمة الاتحادية العدلية (BGH، VIII ZR 248/25) بأنه لا يجوز لتعاونية إسكان إلزام مستأجر بإزالة منظومة قابلة للتوصيل بالمقبس لمجرد أن مظهرها يختلف عمّا سمحت به التعاونية.** ووفق البيان الصحفي لـ BGH رقم 226/2026، كانت التعاونية قد وافقت على التركيب أسفل حاجز الشرفة دون إخلال بالمظهر، لكن المستأجر ركّب المنظومة في الخارج؛ وأيّدت محكمة Amtsgericht Riesa (27 سبتمبر 2024، Az. 6 C 227/24) التعاونية، وألغت محكمة Landgericht Dresden (5 أغسطس 2025، Az. 4 S 301/24) حكمها، ورفضت BGH طعن التعاونية بالنقض. وبحسب البيان، يمنع § 242 BGB طلب الإزالة لأن للمستأجر حقًا بموجب § 554 (1) الجملة 1 BGB؛ وتغيّر المظهر وحده ليس غير معقول بالضرورة ويُقدَّر في كل حالة على حدة، ولم يكفِ لا الخوف من «تنافر» المظاهر ولا خطر الوهج المجرّد. ويمكن لمستأجري التعاونيات من حيث المبدأ التمسك بـ § 554 BGB أيضًا؛ ووفق ما عرضته التعاونية، لم يُبطل قرار صادر عن جمعيتها ضد التركيبات الخارجية الحق هنا، وترك BGH الحالات الاستثنائية مفتوحة. قرأت PromptQuorum البيان الصحفي في 22 ديسمبر 2026 ولم تقرأ الحكم كاملًا؛ فراجع الأسباب المكتوبة قبل الاعتماد على التفاصيل.',
          '**في القضايا المُبلَّغ عنها حتى الآن، قبلت المحاكم اشتراطات بشأن طريقة التركيب ورفضت الرفض الشامل؛ والاجتهاد القضائي محدود ويأتي في معظمه من المحاكم المحلية.** ففي 2 ديسمبر 2025 قضت Amtsgericht Hamburg-Wandsbek (Az. 714 C 160/25) بأن مخاوف المسؤولية أو المظهر الغامضة لا تبرر طلب الإزالة، واستندت وفق Cleanthinking إلى معيار المنتج الجديد للسماح بالتوصيل بمقبس خارجي عادي. وأفادت Haufe وVDIV بأن الحكم لم يصبح نهائيًا بعد.',
          '**وحكمت المحاكم أيضًا لصالح مؤجّرين حين كان التركيب غير آمن.** فقد أمرت Amtsgericht Köln (13 ديسمبر 2024، Az. 208 C 460/23) مستأجرًا بإزالة لوحين علّقهما دون موافقة على الجانب الخارجي من حاجز الشرفة بسبب الخطر أثناء العواصف؛ ووفق Cleanthinking (18 أكتوبر 2026) فإن الاستئناف قيد النظر أمام Landgericht Köln. ورفضت Amtsgericht Dresden (18 مايو 2026، Az. 143 C 1125/25) دعوى مستأجر ارتفع لوحاه فوق الحاجز وتركا فجوة نحو 4 سم قال المؤجّر إن الأطفال قد يعلقون فيها، ووافقته المحكمة، وفق ما أوردته Vermieter-Web (23 أكتوبر 2026).',
          '**تلخّص VDIV، وهي جمعية قطاعية لمديري العقارات، الشروط التي يجوز للمؤجّر فرضها عمومًا في:** إثبات تأمين المسؤولية المدنية الخاص، ومكونات مطابقة للمعيار، وتركيب سليم، والتسجيل في Marktstammdatenregister، والإزالة عند الانتقال. ووفق Cleanthinking لم تبتّ أي محكمة بعد في جواز مطالبة المؤجّر بتأمين نقدي. هذه تقارير ثانوية وليست استشارة قانونية؛ راجع الأحكام كاملة قبل الاعتماد على أي منها.',
        ],
      },
      landlordRules: {
        id: 'landlord-rules',
        title: 'ما يجوز للمؤجّرين وجمعيات الملّاك اشتراطه، وما ينبغي للمستأجرين فعله',
        content: [
          '**القواعد المتعلقة بطريقة تركيب الجهاز مسموحة؛ أما القواعد التي تُفرغ الحق من مضمونه فغير مسموحة.** والجهاز نفسه مقيَّد بالقانون ومعيار المنتج: يشمل الربط المبسّط في المادة 8 (5a) من EEG خرج عاكس حتى 800 VA وقدرة ألواح مركّبة حتى 2 kW، بينما يسمح معيار المنتج DIN VDE V 0126-95 بما يصل إلى 960 W من الألواح مع مقبس منزلي عادي، وما يصل إلى 2,000 Wp مع مقبس طاقة خاص يركّبه كهربائي. ويسجّل المشغّل الجهاز بنفسه في Marktstammdatenregister (خمس بيانات فنية)؛ ومنذ Solarpaket I (مايو 2024) لم يعد لازمًا إبلاغ مشغّل الشبكة مباشرة.',
          '**أما بالنسبة إلى المستأجرين، فالتسلسل العملي هو أن يطلبوا كتابةً، ويحددوا الجهاز وطريقة التثبيت، ويعرضوا اتباع قواعد تثبيت معقولة، ويحتفظوا بالرد.** وإذا رُفضت الموافقة دون سبب، يمكن لمراكز استشارات المستهلكين ورابطات المستأجرين المساعدة. هذه معلومات عامة وليست استشارة قانونية.',
          '**الشروط التي تدرجها VDIV على أنها جائزة عمومًا ضيقة ومحددة:** إثبات تأمين المسؤولية المدنية الخاص، ومكونات مطابقة للمعيار، وتركيب سليم، والتسجيل، والإزالة عند الانتقال. وقد يبرر عيب سلامة حقيقي الرفض؛ وقضايا خسارة المستأجرين المذكورة أعلاه تعلقت بألواح معلّقة من الخارج أو مرتفعة فوق الحاجز، لذا صِف طريقة التركيب بدقة في طلبك. هذه معلومات عامة وليست استشارة قانونية.',
          '**ما ينبغي أن يتضمنه الطلب وكيف تحتسب الوكالة الاتحادية للشبكات القدرة.** يذكر دليل Immowelt (حُدّث في 27 أغسطس 2026) ورقة البيانات ورسمًا تخطيطيًا للموضع المخطط وبيانات نظام التثبيت كمستندات تُرفق بالطلب، وينصح بالتركيب بعد الحصول على الإذن فقط؛ وبحسب Cleanthinking يضع ملّاك الوحدات الطلب على جدول أعمال اجتماع الملّاك. وتفيد الأسئلة الشائعة للوكالة الاتحادية للشبكات (Bundesnetzagentur، إصدار 21 فبراير 2025، قُرئت في 22 ديسمبر 2026) بأن أعلى قدرة يمكن ضبط العاكس عليها هي المعتمدة لحد 800 VA، وأن التسجيل في Marktstammdatenregister لا يزال مطلوبًا. وبحسب pv magazine (10 ديسمبر 2026) أقر البوندستاغ تعديل EEG؛ ويذكر التقرير 18 ديسمبر موعدًا محتملًا لمجلس الولايات (Bundesrat) ولم تتابع PromptQuorum نتيجته (ولا يذكر التقرير الطاقة الشمسية القابلة للتوصيل بالمقبس)، لذا اقرأ النص النهائي قبل الاعتماد على أرقام § 8 (5a) EEG. هذه معلومات عامة وليست استشارة قانونية.',
        ],
      },
      b2bChannel: {
        id: 'b2b-channel',
        title: 'قناة الشراء بالجملة',
        content: [
          '**من حيث المبدأ، تمثل شركات الإسكان لدى المصنّعين والمركّبين قناة بيع مختلفة عن بيع التجزئة للمستهلكين:** فقد تعني الاتفاقات الإطارية والطلبيات بالجملة طلبيات أكبر وأطول أمدًا. غير أن المسار الرئيسي في ألمانيا، في المصادر التي قرأتها PromptQuorum، لا يزال طلبات المستأجرين استنادًا إلى § 554 BGB، ولم تجد PromptQuorum برامج يركّبها المؤجّرون أو أعداد الوحدات. وتعدّ تعاونيات الإسكان مسارًا آخر: فبحسب البيان الصحفي لـ BGH بتاريخ 25 نوفمبر 2026 (VIII ZR 248/25) يمكن لمستأجري التعاونيات من حيث المبدأ التمسك بـ § 554 BGB أيضًا.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        links: [
          {
            url: 'https://www.gesetze-im-internet.de/bgb/__554.html',
            title: '§ 554 BGB — Gesetze im Internet',
            description: 'نص القانون: حق المستأجر في تغييرات إنشائية للأجهزة الشمسية القابلة للتوصيل بالمقبس، واختبار المعقولية، وبطلان الاتفاقات المخالفة',
          },
          {
            url: 'https://www.gesetze-im-internet.de/woeigg/__20.html',
            title: '§ 20 WEG — Gesetze im Internet',
            description: 'نص القانون: حق مالك الوحدة في إجراءات للأجهزة الشمسية القابلة للتوصيل بالمقبس (الفقرة 2 رقم 5)',
          },
          {
            url: 'https://www.haufe.de/immobilien/verwaltung/balkonkraftwerk-das-gilt-fuer-weg-vermieter_258_626800.html',
            title: 'Haufe — Balkonkraftwerke: Das gilt für WEG & Vermieter',
            description: 'ملخص تغيير القانون في 17 أكتوبر 2024 وما يجوز للمؤجّرين وجمعيات الملّاك اشتراطه',
          },
          {
            url: 'https://www.duh.de/presse/pressemitteilungen/pressemitteilung/signalwirkung-fuer-hunderttausende-mieterinnen-und-mieter-vonovia-erlaubt-balkonkraftwerk-nach-recht/',
            title: 'Deutsche Umwelthilfe — بيان صحفي بتاريخ 7 يناير 2026',
            description: 'موافقة Vonovia دون تحفظ على منشأة شرفة لمستأجر في آخن',
          },
          {
            url: 'https://www.drweb.de/vonovia-balkonkraftwerk-speicher-verbot/',
            title: 'drweb.de — Vonovia وتخزين الطاقة في منظومات الشرفة (17 يوليو 2026)',
            description: 'تقرير عن الإرشادات الفنية لشركة Vonovia التي تحظر التخزين والتقييم المختلف عليه',
          },
          {
            url: 'https://energy.ec.europa.eu/topics/energy-efficiency/energy-efficient-buildings/energy-performance-buildings-directive_en',
            title: 'المفوضية الأوروبية — توجيه الأداء الطاقي للمباني',
            description: 'مهلة النقل 29 مايو 2026؛ الطاقة الشمسية كقاعدة في المباني الجديدة وبعض المباني القائمة غير السكنية',
          },
          {
            url: 'https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/gesetze-und-normen-fuer-steckersolar-was-gilt-was-gilt-noch-nicht-90740',
            title: 'Verbraucherzentrale — القوانين والمعايير الخاصة بالطاقة الشمسية القابلة للتوصيل بالمقبس',
            description: 'التسجيل في Marktstammdatenregister، وحدّا 800 W و2,000 W',
          },
          {
            url: 'https://www.dke.de/de/arbeitsfelder/energy/normenhinweise/faq-zur-dinvdev012695',
            title: 'DKE — الأسئلة الشائعة حول DIN VDE V 0126-95',
            description: 'حدود معيار المنتج: 800 VA، و960 W مع مقبس عادي، و2,000 Wp مع مقبس طاقة خاص',
          },
          {
            url: 'https://www.duh.de/presse/pressemitteilungen/pressemitteilung/deutsche-umwelthilfe-verklagt-vonovia-rechtswidrige-huerden-fuer-balkonkraftwerke-stoppen/',
            title: 'Deutsche Umwelthilfe — بيان صحفي بتاريخ 17 سبتمبر 2026',
            description: 'دعوى لوقف الممارسة ضد اتفاقية الإذن لدى Vonovia أمام Oberlandesgericht Hamm؛ ووصف DUH لشروط Vonovia',
          },
          {
            url: 'https://vdiv.de/news-details/gerichte-staerken-anspruch-auf-balkonkraftwerke-vermieter-muessen-zustimmen',
            title: 'VDIV — المحاكم تعزز الحق في الطاقة الشمسية للشرفة (20 يناير 2026)',
            description: 'ملخص حكم Amtsgericht Hamburg-Wandsbek (Az. 714 C 160/25) والشروط التي يجوز للمؤجّرين فرضها',
          },
          {
            url: 'https://www.haufe.de/immobilien/wirtschaft-politik/balkonkraftwerk-rechtsfaelle-fuer-mieter-und-vermieter_84342_603696.html',
            title: 'Haufe — Streit um Balkonkraftwerke vor Gericht',
            description: 'نظرة على الاجتهاد القضائي: Amtsgericht Köln وAmtsgericht Hamburg-Wandsbek وحكم BGH رقم V ZR 29/24 بشأن جماعات الملّاك',
          },
          {
            url: 'https://www.cleanthinking.de/?p=1074097',
            title: 'Cleanthinking — المستأجرون والملّاك والطاقة الشمسية للشرفة (18 أكتوبر 2026)',
            description: 'نظرة على قانون 2024 والاجتهاد القضائي والمسائل المفتوحة مثل التأمين النقدي',
          },
          {
            url: 'https://www.buhl.de/vermieter-web/?p=18171',
            title: 'Vermieter-Web — موافقة المؤجّر على الطاقة الشمسية للشرفة (23 أكتوبر 2026)',
            description: 'تقرير عن حكم Amtsgericht Dresden الصادر في 18 مايو 2026 (Az. 143 C 1125/25)',
          },
          {
            url: 'https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2026/2026226.html',
            title: 'المحكمة الاتحادية العدلية — البيان الصحفي رقم 226/2026 (25 نوفمبر 2026)',
            description: 'الحكم VIII ZR 248/25: تعاونية إسكان، حق المستأجر بموجب § 554 BGB، مظهر منظومة قابلة للتوصيل بالمقبس',
          },
          {
            url: 'https://recht.bund.de/bgbl/1/2024/306/VO.html',
            title: 'Bundesgesetzblatt 2024 I رقم 306',
            description: 'نشر قانون 10 أكتوبر 2024 (نُشر في 16 أكتوبر 2024)',
          },
          {
            url: 'https://www.gesetze-im-internet.de/woeigg/__44.html',
            title: '§ 44 WEG — Gesetze im Internet',
            description: 'نص القانون: للمحكمة أن تتخذ قرارًا لازمًا لم يُتخذ (الفقرة 1، الجملة 2)',
          },
          {
            url: 'https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/ErneuerbareEnergien/Solaranlagen/Balkon_table.html',
            title: 'Bundesnetzagentur — الأسئلة الشائعة عن طاقة الشرفة الشمسية (إصدار 21 فبراير 2025)',
            description: 'التسجيل في Marktstammdatenregister، دون إخطار مشغّل الشبكة، أعلى قدرة قابلة للضبط للعاكس',
          },
          {
            url: 'https://www.immowelt.de/ratgeber/news/balkonkraftwerk-2026-was-bei-vermieter-schuko-stecker-und-800-watt-gilt',
            title: 'Immowelt — دليل طاقة الشرفة الشمسية والمؤجّر (حُدّث في 27 أغسطس 2026)',
            description: 'مستندات الطلب المعتادة وطريقة مخاطبة المؤجّر',
          },
          {
            url: 'https://www.pv-magazine.de/2026/12/10/bundestag-stimmt-eeg-novelle-und-netzanschlusspaket-zu/',
            title: 'pv magazine — البوندستاغ يقر تعديل EEG (10 ديسمبر 2026)',
            description: 'تقرير عن التصويت على تعديل EEG وحزمة الربط بالشبكة',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يستطيع المؤجّر في ألمانيا رفض الطاقة الشمسية للشرفة؟',
            a: 'ليس دون سبب وجيه. منذ 17 أكتوبر 2024 يمنح § 554 (1) BGB المستأجرين حقًا في إجراءات تخدم توليد الكهرباء بأجهزة شمسية قابلة للتوصيل بالمقبس. ولا يسقط الحق إلا إذا كان الإجراء غير معقول للمؤجّر حتى بعد موازنته بمصالح المستأجر. هذه معلومات عامة وليست استشارة قانونية.',
          },
          {
            q: 'هل يحتاج ملّاك الوحدات إلى قرار من الجمعية؟',
            a: 'يمنح § 20 (2) رقم 5 WEG كل مالك حقًا في إجراء تعديلات إنشائية مناسبة للأجهزة الشمسية القابلة للتوصيل بالمقبس، وتقرر الجماعة تنفيذها ضمن الإدارة الرشيدة. وتفيد Haufe وCleanthinking بأن المحكمة الاتحادية العدلية (V ZR 29/24، 18 يوليو 2025) سمحت لجماعة ملّاك بطلب إزالة منظومة ظاهرة بوضوح رُكّبت دون قرار. لم تقرأ PromptQuorum الحكم كاملًا، لذا اسأل مدير العقار واطلب قرارًا قبل التركيب.',
          },
          {
            q: 'هل تدير شركات العقارات الألمانية الكبرى برامج للطاقة الشمسية للشرفة؟',
            a: 'لم تعثر PromptQuorum على مصدر أولي للتقارير التي تفيد بأن كبار المؤجّرين في ألمانيا ينفذون برامج بأهداف مجمّعة تتجاوز 50,000 جهاز قابل للتوصيل بالمقبس. تعامل مع هذه الأرقام على أنها غير مؤكدة. وبحسب DUH، التي ينقلها VDIV، وافقت Vonovia دون تحفظ على تركيب مستأجر في آخن في يناير 2026 بعد دعوى دعمتها Deutsche Umwelthilfe.',
          },
          {
            q: 'هل تُلزم توجيهات الاتحاد الأوروبي للمباني المؤجّرين بتركيب الطاقة الشمسية للشرفة؟',
            a: 'لا. تجعل EPBD المعاد صياغتها (التوجيه (EU) 2024/1275) تركيب الطاقة الشمسية القاعدة في المباني الجديدة، التي يجب أن تكون مهيأة للطاقة الشمسية أيضًا، وتطبّقه تدريجيًا في بعض المباني القائمة غير السكنية. ولا تفرض أجهزة شمسية قابلة للتوصيل بالمقبس في المساكن المؤجرة القائمة.',
          },
          {
            q: 'هل يستطيع المؤجّر منع البطارية مع منظومة الشرفة الخاصة بي؟',
            a: 'هذا موضع خلاف. ذكر تقرير نشره drweb.de في 17 يوليو 2026، نقلًا عن inside digital، أن الإرشادات الفنية لشركة Vonovia تحظر تخزين البطاريات على منشآت الشرفات لأسباب تتعلق بالحماية من الحريق، وأفاد بأن Vonovia أكدت صحة الوثيقة؛ وترى Deutsche Umwelthilfe وVerbraucherzentrale NRW أن الحظر الشامل إشكالي. ووفق التقرير نفسه، تشير Vonovia أيضًا إلى مسائل التأمين وحماية هيكل المبنى، وتصف الإرشادات بأنها مدقّقة ومتوافقة مع القانون. وهل يشمل § 554 BGB التخزين محل جدل. اسأل كتابيًا واستشر مختصًا؛ وهذه ليست استشارة قانونية.',
          },
          {
            q: 'ما الحدود المطبقة على الجهاز الشمسي القابل للتوصيل بالمقبس في ألمانيا؟',
            a: 'يشمل الربط المبسّط في المادة 8 (5a) من EEG خرج عاكس حتى 800 VA وقدرة ألواح مركّبة حتى 2 kW. ويسمح معيار المنتج DIN VDE V 0126-95 بما يصل إلى 960 W من الألواح مع مقبس منزلي عادي، وما يصل إلى 2,000 Wp مع مقبس طاقة خاص يركّبه كهربائي. ولا يغطي المعيار الأجهزة المزوّدة بتخزين.',
          },
          {
            q: 'ما الشروط التي يجوز للمؤجّر فرضها على الطاقة الشمسية للشرفة؟',
            a: 'تلخّص VDIV، وهي جمعية قطاعية لمديري العقارات، الشروط الجائزة عمومًا في: إثبات تأمين المسؤولية المدنية الخاص، ومكونات مطابقة للمعيار، وتركيب سليم، والتسجيل في Marktstammdatenregister، والإزالة عند الانتقال. ورفضت Amtsgericht Hamburg-Wandsbek (2 ديسمبر 2025، Az. 714 C 160/25؛ أُفيد بأنه لم يصبح نهائيًا) رفضًا شاملًا استند إلى مخاطر مسؤولية غامضة. ووفق Cleanthinking لم تبتّ أي محكمة في جواز مطالبة المؤجّر بتأمين نقدي. هذه معلومات عامة وليست استشارة قانونية.',
          },
          {
            q: 'هل أصدرت المحاكم الألمانية أحكامًا في نزاعات الطاقة الشمسية للشرفة؟',
            a: 'نعم، في معظمها على مستوى المحاكم المحلية، والصورة متباينة. فقد انحازت Amtsgericht Hamburg-Wandsbek إلى مستأجر في مواجهة مخاوف مسؤولية غامضة، بينما انحازت Amtsgericht Köln (13 ديسمبر 2024، Az. 208 C 460/23) وAmtsgericht Dresden (18 مايو 2026، Az. 143 C 1125/25) إلى المؤجّرين حين كان التركيب يشكل خطرًا على السلامة. ودعوى DUH لوقف الممارسة ضد اتفاقية الإذن لدى Vonovia قيد النظر أمام Oberlandesgericht Hamm. راجع الأحكام كاملة قبل الاعتماد على أي منها. وفي 25 نوفمبر 2026 قضت المحكمة الاتحادية العدلية (VIII ZR 248/25) في قضية تعاونية إسكان بأن تغيّر المظهر وحده لا يبرر الإزالة.',
          },
          {
            q: 'هل يمكن لتعاونية إسكان أن تطلب إزالة منظومة الشرفة بسبب مظهرها وحده؟',
            a: 'ليس بسبب المظهر وحده، بحسب المحكمة الاتحادية العدلية. ففي حكم 25 نوفمبر 2026 (VIII ZR 248/25)، كما يصفه البيان الصحفي رقم 226/2026، لم يبرر تغيّر المظهر وحده الإزالة بموجب § 554 BGB؛ ويُقدَّر ذلك في كل حالة على حدة. وفي تلك القضية كان المستأجر قد ركّب المنظومة في الخارج مع أن التعاونية سمحت بالتركيب أسفل حاجز الشرفة فقط؛ ومع ذلك رأت المحكمة أن طلب الإزالة ممنوع. ووفق ما عرضته التعاونية، لم يغيّر قرار صادر عن جمعيتها ضد التركيبات الخارجية ذلك. قرأت PromptQuorum البيان الصحفي ولم تقرأ الحكم كاملًا. هذه معلومات عامة وليست استشارة قانونية.',
          },
          {
            q: 'ماذا يمكن لملّاك الوحدات فعله إذا رفضت الجماعة؟',
            a: 'بحسب نص القانون (قُرئ في 22 ديسمبر 2026)، يتيح § 44 (1) الجملة 2 WEG للمحكمة أن تتخذ قرارًا لازمًا لم تتخذه الجماعة. وهل يناسب هذا المسار حالة بعينها مسألة قانونية؛ كما تفيد Haufe وCleanthinking بحكم BGH رقم V ZR 29/24 بشأن التركيب دون قرار، لذا اسأل مدير العقار أولًا. هذه معلومات عامة وليست استشارة قانونية.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[ما هي الطاقة الشمسية للشرفة؟](/ar/balcony-solar/what-is-balcony-solar) — يتضمن الأسئلة الشائعة حول إذن المؤجّر وجمعية الملّاك',
          '[Balkonkraftwerk: قواعد الطاقة الشمسية للشرفة في ألمانيا](/ar/balcony-solar/balkonkraftwerk-germany-rules) — التسجيل والحدود والإطار التنظيمي الألماني',
          '[بطاريات الطاقة الشمسية للشرفة في 2027: هل تصبح معيارًا؟](/ar/balcony-solar/balcony-solar-battery-storage-standard-2027) — قواعد التخزين التي تصطدم بها إرشادات المؤجّرين',
          '[كيفية تسجيل الطاقة الشمسية للشرفة](/ar/balcony-solar/how-to-register-balcony-solar) — التسجيل خطوة بخطوة',
        ],
      },
    },
  },
  de: {
    theme: 'Balcony Solar Long-Tail',
    heroImage: '/images/balcony-solar-housing-associations-b2b-2027-overview-hero-de.webp',
    title: 'Balkonsolar für Vermieter und Wohnungsgesellschaften 2027',
    seoTitle: 'Balkonsolar für Vermieter und Wohnungsgesellschaften',
    intro: 'In Deutschland haben Mieter und Wohnungseigentümer seit dem 17. Oktober 2024 einen gesetzlichen Anspruch auf Steckersolargeräte. Damit verschiebt sich die Vermieterfrage von „Darf ich?“ zu „Wie und zu welchen Bedingungen?“. Diese Seite erklärt, was das Gesetz sagt, was Vermieter und Eigentümergemeinschaften verlangen dürfen, wie ein großer Vermieter (Vonovia) mit Anfragen umgeht und was die EU-Gebäuderichtlinie fordert und was nicht. Es sind allgemeine Informationen zu Deutschland, keine Rechtsberatung.',
    metaDescription: 'Seit Oktober 2024 haben Mieter und Eigentümer Anspruch auf ein Steckersolargerät. Was Vermieter verlangen dürfen, was Gerichte sagen und was die EPBD sagt.',
    publishDate: '2026-07-18',
    dateModified: '2026-12-22',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    audience: 'Vermieter, Immobilienverwalter, Wohnungsgesellschaften und Mieter in Deutschland, die Steckersolar bewerten',
    primaryTerm: 'Balkonsolar für Vermieter und Wohnungsgesellschaften',
    targetKeywords: [
      'balkonsolar vermieter',
      'balkonkraftwerk vermieter zustimmung',
      'balkonkraftwerk mieter recht',
    ],
    leadAnswerBlock: '**Seit dem 17. Oktober 2024 können Mieter in Deutschland nach § 554 BGB die Zustimmung des Vermieters zu einem Steckersolargerät verlangen, Wohnungseigentümer nach § 20 Abs. 2 Nr. 5 WEG. Laut Pressemitteilung entschied der Bundesgerichtshof am 25. November 2026, dass die Optik allein keinen Rückbau durch eine Genossenschaft rechtfertigt.**',
    quickAnswerTop: {
      de: {
        question: 'Kann ein Vermieter oder eine Wohnungsgesellschaft in Deutschland Balkonsolar verweigern?',
        answer: 'Nicht ohne triftigen Grund. Seit dem 17. Oktober 2024 erfassen § 554 BGB (Mieter) und § 20 Abs. 2 Nr. 5 WEG (Wohnungseigentümer) Steckersolargeräte. Ein Mieter kann die Zustimmung verlangen, es sei denn, die Maßnahme ist dem Vermieter auch unter Würdigung der Interessen des Mieters nicht zumutbar. Vermieter und Eigentümergemeinschaften dürfen weiterhin Vorgaben zur Anbringung machen, aber nicht so streng, dass das Recht ausgehöhlt wird. Ob der Anspruch auch Batteriespeicher umfasst, ist umstritten.',
        bullets: [
          'Mieter: § 554 Abs. 1 BGB; Wohnungseigentümer: § 20 Abs. 2 Nr. 5 WEG; beides in Kraft seit dem 17. Oktober 2024',
          'Eine Verweigerung setzt voraus, dass die Maßnahme dem Vermieter auch unter Würdigung der Interessen des Mieters nicht zumutbar ist; diese Seite trifft keine Aussage zu einem Einzelfall',
          'Vermieter und Eigentümergemeinschaften können Regeln zur Anbringung aufstellen; laut Haufe dürfen solche Vorgaben nicht überzogen sein',
          'Der Bundesgerichtshof (VIII ZR 248/25, 25. November 2026) entschied in einem Genossenschaftsfall, dass eine veränderte Optik allein keinen Rückbau rechtfertigt; maßgeblich ist der Einzelfall (BGH-Pressemitteilung Nr. 226/2026)',
          'Vonovia stimmte im Januar 2026 nach einer von der Deutschen Umwelthilfe unterstützten Klage der Installation bei einem Aachener Mieter vorbehaltlos zu. Ein Bericht von drweb.de vom 17. Juli 2026 zitiert unter Berufung auf inside digital die technische Richtlinie von Vonovia mit einem Verbot von Batteriespeichern an Balkonanlagen aus Brandschutzgründen und gibt an, Vonovia habe die Echtheit des Dokuments bestätigt; die Deutsche Umwelthilfe und die Verbraucherzentrale NRW halten ein pauschales Verbot für problematisch. Laut demselben Bericht nennt Vonovia außerdem Versicherungsfragen und den Schutz der Bausubstanz und bezeichnet die Richtlinie als geprüft und gesetzeskonform',
          'Die EPBD (Richtlinie (EU) 2024/1275) macht Solaranlagen zur Norm für Neubauten und bestimmte bestehende Nichtwohngebäude; Vermieter müssen kein Steckersolar installieren',
          'Die Rechtsprechung ist dünn und stammt überwiegend von Amtsgerichten: Vage Haftungsbedenken wurden zurückgewiesen (Amtsgericht Hamburg-Wandsbek, Dezember 2025), Vermieter obsiegten aber bei unsicherer Installation (Amtsgericht Köln, Amtsgericht Dresden). Die DUH hat beim Oberlandesgericht Hamm eine Unterlassungsklage gegen die Gestattungsvereinbarung von Vonovia erhoben (angekündigt am 17. September 2026; kein Urteil berichtet)',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Das Wichtigste auf einen Blick', anchor: '#key-takeaways', },
      { label: 'Was das deutsche Recht Mietern und Eigentümern gibt', anchor: '#legal-claim', },
      { label: 'Warum die EU-Gebäuderichtlinie kein Steckersolar vorschreibt', anchor: '#regulatory-driver', },
      { label: 'Wie große Vermieter mit Anfragen umgehen', anchor: '#landlord-practice', },
      { label: 'Was Gerichte und Rechtsprechung bisher sagen', anchor: '#court-practice', },
      { label: 'Was Vermieter und Eigentümergemeinschaften verlangen dürfen und was Mieter tun sollten', anchor: '#landlord-rules', },
      { label: 'Der Kanal der Sammelbeschaffung', anchor: '#b2b-channel', },
      { label: 'Quellen', anchor: '#sources', },
      { label: 'Häufig gestellte Fragen', anchor: '#faq', },
      { label: 'Weiterführende Artikel', anchor: '#related-reading', },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Seit dem 17. Oktober 2024 gibt § 554 Abs. 1 BGB Mietern und § 20 Abs. 2 Nr. 5 WEG Wohnungseigentümern einen Anspruch auf Maßnahmen, die der Stromerzeugung durch Steckersolargeräte dienen.',
          'Der Anspruch des Mieters scheitert nur, wenn die Maßnahme dem Vermieter auch unter Würdigung der Interessen des Mieters nicht zugemutet werden kann (§ 554 BGB). Abweichende Vereinbarungen zum Nachteil des Mieters sind unwirksam.',
          'Vermieter und Eigentümergemeinschaften behalten ein Mitspracherecht bei der Anbringung, die Vorgaben dürfen aber nicht überzogen sein. Der Gesetzestext sagt nicht, ob ein Gemeinschaftsbeschluss formal erforderlich ist; Berichte über ein Urteil des Bundesgerichtshofs (BGH) vom Juli 2025 legen nahe, dass eine deutlich sichtbare Anlage ohne Beschluss zurückgebaut werden muss. Fragen Sie daher Ihre Verwaltung und beantragen Sie vor der Installation einen Beschluss.',
          'Am 25. November 2026 entschied der Bundesgerichtshof (VIII ZR 248/25) in einem Genossenschaftsfall, dass ein Mieter mit Anspruch aus § 554 BGB nicht allein deshalb zum Rückbau einer Steckersolaranlage gezwungen werden kann, weil sie anders aussieht als von der Genossenschaft erlaubt; maßgeblich ist der Einzelfall. PromptQuorum hat die Pressemitteilung gelesen, nicht das vollständige Urteil.',
          'Vonovia stimmte im Januar 2026 der Installation eines Aachener Mieters vorbehaltlos zu. Ein Bericht von drweb.de vom 17. Juli 2026 zitiert unter Berufung auf inside digital die technische Richtlinie von Vonovia mit einem Verbot von Batteriespeichern an Balkonanlagen aus Brandschutzgründen und gibt an, Vonovia habe die Echtheit des Dokuments bestätigt; die Deutsche Umwelthilfe und die Verbraucherzentrale NRW halten ein pauschales Verbot für problematisch. Laut demselben Bericht nennt Vonovia außerdem Versicherungsfragen und den Schutz der Bausubstanz und bezeichnet die Richtlinie als geprüft und gesetzeskonform.',
          'Die EU-Gebäuderichtlinie verpflichtet Vermieter nicht zu Steckersolar, und für Berichte über Vermieterprogramme mit mehr als 50.000 Einheiten hat PromptQuorum keine Primärquelle gefunden.',
          'Die Rechtsprechung ist dünn und stammt überwiegend von Amtsgerichten: Ein Gericht wies vage Haftungsbedenken zurück (Amtsgericht Hamburg-Wandsbek, Dezember 2025), andere gaben Vermietern recht, wenn die Installation unsicher war (Amtsgericht Köln, Amtsgericht Dresden). Am 17. September 2026 kündigte die DUH beim Oberlandesgericht Hamm eine Unterlassungsklage gegen die Gestattungsvereinbarung von Vonovia an; ein Urteil war nicht berichtet.',
        ],
      },
      legalClaim: {
        id: 'legal-claim',
        title: 'Was das deutsche Recht Mietern und Eigentümern gibt',
        content: [
          '**Seit dem 17. Oktober 2024 zählt das deutsche Recht Steckersolargeräte zu den Maßnahmen, die Mieter und Wohnungseigentümer verlangen können.** § 554 Abs. 1 BGB erlaubt es Mietern, vom Vermieter die Gestattung baulicher Veränderungen zu verlangen, die der Stromerzeugung durch Steckersolargeräte dienen, neben Barrierefreiheit, Laden elektrisch betriebener Fahrzeuge und Einbruchsschutz. Der Anspruch scheitert, wenn die Veränderung dem Vermieter auch unter Würdigung der Interessen des Mieters nicht zugemutet werden kann. Nach § 554 Abs. 2 BGB sind abweichende Vereinbarungen zum Nachteil des Mieters unwirksam. Der Mieter kann sich zu einer besonderen Sicherheitsleistung bereit erklären, wobei § 551 Abs. 3 BGB entsprechend gilt. Das Gesetz wurde im Bundesgesetzblatt 2024 I Nr. 306 vom 16. Oktober 2024 verkündet und trat laut Haufe und Cleanthinking am 17. Oktober 2024 in Kraft.',
          '**§ 20 Abs. 2 Nr. 5 WEG gibt jedem Wohnungseigentümer einen Anspruch gleicher Art.** Über die Durchführung entscheidet die Gemeinschaft im Rahmen ordnungsmäßiger Verwaltung. Haufe weist darauf hin, dass die Zustimmung nicht mehr ohne triftigen Grund verweigert werden kann, dass Eigentümer und Vermieter bei der Art der Anbringung mitreden dürfen und dass die Vorgaben nicht überzogen sein dürfen. Der Gesetzestext sagt nicht, ob ein Beschluss formal noch erforderlich ist; Haufe und Cleanthinking berichten, dass der Bundesgerichtshof (BGH, 18. Juli 2025, V ZR 29/24) einer Gemeinschaft erlaubte, den Rückbau einer deutlich sichtbaren Steckersolaranlage zu verlangen, die ohne Beschluss installiert worden war. PromptQuorum hat die vollständige Entscheidung nicht gelesen und hat keine Primärquelle dazu, welche Rechtslage galt; fragen Sie daher Ihre Verwaltung und beantragen Sie vor der Installation einen Beschluss. Nach § 44 Abs. 1 Satz 2 WEG kann ein Gericht einen erforderlichen, aber nicht gefassten Beschluss selbst fassen. PromptQuorum hat § 554 BGB, § 20 WEG und § 44 WEG am 22. Dezember 2026 auf gesetze-im-internet.de gelesen.',
        ],
      },
      regulatoryDriver: {
        id: 'regulatory-driver',
        title: 'Warum die EU-Gebäuderichtlinie kein Steckersolar vorschreibt',
        content: [
          '**Die EU-Gebäuderichtlinie verpflichtet Vermieter nicht, Balkonsolar zu installieren.** Die neugefasste Gebäudeenergieeffizienz-Richtlinie (EU) 2024/1275 trat am 28. Mai 2024 in Kraft, mit einer nationalen Umsetzungsfrist bis zum 29. Mai 2026. Die Europäische Kommission beschreibt die Installation von Solarenergie als künftige Norm für Neubauten, die zudem solarbereit sein müssen, und als schrittweise Einführung bei bestimmten bestehenden Nichtwohngebäuden, wo es sinnvoll ist. Keine der beiden Kategorien ist ein Steckersolargerät auf dem Balkon einer bestehenden Mietwohnung.',
          'Für Berichte, große deutsche Vermieter betrieben Programme mit gemeinsamen Zielen von über 50.000 Steckersolargeräten, oder für „entstehende“ institutionelle Programme in den Niederlanden, Österreich und Frankreich hat PromptQuorum keine Primärquelle gefunden. Behandeln Sie solche Zahlen als unbestätigt.',
        ],
      },
      landlordPractice: {
        id: 'landlord-practice',
        title: 'Wie große Vermieter mit Anfragen umgehen',
        content: [
          '**Große Vermieter entscheiden im Einzelfall, und die Praxis ist umstritten.** Im Januar 2026 stimmte Vonovia nach einer von der Deutschen Umwelthilfe (DUH) unterstützten Klage dem Balkonkraftwerk eines Aachener Mieters „vorbehaltlos“ zu; laut DUH hatte Vonovia zuvor Windlastberechnungen, statische Nachweise und die Einhaltung einer Norm für vertikale Verglasung verlangt. Die DUH fordert, dass Vonovia seine Montageregeln überarbeitet.',
          '**Ein Bericht von drweb.de vom 17. Juli 2026 zitiert unter Berufung auf inside digital die technische Richtlinie von Vonovia mit einem Verbot von Batteriespeichern an Balkonanlagen aus Brandschutzgründen und gibt an, Vonovia habe die Echtheit des Dokuments bestätigt; die Deutsche Umwelthilfe und die Verbraucherzentrale NRW halten ein pauschales Verbot für problematisch. Laut demselben Bericht nennt Vonovia außerdem Versicherungsfragen und den Schutz der Bausubstanz und bezeichnet die Richtlinie als geprüft und gesetzeskonform.** Das sind von Dritten berichtete Positionen, keine Gerichtsurteile zu Speichern; zu den Speicherregeln siehe [Batteriespeicher für Balkonkraftwerke 2027](/de/balcony-solar/balcony-solar-battery-storage-standard-2027).',
          '**Am 17. September 2026 gab die DUH bekannt, beim Oberlandesgericht Hamm eine Unterlassungsklage gegen die Gestattungsvereinbarung von Vonovia erhoben zu haben; zu diesem Zeitpunkt war kein Urteil berichtet.** Laut DUH müssen Mieter mit Außensteckdose die Vereinbarung unterschreiben und eine Vor-Ort-Prüfung dulden, die Kosten festgestellter Mängel tragen und Vonovia von der Haftung freistellen; Bohren und Kabelführung im Innenraum sind für Mieter ohne Außensteckdose grundsätzlich nicht gestattet. Das sind Darstellungen der DUH zu den Vonovia-Bedingungen; PromptQuorum hat keine Stellungnahme von Vonovia zur Klage gefunden.',
        ],
      },
      courtPractice: {
        id: 'court-practice',
        title: 'Was Gerichte und Rechtsprechung bisher sagen',
        content: [
          '**Am 25. November 2026 entschied der Bundesgerichtshof (BGH, VIII ZR 248/25), dass eine Wohnungsgenossenschaft einen Mieter nicht allein deshalb zum Rückbau einer Steckersolaranlage zwingen kann, weil sie anders aussieht als von der Genossenschaft erlaubt.** Laut BGH-Pressemitteilung Nr. 226/2026 hatte die Genossenschaft der Montage unterhalb der Balkonbrüstung ohne optische Beeinträchtigung zugestimmt, der Mieter montierte die Anlage außen; das Amtsgericht Riesa (27. September 2024, Az. 6 C 227/24) gab der Genossenschaft recht, das Landgericht Dresden (5. August 2025, Az. 4 S 301/24) hob das Urteil auf, und der BGH wies die Revision der Genossenschaft zurück. Nach der Pressemitteilung steht dem Rückbauverlangen § 242 BGB entgegen, weil der Mieter einen Anspruch aus § 554 Abs. 1 Satz 1 BGB hat; eine bloße optische Veränderung ist nicht ohne Weiteres unzumutbar und wird im Einzelfall beurteilt, und weder die Sorge vor einem „Flickenteppich“ noch eine abstrakte Blendgefahr genügten. Auch Genossenschaftsmieter können sich grundsätzlich auf § 554 BGB berufen; ein nach Vortrag der Genossenschaft gefasster Beschluss der Vertreterversammlung gegen Außenanlagen änderte hier nichts, und Ausnahmefälle ließ der BGH offen. PromptQuorum hat die Pressemitteilung am 22. Dezember 2026 gelesen, nicht das vollständige Urteil; prüfen Sie die schriftlichen Gründe, bevor Sie sich auf Einzelheiten verlassen.',
          '**In den bisher berichteten Fällen akzeptierten Gerichte Vorgaben zur Art der Installation und wiesen eine pauschale Verweigerung zurück; die Rechtsprechung ist dünn und stammt überwiegend von Amtsgerichten.** Das Amtsgericht Hamburg-Wandsbek (2. Dezember 2025, Az. 714 C 160/25) entschied, dass vage Haftungs- oder Optikbedenken keinen Rückbauanspruch begründen, und erlaubte laut Cleanthinking unter Verweis auf die neue Produktnorm den Anschluss an eine normale Außensteckdose. Haufe und der VDIV berichteten das Urteil als noch nicht rechtskräftig.',
          '**Gerichte haben auch zugunsten von Vermietern entschieden, wenn die Installation unsicher war.** Das Amtsgericht Köln (13. Dezember 2024, Az. 208 C 460/23) verpflichtete einen Mieter, zwei ohne Zustimmung außen am Balkongeländer aufgehängte Module wegen der Gefahr bei Unwettern zu entfernen; laut Cleanthinking (18. Oktober 2026) ist die Berufung beim Landgericht Köln anhängig. Das Amtsgericht Dresden (18. Mai 2026, Az. 143 C 1125/25) wies die Klage eines Mieters ab, dessen zwei Module über das Geländer ragten und einen Spalt von etwa 4 cm ließen, in dem laut Vermieter Kinder stecken bleiben könnten; das Gericht folgte dem, so Vermieter-Web (23. Oktober 2026).',
          '**Der VDIV, ein Branchenverband der Immobilienverwalter, fasst die Bedingungen, die ein Vermieter grundsätzlich stellen darf, so zusammen:** Nachweis einer privaten Haftpflichtversicherung, normgerechte Komponenten, fachgerechte Installation, Anmeldung im Marktstammdatenregister und Rückbau beim Auszug. Ob ein Vermieter eine Kaution verlangen darf, hat laut Cleanthinking noch kein Gericht entschieden. Das sind Sekundärberichte, keine Rechtsberatung; prüfen Sie die vollständigen Urteile, bevor Sie sich auf eines verlassen.',
        ],
      },
      landlordRules: {
        id: 'landlord-rules',
        title: 'Was Vermieter und Eigentümergemeinschaften verlangen dürfen und was Mieter tun sollten',
        content: [
          '**Regeln zur Art der Anbringung sind zulässig, Regeln, die den Anspruch aushöhlen, nicht.** Das Gerät selbst ist durch Gesetz und Produktnorm begrenzt: Die vereinfachte Regelung in § 8 Abs. 5a EEG gilt bis 800 VA Wechselrichterleistung und 2 kW installierte Modulleistung, die Produktnorm DIN VDE V 0126-95 erlaubt mit normalem Haushaltsstecker bis zu 960 W Modulleistung und mit einem speziellen Energiestecker, den ein Elektriker installiert, bis zu 2.000 Wp. Der Betreiber meldet das Gerät selbst im Marktstammdatenregister an (fünf technische Angaben); seit dem Solarpaket I (Mai 2024) muss der Netzbetreiber nicht mehr direkt informiert werden.',
          '**Für Mieter heißt das praktisch: schriftlich anfragen, das Gerät und die Befestigungsart benennen, anbieten, sich an angemessene Montageregeln zu halten, und die Antwort aufbewahren.** Wird die Zustimmung ohne Begründung verweigert, können Verbraucherzentralen und Mietervereine helfen. Dies sind allgemeine Informationen, keine Rechtsberatung.',
          '**Die Bedingungen, die der VDIV als grundsätzlich zulässig aufführt, sind eng und konkret:** Nachweis einer privaten Haftpflichtversicherung, normgerechte Komponenten, fachgerechte Installation, Anmeldung und Rückbau beim Auszug. Ein echter Sicherheitsmangel kann eine Ablehnung rechtfertigen; die oben berichteten Niederlagen auf Mieterseite betrafen außen aufgehängte oder über das Geländer ragende Module, beschreiben Sie die Befestigungsart in Ihrer Anfrage daher genau. Dies sind allgemeine Informationen, keine Rechtsberatung.',
          '**Was ein Antrag enthalten sollte und wie die Bundesnetzagentur die Leistung zählt.** Der Ratgeber von Immowelt (aktualisiert am 27. August 2026) führt als Anlagen zum Antrag das Datenblatt, eine Zeichnung zum vorgesehenen Montageort und Hinweise zur Befestigung auf und rät, erst nach der Erlaubnis zu installieren; Wohnungseigentümer setzen den Antrag laut Cleanthinking auf die Tagesordnung der Eigentümerversammlung. Die FAQ der Bundesnetzagentur (Stand 21. Februar 2025, am 22. Dezember 2026 gelesen) nennt für die 800-VA-Grenze die höchste einstellbare Wechselrichterleistung als maßgeblich und hält die Registrierung im Marktstammdatenregister weiter für erforderlich. Laut pv magazine (10. Dezember 2026) hat der Bundestag die EEG-Novelle beschlossen; der Bericht nennt den 18. Dezember als möglichen Bundesratstermin, dessen Ausgang PromptQuorum nicht verfolgt hat (der Bericht erwähnt Steckersolar nicht); lesen Sie daher den endgültigen Gesetzestext, bevor Sie sich auf die Werte aus § 8 Abs. 5a EEG verlassen. Das ist allgemeine Information, keine Rechtsberatung.',
        ],
      },
      b2bChannel: {
        id: 'b2b-channel',
        title: 'Der Kanal der Sammelbeschaffung',
        content: [
          '**Grundsätzlich sind Wohnungsgesellschaften für Hersteller und Installateure ein anderer Vertriebskanal als der Endkundenhandel:** Rahmenverträge und Großbestellungen könnten größere und längerfristige Aufträge bedeuten. In den von PromptQuorum gelesenen Quellen ist der Hauptweg in Deutschland jedoch weiterhin die vom Mieter ausgehende Anfrage nach § 554 BGB, und von Vermietern installierte Programme oder Stückzahlen hat PromptQuorum nicht gefunden. Wohnungsgenossenschaften sind ein weiterer Weg: Laut BGH-Pressemitteilung vom 25. November 2026 (VIII ZR 248/25) können sich auch Genossenschaftsmieter grundsätzlich auf § 554 BGB berufen.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        links: [
          {
            url: 'https://www.gesetze-im-internet.de/bgb/__554.html',
            title: '§ 554 BGB – Gesetze im Internet',
            description: 'Gesetzestext: Anspruch des Mieters auf bauliche Veränderungen für Steckersolargeräte, Zumutbarkeitsprüfung, unwirksame abweichende Vereinbarungen',
          },
          {
            url: 'https://www.gesetze-im-internet.de/woeigg/__20.html',
            title: '§ 20 WEG – Gesetze im Internet',
            description: 'Gesetzestext: Anspruch des Wohnungseigentümers auf Maßnahmen für Steckersolargeräte (Absatz 2 Nr. 5)',
          },
          {
            url: 'https://www.haufe.de/immobilien/verwaltung/balkonkraftwerk-das-gilt-fuer-weg-vermieter_258_626800.html',
            title: 'Haufe – Balkonkraftwerke: Das gilt für WEG & Vermieter',
            description: 'Zusammenfassung der Rechtsänderung vom 17. Oktober 2024 und dessen, was Vermieter und Eigentümergemeinschaften verlangen dürfen',
          },
          {
            url: 'https://www.duh.de/presse/pressemitteilungen/pressemitteilung/signalwirkung-fuer-hunderttausende-mieterinnen-und-mieter-vonovia-erlaubt-balkonkraftwerk-nach-recht/',
            title: 'Deutsche Umwelthilfe – Pressemitteilung vom 7. Januar 2026',
            description: 'Vonovia stimmt dem Balkonkraftwerk eines Aachener Mieters vorbehaltlos zu',
          },
          {
            url: 'https://www.drweb.de/vonovia-balkonkraftwerk-speicher-verbot/',
            title: 'drweb.de – Vonovia und Balkonkraftwerk-Speicher (17. Juli 2026)',
            description: 'Bericht über die Vonovia-Richtlinie mit Speicherverbot und die umstrittene Bewertung',
          },
          {
            url: 'https://energy.ec.europa.eu/topics/energy-efficiency/energy-efficient-buildings/energy-performance-buildings-directive_en',
            title: 'Europäische Kommission – Gebäudeenergieeffizienz-Richtlinie',
            description: 'Umsetzungsfrist 29. Mai 2026; Solarenergie als Norm für Neubauten und bestimmte bestehende Nichtwohngebäude',
          },
          {
            url: 'https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/gesetze-und-normen-fuer-steckersolar-was-gilt-was-gilt-noch-nicht-90740',
            title: 'Verbraucherzentrale – Gesetze und Normen für Steckersolar',
            description: 'Anmeldung im Marktstammdatenregister, Grenzen von 800 W und 2.000 W',
          },
          {
            url: 'https://www.dke.de/de/arbeitsfelder/energy/normenhinweise/faq-zur-dinvdev012695',
            title: 'DKE – FAQ zur DIN VDE V 0126-95',
            description: 'Grenzen der Produktnorm: 800 VA, 960 W mit normalem Stecker, 2.000 Wp mit speziellem Energiestecker',
          },
          {
            url: 'https://www.duh.de/presse/pressemitteilungen/pressemitteilung/deutsche-umwelthilfe-verklagt-vonovia-rechtswidrige-huerden-fuer-balkonkraftwerke-stoppen/',
            title: 'Deutsche Umwelthilfe – Pressemitteilung vom 17. September 2026',
            description: 'Unterlassungsklage gegen die Gestattungsvereinbarung von Vonovia beim Oberlandesgericht Hamm; die DUH-Darstellung der Vonovia-Bedingungen',
          },
          {
            url: 'https://vdiv.de/news-details/gerichte-staerken-anspruch-auf-balkonkraftwerke-vermieter-muessen-zustimmen',
            title: 'VDIV – Gerichte stärken Anspruch auf Balkonkraftwerke (20. Januar 2026)',
            description: 'Zusammenfassung des Urteils des Amtsgerichts Hamburg-Wandsbek (Az. 714 C 160/25) und der Bedingungen, die Vermieter stellen dürfen',
          },
          {
            url: 'https://www.haufe.de/immobilien/wirtschaft-politik/balkonkraftwerk-rechtsfaelle-fuer-mieter-und-vermieter_84342_603696.html',
            title: 'Haufe – Streit um Balkonkraftwerke vor Gericht',
            description: 'Rechtsprechungsüberblick: Amtsgericht Köln, Amtsgericht Hamburg-Wandsbek und BGH-Urteil V ZR 29/24 zu Eigentümergemeinschaften',
          },
          {
            url: 'https://www.cleanthinking.de/?p=1074097',
            title: 'Cleanthinking – Mieter, Eigentümer und Balkonkraftwerke (18. Oktober 2026)',
            description: 'Überblick über das Gesetz von 2024, die Rechtsprechung und offene Fragen wie die Kaution',
          },
          {
            url: 'https://www.buhl.de/vermieter-web/?p=18171',
            title: 'Vermieter-Web – Zustimmung des Vermieters zum Balkonkraftwerk (23. Oktober 2026)',
            description: 'Bericht über das Urteil des Amtsgerichts Dresden vom 18. Mai 2026 (Az. 143 C 1125/25)',
          },
          {
            url: 'https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2026/2026226.html',
            title: 'Bundesgerichtshof — Pressemitteilung Nr. 226/2026 (25. November 2026)',
            description: 'Urteil VIII ZR 248/25: Wohnungsgenossenschaft, Mieteranspruch nach § 554 BGB, Optik einer Steckersolaranlage',
          },
          {
            url: 'https://recht.bund.de/bgbl/1/2024/306/VO.html',
            title: 'Bundesgesetzblatt 2024 I Nr. 306',
            description: 'Verkündung des Gesetzes vom 10. Oktober 2024 (veröffentlicht am 16. Oktober 2024)',
          },
          {
            url: 'https://www.gesetze-im-internet.de/woeigg/__44.html',
            title: '§ 44 WEG — Gesetze im Internet',
            description: 'Gesetzestext: Gericht kann einen erforderlichen, nicht gefassten Beschluss fassen (Abs. 1 Satz 2)',
          },
          {
            url: 'https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/ErneuerbareEnergien/Solaranlagen/Balkon_table.html',
            title: 'Bundesnetzagentur — FAQ zu Balkonkraftwerken (Stand 21. Februar 2025)',
            description: 'Marktstammdatenregister-Registrierung, keine Meldung beim Netzbetreiber, höchste einstellbare Wechselrichterleistung',
          },
          {
            url: 'https://www.immowelt.de/ratgeber/news/balkonkraftwerk-2026-was-bei-vermieter-schuko-stecker-und-800-watt-gilt',
            title: 'Immowelt — Ratgeber zu Balkonkraftwerk und Vermieter (aktualisiert am 27. August 2026)',
            description: 'Typische Antragsunterlagen und Vorgehen gegenüber dem Vermieter',
          },
          {
            url: 'https://www.pv-magazine.de/2026/12/10/bundestag-stimmt-eeg-novelle-und-netzanschlusspaket-zu/',
            title: 'pv magazine — Bundestag stimmt EEG-Novelle zu (10. Dezember 2026)',
            description: 'Bericht über die Abstimmung zur EEG-Novelle und zum Netzanschlusspaket',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann ein Vermieter in Deutschland Balkonsolar verweigern?',
            a: 'Nicht ohne triftigen Grund. Seit dem 17. Oktober 2024 gibt § 554 Abs. 1 BGB Mietern einen Anspruch auf Maßnahmen, die der Stromerzeugung durch Steckersolargeräte dienen. Der Anspruch scheitert nur, wenn die Maßnahme dem Vermieter auch unter Würdigung der Interessen des Mieters nicht zumutbar ist. Dies sind allgemeine Informationen, keine Rechtsberatung.',
          },
          {
            q: 'Brauchen Wohnungseigentümer einen Gemeinschaftsbeschluss?',
            a: '§ 20 Abs. 2 Nr. 5 WEG gibt jedem Eigentümer einen Anspruch auf angemessene bauliche Veränderungen für Steckersolargeräte, und die Gemeinschaft entscheidet über die Durchführung im Rahmen ordnungsmäßiger Verwaltung. Haufe und Cleanthinking berichten, dass der Bundesgerichtshof (V ZR 29/24, 18. Juli 2025) einer Gemeinschaft erlaubte, den Rückbau einer deutlich sichtbaren Anlage ohne Beschluss zu verlangen. PromptQuorum hat die vollständige Entscheidung nicht gelesen; fragen Sie Ihre Verwaltung und beantragen Sie vor der Installation einen Beschluss.',
          },
          {
            q: 'Betreiben große deutsche Vermieter Balkonkraftwerk-Programme?',
            a: 'Für Berichte, große deutsche Vermieter betrieben Programme mit gemeinsamen Zielen von über 50.000 Steckersolargeräten, hat PromptQuorum keine Primärquelle gefunden. Behandeln Sie solche Zahlen als unbestätigt. Laut DUH, die der VDIV wiedergibt, stimmte Vonovia im Januar 2026 nach einer von der Deutschen Umwelthilfe unterstützten Klage der Installation bei einem Aachener Mieter vorbehaltlos zu.',
          },
          {
            q: 'Verpflichtet die EU-Gebäuderichtlinie Vermieter zu Balkonsolar?',
            a: 'Nein. Die neugefasste EPBD (Richtlinie (EU) 2024/1275) macht Solaranlagen zur Norm für Neubauten, die zudem solarbereit sein müssen, und führt sie schrittweise bei bestimmten bestehenden Nichtwohngebäuden ein. Steckersolargeräte in bestehenden Mietwohnungen schreibt sie nicht vor.',
          },
          {
            q: 'Kann mein Vermieter eine Batterie an meinem Balkonkraftwerk verbieten?',
            a: 'Das ist umstritten. Ein Bericht von drweb.de vom 17. Juli 2026 zitiert unter Berufung auf inside digital die technische Richtlinie von Vonovia mit einem Verbot von Batteriespeichern an Balkonanlagen aus Brandschutzgründen und gibt an, Vonovia habe die Echtheit des Dokuments bestätigt; die Deutsche Umwelthilfe und die Verbraucherzentrale NRW halten ein pauschales Verbot für problematisch. Laut demselben Bericht nennt Vonovia außerdem Versicherungsfragen und den Schutz der Bausubstanz und bezeichnet die Richtlinie als geprüft und gesetzeskonform. Ob § 554 BGB Speicher erfasst, ist strittig. Fragen Sie schriftlich nach und holen Sie Rat ein; dies ist keine Rechtsberatung.',
          },
          {
            q: 'Welche Grenzen gelten für ein Steckersolargerät in Deutschland?',
            a: 'Die vereinfachte Regelung in § 8 Abs. 5a EEG gilt bis 800 VA Wechselrichterleistung und 2 kW installierte Modulleistung. Die Produktnorm DIN VDE V 0126-95 erlaubt mit normalem Haushaltsstecker bis zu 960 W Modulleistung und mit einem speziellen Energiestecker, den ein Elektriker installiert, bis zu 2.000 Wp. Die Norm deckt Geräte mit Speicher nicht ab.',
          },
          {
            q: 'Welche Bedingungen darf ein Vermieter an ein Balkonkraftwerk knüpfen?',
            a: 'Der VDIV, ein Branchenverband der Immobilienverwalter, nennt als grundsätzlich zulässig: Nachweis einer privaten Haftpflichtversicherung, normgerechte Komponenten, fachgerechte Installation, Anmeldung im Marktstammdatenregister und Rückbau beim Auszug. Das Amtsgericht Hamburg-Wandsbek (2. Dezember 2025, Az. 714 C 160/25; als noch nicht rechtskräftig berichtet) wies eine pauschale Verweigerung mit vagen Haftungsrisiken zurück. Ob ein Vermieter eine Kaution verlangen darf, hat laut Cleanthinking noch kein Gericht entschieden. Dies sind allgemeine Informationen, keine Rechtsberatung.',
          },
          {
            q: 'Haben deutsche Gerichte Streitfälle zu Balkonkraftwerken entschieden?',
            a: 'Ja, überwiegend auf Ebene der Amtsgerichte, und das Bild ist gemischt. Das Amtsgericht Hamburg-Wandsbek gab einem Mieter gegen vage Haftungsbedenken recht, während das Amtsgericht Köln (13. Dezember 2024, Az. 208 C 460/23) und das Amtsgericht Dresden (18. Mai 2026, Az. 143 C 1125/25) den Vermietern recht gaben, wenn die Installation ein Sicherheitsrisiko war. Die Unterlassungsklage der DUH gegen die Gestattungsvereinbarung von Vonovia ist beim Oberlandesgericht Hamm anhängig. Prüfen Sie die vollständigen Urteile, bevor Sie sich auf eines verlassen. Am 25. November 2026 entschied der Bundesgerichtshof (VIII ZR 248/25) in einem Genossenschaftsfall, dass eine veränderte Optik allein keinen Rückbau rechtfertigt.',
          },
          {
            q: 'Kann eine Wohnungsgenossenschaft den Rückbau eines Balkonkraftwerks allein wegen der Optik verlangen?',
            a: 'Nicht allein wegen der Optik, so der Bundesgerichtshof. Im Urteil vom 25. November 2026 (VIII ZR 248/25), wie in der Pressemitteilung Nr. 226/2026 beschrieben, rechtfertigte eine veränderte Optik allein keinen Rückbau nach § 554 BGB; das wird im Einzelfall beurteilt. Im entschiedenen Fall hatte der Mieter die Anlage außen montiert, obwohl die Genossenschaft nur die Montage unterhalb der Balkonbrüstung erlaubt hatte; der BGH hielt das Rückbauverlangen dennoch für ausgeschlossen. Ein nach Vortrag der Genossenschaft gefasster Beschluss der Vertreterversammlung gegen Außenanlagen änderte daran nichts. PromptQuorum hat die Pressemitteilung gelesen, nicht das vollständige Urteil. Das ist allgemeine Information, keine Rechtsberatung.',
          },
          {
            q: 'Was können Wohnungseigentümer tun, wenn die Eigentümergemeinschaft ablehnt?',
            a: 'Laut Gesetzestext (am 22. Dezember 2026 gelesen) erlaubt § 44 Abs. 1 Satz 2 WEG einem Gericht, einen erforderlichen, aber nicht gefassten Beschluss selbst zu fassen. Ob dieser Weg im Einzelfall passt, ist eine Rechtsfrage; Haufe und Cleanthinking berichten außerdem über das BGH-Urteil V ZR 29/24 zu Installationen ohne Beschluss, fragen Sie daher zuerst Ihre Verwaltung. Das ist allgemeine Information, keine Rechtsberatung.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Was ist Balkonsolar?](/de/balcony-solar/what-is-balcony-solar) — mit der FAQ zur Zustimmung von Vermieter und Eigentümergemeinschaft',
          '[Balkonkraftwerk: Die deutschen Regeln](/de/balcony-solar/balkonkraftwerk-germany-rules) — Anmeldung, Grenzen und der deutsche Rechtsrahmen',
          '[Batteriespeicher für Balkonkraftwerke 2027: Wird er zum Standard?](/de/balcony-solar/balcony-solar-battery-storage-standard-2027) — Speicherregeln, auf die Vermieterrichtlinien stoßen',
          '[Balkonkraftwerk anmelden](/de/balcony-solar/how-to-register-balcony-solar) — Anmeldung Schritt für Schritt',
        ],
      },
    },
  },
  es: {
    theme: 'Balcony Solar Long-Tail',
    heroImage: '/images/balcony-solar-housing-associations-b2b-2027-overview-hero-es.webp',
    title: 'Energía solar de balcón para arrendadores y asociaciones de vivienda en 2027',
    seoTitle: 'Solar de balcón: arrendadores y asociaciones de vivienda',
    intro: 'En Alemania, los inquilinos y los copropietarios tienen desde el 17 de octubre de 2024 un derecho legal a los dispositivos solares plug-in («Steckersolargeräte»), lo que desplaza la pregunta del arrendador de «¿puedo?» a «¿cómo y con qué condiciones?». Esta página explica lo que dice la ley, lo que pueden exigir los arrendadores y las comunidades de propietarios, cómo ha gestionado las solicitudes un gran arrendador (Vonovia) y lo que la directiva europea de edificios exige y no exige. Es información general sobre Alemania, no asesoramiento jurídico.',
    metaDescription: 'Desde octubre de 2024, en Alemania inquilinos y copropietarios pueden reclamar un dispositivo solar plug-in. Qué pueden exigir los arrendadores y la EPBD.',
    publishDate: '2026-07-18',
    dateModified: '2026-12-22',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    audience: 'Arrendadores, administradores de propiedades, asociaciones de vivienda e inquilinos en Alemania que evalúan la energía solar plug-in',
    primaryTerm: 'energía solar de balcón para arrendadores y asociaciones de vivienda',
    targetKeywords: [
      'energía solar de balcón propietarios',
      'balkonkraftwerk arrendador consentimiento',
      'energía solar de balcón derechos de inquilinos alemania',
    ],
    leadAnswerBlock: '**Desde octubre de 2024, inquilinos (§ 554 BGB) y copropietarios (§ 20 WEG) en Alemania pueden exigir permiso para instalar solar enchufable. Según su nota de prensa, el Tribunal Supremo Federal sostuvo el 25 de noviembre de 2026 que una cooperativa no puede exigir retirar solo por el aspecto.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede un arrendador o una asociación de vivienda en Alemania negarse al solar de balcón?',
        answer: 'No sin un motivo válido. Desde el 17 de octubre de 2024, el § 554 BGB (inquilinos) y el § 20 apdo. 2 n.º 5 WEG (copropietarios) cubren los dispositivos solares plug-in. Un inquilino puede pedir el consentimiento salvo que la medida sea irrazonable para el arrendador incluso valorando los intereses del inquilino. Los arrendadores y las comunidades pueden fijar requisitos sobre el montaje del dispositivo, pero no tan estrictos que vacíen el derecho. Si el derecho se extiende a las baterías es objeto de debate.',
        bullets: [
          'Inquilinos: § 554 apdo. 1 BGB; copropietarios: § 20 apdo. 2 n.º 5 WEG; ambos en vigor desde el 17 de octubre de 2024',
          'La denegación exige que la medida sea irrazonable para el arrendador incluso valorando los intereses del inquilino; esta página no afirma nada sobre ningún caso concreto',
          'Los arrendadores y las comunidades pueden fijar reglas de montaje; según Haufe, esos requisitos no deben ser excesivos',
          'El Tribunal Supremo Federal (VIII ZR 248/25, 25 de noviembre de 2026) sostuvo, en un caso de cooperativa de vivienda, que un aspecto modificado no justifica por sí solo la retirada; se valora caso por caso (nota de prensa del BGH n.º 226/2026)',
          'Vonovia aceptó sin reservas la instalación de un inquilino de Aquisgrán en enero de 2026 tras una demanda respaldada por la Deutsche Umwelthilfe. Un informe de drweb.de del 17 de julio de 2026, que cita a inside digital, recoge la directriz técnica de Vonovia como una prohibición del almacenamiento con baterías en instalaciones de balcón por motivos de protección contra incendios y señala que Vonovia confirmó la autenticidad del documento; la Deutsche Umwelthilfe y la Verbraucherzentrale NRW consideran problemática una prohibición general. Según el mismo informe, Vonovia alega también cuestiones de seguro y la protección de la estructura del edificio, y califica la directriz de revisada y conforme a la ley',
          'La EPBD (Directiva (UE) 2024/1275) convierte la energía solar en la norma para edificios nuevos y ciertos edificios no residenciales existentes; no obliga a los arrendadores a instalar solar plug-in',
          'La jurisprudencia es escasa y procede sobre todo de juzgados locales: se rechazaron objeciones vagas de responsabilidad (Amtsgericht Hamburg-Wandsbek, diciembre de 2025), pero los arrendadores ganaron cuando la instalación era insegura (Amtsgericht Köln, Amtsgericht Dresden). La DUH presentó ante el Oberlandesgericht Hamm una demanda de cesación contra el acuerdo de autorización de Vonovia (anunciada el 17 de septiembre de 2026; sin sentencia conocida)',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways', },
      { label: 'Lo que la ley alemana da a inquilinos y copropietarios', anchor: '#legal-claim', },
      { label: 'Por qué la directiva europea de edificios no impone el solar plug-in', anchor: '#regulatory-driver', },
      { label: 'Cómo gestionan las solicitudes los grandes arrendadores', anchor: '#landlord-practice', },
      { label: 'Lo que dicen hasta ahora los tribunales y la jurisprudencia', anchor: '#court-practice', },
      { label: 'Qué pueden exigir arrendadores y comunidades, y qué deben hacer los inquilinos', anchor: '#landlord-rules', },
      { label: 'El canal de compras al por mayor', anchor: '#b2b-channel', },
      { label: 'Fuentes', anchor: '#sources', },
      { label: 'Preguntas frecuentes', anchor: '#faq', },
      { label: 'Lecturas relacionadas', anchor: '#related-reading', },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Desde el 17 de octubre de 2024, el § 554 apdo. 1 BGB para inquilinos y el § 20 apdo. 2 n.º 5 WEG para copropietarios dan derecho a medidas destinadas a generar electricidad con dispositivos solares plug-in.',
          'El derecho del inquilino solo decae si la medida es irrazonable para el arrendador incluso valorando los intereses del inquilino (§ 554 BGB). Los acuerdos contrarios en perjuicio del inquilino son nulos.',
          'Los arrendadores y las comunidades de propietarios conservan voz en cómo se monta un equipo, pero los requisitos no pueden ser excesivos. El texto de la ley no dice si se exige formalmente un acuerdo de la comunidad; según informes sobre una sentencia del Tribunal Supremo Federal (BGH) de julio de 2025, una instalación claramente visible sin acuerdo puede ser objeto de una orden de retirada, así que consulta a tu administrador y solicita un acuerdo antes de instalar.',
          'El 25 de noviembre de 2026, el Tribunal Supremo Federal (VIII ZR 248/25) sostuvo, en un caso de cooperativa de vivienda, que un inquilino con derecho según el § 554 BGB no puede ser obligado a retirar una instalación enchufable solo porque se vea distinta de lo que la cooperativa había permitido; se valora caso por caso. PromptQuorum leyó la nota de prensa, no la sentencia completa.',
          'Vonovia aceptó sin reservas la instalación de un inquilino de Aquisgrán en enero de 2026. Un informe de drweb.de del 17 de julio de 2026, que cita a inside digital, recoge la directriz técnica de Vonovia como una prohibición del almacenamiento con baterías en instalaciones de balcón por motivos de protección contra incendios y señala que Vonovia confirmó la autenticidad del documento; la Deutsche Umwelthilfe y la Verbraucherzentrale NRW consideran problemática una prohibición general. Según el mismo informe, Vonovia alega también cuestiones de seguro y la protección de la estructura del edificio, y califica la directriz de revisada y conforme a la ley.',
          'La directiva europea de edificios no obliga a los arrendadores a instalar energía solar enchufable, y PromptQuorum no encontró ninguna fuente primaria sobre los informes de programas de arrendadores con más de 50.000 unidades.',
          'La jurisprudencia es escasa y procede sobre todo de juzgados locales: un tribunal rechazó objeciones vagas de responsabilidad (Amtsgericht Hamburg-Wandsbek, diciembre de 2025), mientras que otros dieron la razón a los arrendadores cuando la instalación era insegura (Amtsgericht Köln, Amtsgericht Dresden). El 17 de septiembre de 2026 la DUH anunció una demanda de cesación contra el acuerdo de autorización estándar de Vonovia ante el Oberlandesgericht Hamm; no se había informado de ninguna sentencia.',
        ],
      },
      legalClaim: {
        id: 'legal-claim',
        title: 'Lo que la ley alemana da a inquilinos y copropietarios',
        content: [
          '**Desde el 17 de octubre de 2024, la ley alemana incluye los dispositivos solares plug-in entre las medidas que inquilinos y copropietarios pueden exigir.** El § 554 apdo. 1 BGB permite al inquilino pedir al arrendador que autorice modificaciones estructurales destinadas a generar electricidad con dispositivos solares plug-in («Steckersolargeräte»), junto con la accesibilidad, la carga de vehículos eléctricos y la protección contra robos. El derecho decae si la modificación es irrazonable para el arrendador incluso valorando los intereses del inquilino. El § 554 apdo. 2 BGB declara nulos los acuerdos contrarios en perjuicio del inquilino. El inquilino puede aceptar prestar una garantía especial, aplicándose por analogía el § 551 apdo. 3 BGB. La ley se promulgó en el Bundesgesetzblatt 2024 I n.º 306 del 16 de octubre de 2024 y, según Haufe y Cleanthinking, entró en vigor el 17 de octubre de 2024.',
          '**§ 20 (2) n.º 5 WEG da a cada copropietario el mismo tipo de derecho.** La comunidad decide sobre la ejecución dentro de una administración adecuada. Haufe señala que el consentimiento ya no puede denegarse sin un motivo fundado, que propietarios y arrendadores conservan voz en cómo se monta el equipo y que los requisitos no pueden ser excesivos. El texto de la ley no dice si sigue siendo formalmente necesario un acuerdo; Haufe y Cleanthinking informan de que el Tribunal Supremo Federal (BGH, 18 de julio de 2025, V ZR 29/24) permitió a una comunidad exigir la retirada de una instalación enchufable claramente visible montada sin acuerdo. PromptQuorum no leyó la sentencia completa y no dispone de una fuente primaria sobre qué versión de la ley se aplicó, así que consulta a tu administrador y solicita un acuerdo antes de instalar. Según el § 44 (1) frase 2 WEG, un tribunal puede adoptar un acuerdo necesario que no se aprobó. PromptQuorum leyó el § 554 BGB, el § 20 WEG y el § 44 WEG en gesetze-im-internet.de el 22 de diciembre de 2026.',
        ],
      },
      regulatoryDriver: {
        id: 'regulatory-driver',
        title: 'Por qué la directiva europea de edificios no impone el solar plug-in',
        content: [
          '**La directiva europea de edificios no obliga a los arrendadores a instalar solar de balcón.** La refundición de la Directiva de eficiencia energética de los edificios (UE) 2024/1275 entró en vigor el 28 de mayo de 2024, con un plazo de transposición nacional hasta el 29 de mayo de 2026. La Comisión Europea describe la instalación de energía solar como la futura norma para los edificios nuevos, que además deben estar preparados para la energía solar, y como un despliegue gradual en ciertos edificios no residenciales existentes donde tenga sentido. Ninguna de esas categorías es un dispositivo plug-in en el balcón de una vivienda de alquiler existente.',
          'PromptQuorum no encontró ninguna fuente primaria sobre los informes de que grandes arrendadores alemanes llevan programas con objetivos conjuntos de más de 50.000 dispositivos plug-in, ni sobre programas institucionales «emergentes» en los Países Bajos, Austria y Francia. Trata estas cifras como no confirmadas.',
        ],
      },
      landlordPractice: {
        id: 'landlord-practice',
        title: 'Cómo gestionan las solicitudes los grandes arrendadores',
        content: [
          '**Los grandes arrendadores deciden caso por caso, y la práctica es discutida.** En enero de 2026, Vonovia aceptó «sin reservas» la instalación de balcón de un inquilino de Aquisgrán tras una demanda apoyada por la Deutsche Umwelthilfe (DUH); según la DUH, Vonovia había exigido cálculos de carga de viento, justificantes estructurales y el cumplimiento de una norma de acristalamiento vertical. La DUH pide que Vonovia revise sus reglas de instalación.',
          '**Un informe de drweb.de del 17 de julio de 2026, que cita a inside digital, recoge la directriz técnica de Vonovia como una prohibición del almacenamiento con baterías en instalaciones de balcón por motivos de protección contra incendios y señala que Vonovia confirmó la autenticidad del documento; la Deutsche Umwelthilfe y la Verbraucherzentrale NRW consideran problemática una prohibición general. Según el mismo informe, Vonovia alega también cuestiones de seguro y la protección de la estructura del edificio, y califica la directriz de revisada y conforme a la ley.** Son posturas recogidas por terceros, no sentencias sobre el almacenamiento; para las reglas de almacenamiento, consulta [Baterías para energía solar de balcón en 2027](/es/balcony-solar/balcony-solar-battery-storage-standard-2027).',
          '**El 17 de septiembre de 2026 la DUH anunció que había presentado ante el Oberlandesgericht Hamm una demanda de cesación contra el acuerdo de autorización estándar de Vonovia («Gestattungsvereinbarung»); en esa fecha no se había informado de ninguna sentencia.** Según la DUH, los inquilinos con toma de corriente exterior deben firmar el acuerdo y aceptar una inspección in situ, asumir los costes de los defectos detectados y eximir a Vonovia de responsabilidad, y para los inquilinos sin toma exterior, en general no se permite taladrar ni pasar cables por el interior. Son descripciones de la DUH sobre las condiciones de Vonovia; PromptQuorum no encontró ninguna declaración de Vonovia sobre la demanda.',
        ],
      },
      courtPractice: {
        id: 'court-practice',
        title: 'Lo que dicen hasta ahora los tribunales y la jurisprudencia',
        content: [
          '**El 25 de noviembre de 2026, el Tribunal Supremo Federal (BGH, VIII ZR 248/25) sostuvo que una cooperativa de vivienda no puede obligar a un inquilino a retirar una instalación enchufable solo porque se vea distinta de lo que la cooperativa había permitido.** Según la nota de prensa del BGH n.º 226/2026, la cooperativa había consentido el montaje bajo el parapeto del balcón sin afectar a la vista y el inquilino montó la instalación en el exterior; el Amtsgericht Riesa (27 de septiembre de 2024, Az. 6 C 227/24) dio la razón a la cooperativa, el Landgericht Dresden (5 de agosto de 2025, Az. 4 S 301/24) revocó la sentencia y el BGH desestimó el recurso de casación de la cooperativa. Según la nota de prensa, la exigencia de retirada choca con el § 242 BGB porque el inquilino tiene un derecho conforme al § 554 (1) frase 1 BGB; un simple cambio de aspecto no es irrazonable por sí solo y se valora caso por caso, y ni el temor a un «mosaico» visual ni un riesgo abstracto de deslumbramiento bastaron. Los inquilinos de cooperativas también pueden, en principio, invocar el § 554 BGB; según lo expuesto por la cooperativa, un acuerdo de su asamblea contra las instalaciones exteriores no cambió nada aquí, y el BGH dejó abiertos los casos excepcionales. PromptQuorum leyó la nota de prensa el 22 de diciembre de 2026, no la sentencia completa; consulta los fundamentos escritos antes de apoyarte en los detalles.',
          '**En los casos conocidos hasta ahora, los tribunales aceptaron condiciones sobre cómo se instala un equipo y rechazaron una negativa general; la jurisprudencia es escasa y procede sobre todo de juzgados locales.** El 2 de diciembre de 2025 el Amtsgericht Hamburg-Wandsbek (Az. 714 C 160/25) resolvió que las objeciones vagas de responsabilidad o estética no justificaban una acción de retirada y, según Cleanthinking, se apoyó en la nueva norma de producto para permitir la conexión a una toma exterior normal. Haufe y la VDIV informaron de que la sentencia aún no era firme.',
          '**Los tribunales también han dado la razón a los arrendadores cuando la instalación era insegura.** El Amtsgericht Köln (13 de diciembre de 2024, Az. 208 C 460/23) ordenó a un inquilino retirar dos módulos colgados sin consentimiento en la parte exterior de la barandilla del balcón por el riesgo en caso de tormenta; según Cleanthinking (18 de octubre de 2026), el recurso está pendiente ante el Landgericht Köln. El Amtsgericht Dresden (18 de mayo de 2026, Az. 143 C 1125/25) desestimó la demanda de un inquilino cuyos dos módulos sobresalían por encima de la barandilla y dejaban un hueco de unos 4 cm en el que, según el arrendador, podían quedar atrapados niños; el tribunal lo aceptó, según informa Vermieter-Web (23 de octubre de 2026).',
          '**La VDIV, una asociación sectorial de administradores de inmuebles, resume las condiciones que un arrendador puede imponer en general:** prueba de un seguro privado de responsabilidad civil, componentes conformes a la norma, instalación adecuada, registro en el Marktstammdatenregister y retirada al mudarse. Según Cleanthinking, ningún tribunal ha decidido aún si un arrendador puede exigir una fianza. Son informes secundarios, no asesoramiento jurídico; consulta las sentencias completas antes de apoyarte en alguna.',
        ],
      },
      landlordRules: {
        id: 'landlord-rules',
        title: 'Qué pueden exigir arrendadores y comunidades, y qué deben hacer los inquilinos',
        content: [
          '**Se admiten reglas sobre cómo se monta el dispositivo; no se admiten las que vacían el derecho.** El propio dispositivo está limitado por la ley y la norma de producto: la conexión simplificada del § 8(5a) EEG cubre hasta 800 VA de potencia del inversor y 2 kW de potencia instalada en módulos, mientras que la norma de producto DIN VDE V 0126-95 permite hasta 960 W de módulos con un enchufe doméstico normal y hasta 2.000 Wp con un enchufe de energía especial instalado por un electricista. El operador registra el dispositivo en el Marktstammdatenregister (cinco datos técnicos); desde el Solarpaket I (mayo de 2024) ya no hace falta informar directamente al gestor de red.',
          '**Para los inquilinos, la secuencia práctica es preguntar por escrito, nombrar el dispositivo y el método de montaje, ofrecerse a seguir reglas de montaje razonables y conservar la respuesta.** Si se deniega el consentimiento sin motivo, las asociaciones de consumidores y de inquilinos pueden ayudar. Es información general, no asesoramiento jurídico.',
          '**Las condiciones que la VDIV enumera como generalmente admisibles son acotadas y concretas:** prueba de un seguro privado de responsabilidad civil, componentes conformes a la norma, instalación adecuada, registro y retirada al mudarse. Un defecto real de seguridad puede justificar una negativa; las derrotas de inquilinos descritas arriba afectaban a módulos colgados por fuera o que sobresalían de la barandilla, así que describe con precisión el método de montaje en tu solicitud. Es información general, no asesoramiento jurídico.',
          '**Qué debe incluir una solicitud y cómo cuenta la potencia la Agencia Federal de Redes.** La guía de Immowelt (actualizada el 27 de agosto de 2026) menciona una ficha técnica, un croquis de la posición prevista y datos del sistema de fijación como documentos que adjuntar a la solicitud y aconseja instalar solo tras el permiso; según Cleanthinking, los copropietarios incluyen la solicitud en el orden del día de la junta. Las preguntas frecuentes de la Agencia Federal de Redes (Bundesnetzagentur, versión del 21 de febrero de 2025, leídas el 22 de diciembre de 2026) indican que para el límite de 800 VA cuenta la potencia más alta que puede ajustarse en el inversor y que el registro en el Marktstammdatenregister sigue siendo obligatorio. Según pv magazine (10 de diciembre de 2026), el Bundestag aprobó la reforma de la EEG; el artículo cita el 18 de diciembre como posible fecha del Bundesrat, cuyo resultado PromptQuorum no siguió (el artículo no menciona la energía solar enchufable); lee por tanto el texto definitivo antes de apoyarte en las cifras del § 8 (5a) EEG. Esta es información general, no asesoramiento jurídico.',
        ],
      },
      b2bChannel: {
        id: 'b2b-channel',
        title: 'El canal de compras al por mayor',
        content: [
          '**En principio, las empresas de vivienda son para fabricantes e instaladores un canal de venta distinto del comercio minorista para consumidores:** los acuerdos marco y los pedidos al por mayor podrían suponer pedidos mayores y más duraderos. En las fuentes que PromptQuorum leyó, sin embargo, la vía principal en Alemania sigue siendo la solicitud del inquilino conforme al § 554 BGB, y PromptQuorum no encontró programas instalados por arrendadores ni cifras de unidades. Las cooperativas de vivienda son otra vía: según la nota de prensa del BGH del 25 de noviembre de 2026 (VIII ZR 248/25), sus inquilinos también pueden, en principio, invocar el § 554 BGB.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        links: [
          {
            url: 'https://www.gesetze-im-internet.de/bgb/__554.html',
            title: '§ 554 BGB – Gesetze im Internet',
            description: 'Texto legal: derecho del inquilino a modificaciones para dispositivos solares plug-in, prueba de razonabilidad, nulidad de acuerdos contrarios',
          },
          {
            url: 'https://www.gesetze-im-internet.de/woeigg/__20.html',
            title: '§ 20 WEG – Gesetze im Internet',
            description: 'Texto legal: derecho del copropietario a medidas para dispositivos solares plug-in (apdo. 2 n.º 5)',
          },
          {
            url: 'https://www.haufe.de/immobilien/verwaltung/balkonkraftwerk-das-gilt-fuer-weg-vermieter_258_626800.html',
            title: 'Haufe – Balkonkraftwerke: Das gilt für WEG & Vermieter',
            description: 'Resumen del cambio legal del 17 de octubre de 2024 y de lo que pueden exigir arrendadores y comunidades',
          },
          {
            url: 'https://www.duh.de/presse/pressemitteilungen/pressemitteilung/signalwirkung-fuer-hunderttausende-mieterinnen-und-mieter-vonovia-erlaubt-balkonkraftwerk-nach-recht/',
            title: 'Deutsche Umwelthilfe – nota de prensa del 7 de enero de 2026',
            description: 'Vonovia acepta sin reservas la instalación de balcón de un inquilino de Aquisgrán',
          },
          {
            url: 'https://www.drweb.de/vonovia-balkonkraftwerk-speicher-verbot/',
            title: 'drweb.de – Vonovia y el almacenamiento en solar de balcón (17 de julio de 2026)',
            description: 'Informe sobre la directriz técnica de Vonovia que prohíbe el almacenamiento y la valoración discutida',
          },
          {
            url: 'https://energy.ec.europa.eu/topics/energy-efficiency/energy-efficient-buildings/energy-performance-buildings-directive_en',
            title: 'Comisión Europea – Directiva de eficiencia energética de los edificios',
            description: 'Plazo de transposición del 29 de mayo de 2026; energía solar como norma para edificios nuevos y ciertos edificios no residenciales existentes',
          },
          {
            url: 'https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/gesetze-und-normen-fuer-steckersolar-was-gilt-was-gilt-noch-nicht-90740',
            title: 'Verbraucherzentrale – Gesetze und Normen für Steckersolar',
            description: 'Registro en el Marktstammdatenregister, límites de 800 W y 2.000 W',
          },
          {
            url: 'https://www.dke.de/de/arbeitsfelder/energy/normenhinweise/faq-zur-dinvdev012695',
            title: 'DKE – FAQ zur DIN VDE V 0126-95',
            description: 'Límites de la norma de producto: 800 VA, 960 W con enchufe normal, 2.000 Wp con enchufe de energía especial',
          },
          {
            url: 'https://www.duh.de/presse/pressemitteilungen/pressemitteilung/deutsche-umwelthilfe-verklagt-vonovia-rechtswidrige-huerden-fuer-balkonkraftwerke-stoppen/',
            title: 'Deutsche Umwelthilfe — comunicado de prensa del 17 de septiembre de 2026',
            description: 'Demanda de cesación contra el acuerdo de autorización de Vonovia ante el Oberlandesgericht Hamm; descripción de la DUH de las condiciones de Vonovia',
          },
          {
            url: 'https://vdiv.de/news-details/gerichte-staerken-anspruch-auf-balkonkraftwerke-vermieter-muessen-zustimmen',
            title: 'VDIV — Los tribunales refuerzan el derecho a los balkonkraftwerke (20 de enero de 2026)',
            description: 'Resumen de la sentencia del Amtsgericht Hamburg-Wandsbek (Az. 714 C 160/25) y de las condiciones que pueden imponer los arrendadores',
          },
          {
            url: 'https://www.haufe.de/immobilien/wirtschaft-politik/balkonkraftwerk-rechtsfaelle-fuer-mieter-und-vermieter_84342_603696.html',
            title: 'Haufe — Streit um Balkonkraftwerke vor Gericht',
            description: 'Resumen de jurisprudencia: Amtsgericht Köln, Amtsgericht Hamburg-Wandsbek y la sentencia del BGH V ZR 29/24 sobre comunidades de propietarios',
          },
          {
            url: 'https://www.cleanthinking.de/?p=1074097',
            title: 'Cleanthinking — inquilinos, propietarios y energía solar de balcón (18 de octubre de 2026)',
            description: 'Resumen de la ley de 2024, la jurisprudencia y cuestiones abiertas como la fianza',
          },
          {
            url: 'https://www.buhl.de/vermieter-web/?p=18171',
            title: 'Vermieter-Web — consentimiento del arrendador para la energía solar de balcón (23 de octubre de 2026)',
            description: 'Informe sobre la sentencia del Amtsgericht Dresden del 18 de mayo de 2026 (Az. 143 C 1125/25)',
          },
          {
            url: 'https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2026/2026226.html',
            title: 'Bundesgerichtshof — nota de prensa n.º 226/2026 (25 de noviembre de 2026)',
            description: 'Sentencia VIII ZR 248/25: cooperativa de vivienda, derecho del inquilino según el § 554 BGB, aspecto de una instalación enchufable',
          },
          {
            url: 'https://recht.bund.de/bgbl/1/2024/306/VO.html',
            title: 'Bundesgesetzblatt 2024 I n.º 306',
            description: 'Promulgación de la ley del 10 de octubre de 2024 (publicada el 16 de octubre de 2024)',
          },
          {
            url: 'https://www.gesetze-im-internet.de/woeigg/__44.html',
            title: '§ 44 WEG — Gesetze im Internet',
            description: 'Texto de la ley: el tribunal puede adoptar un acuerdo necesario que no se aprobó (apdo. 1, frase 2)',
          },
          {
            url: 'https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/ErneuerbareEnergien/Solaranlagen/Balkon_table.html',
            title: 'Bundesnetzagentur — preguntas frecuentes sobre energía solar de balcón (versión del 21 de febrero de 2025)',
            description: 'Registro en el Marktstammdatenregister, sin aviso al operador de red, potencia máxima ajustable del inversor',
          },
          {
            url: 'https://www.immowelt.de/ratgeber/news/balkonkraftwerk-2026-was-bei-vermieter-schuko-stecker-und-800-watt-gilt',
            title: 'Immowelt — guía sobre energía solar de balcón y arrendador (actualizada el 27 de agosto de 2026)',
            description: 'Documentos habituales de una solicitud y cómo dirigirse al arrendador',
          },
          {
            url: 'https://www.pv-magazine.de/2026/12/10/bundestag-stimmt-eeg-novelle-und-netzanschlusspaket-zu/',
            title: 'pv magazine — el Bundestag aprueba la reforma de la EEG (10 de diciembre de 2026)',
            description: 'Artículo sobre la votación de la reforma de la EEG y del paquete de conexión a la red',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puede un arrendador negarse al solar de balcón en Alemania?',
            a: 'No sin un motivo válido. Desde el 17 de octubre de 2024, el § 554 apdo. 1 BGB da a los inquilinos un derecho a medidas destinadas a generar electricidad con dispositivos solares plug-in. El derecho decae solo si la medida es irrazonable para el arrendador incluso valorando los intereses del inquilino. Es información general, no asesoramiento jurídico.',
          },
          {
            q: '¿Necesitan los copropietarios un acuerdo de la comunidad?',
            a: '§ 20 (2) n.º 5 WEG da a cada propietario derecho a reformas estructurales adecuadas para equipos solares enchufables, y la comunidad decide sobre la ejecución dentro de una administración adecuada. Haufe y Cleanthinking informan de que el Tribunal Supremo Federal (V ZR 29/24, 18 de julio de 2025) permitió a una comunidad exigir la retirada de una instalación claramente visible montada sin acuerdo. PromptQuorum no leyó la sentencia completa; consulta a tu administrador y solicita un acuerdo antes de instalar.',
          },
          {
            q: '¿Tienen los grandes arrendadores alemanes programas de solar de balcón?',
            a: 'PromptQuorum no encontró ninguna fuente primaria sobre los informes de que grandes arrendadores alemanes llevan programas con objetivos conjuntos de más de 50.000 dispositivos plug-in. Trata estas cifras como no confirmadas. Según la DUH, que recoge el VDIV, Vonovia aceptó sin reservas la instalación de un inquilino de Aquisgrán en enero de 2026 tras una demanda apoyada por la Deutsche Umwelthilfe.',
          },
          {
            q: '¿Obliga la directiva europea de edificios a los arrendadores a instalar solar de balcón?',
            a: 'No. La EPBD refundida (Directiva (UE) 2024/1275) convierte las instalaciones solares en la norma para edificios nuevos, que además deben estar preparados para la energía solar, y las despliega gradualmente en ciertos edificios no residenciales existentes. No exige dispositivos solares plug-in en viviendas de alquiler existentes.',
          },
          {
            q: '¿Puede mi arrendador prohibir una batería en mi sistema de balcón?',
            a: 'Es un tema discutido. Un informe de drweb.de del 17 de julio de 2026, que cita a inside digital, recoge la directriz técnica de Vonovia como una prohibición del almacenamiento con baterías en instalaciones de balcón por motivos de protección contra incendios y señala que Vonovia confirmó la autenticidad del documento; la Deutsche Umwelthilfe y la Verbraucherzentrale NRW consideran problemática una prohibición general. Según el mismo informe, Vonovia alega también cuestiones de seguro y la protección de la estructura del edificio, y califica la directriz de revisada y conforme a la ley. Si el § 554 BGB cubre el almacenamiento es objeto de debate. Pregunta por escrito y busca asesoramiento; esto no es asesoramiento jurídico.',
          },
          {
            q: '¿Qué límites se aplican a un dispositivo solar plug-in en Alemania?',
            a: 'La conexión simplificada del § 8(5a) EEG cubre hasta 800 VA de potencia del inversor y 2 kW de potencia instalada en módulos. La norma de producto DIN VDE V 0126-95 permite hasta 960 W de módulos con un enchufe doméstico normal y hasta 2.000 Wp con un enchufe de energía especial instalado por un electricista. La norma no cubre dispositivos con almacenamiento.',
          },
          {
            q: '¿Qué condiciones puede imponer un arrendador a la energía solar de balcón?',
            a: 'La VDIV, una asociación sectorial de administradores de inmuebles, resume como generalmente admisibles: prueba de un seguro privado de responsabilidad civil, componentes conformes a la norma, instalación adecuada, registro en el Marktstammdatenregister y retirada al mudarse. El Amtsgericht Hamburg-Wandsbek (2 de diciembre de 2025, Az. 714 C 160/25; informado como no firme) rechazó una negativa general basada en riesgos de responsabilidad imprecisos. Según Cleanthinking, ningún tribunal ha decidido si un arrendador puede exigir una fianza. Es información general, no asesoramiento jurídico.',
          },
          {
            q: '¿Han resuelto los tribunales alemanes litigios sobre energía solar de balcón?',
            a: 'Sí, sobre todo en juzgados locales, y el panorama es mixto. El Amtsgericht Hamburg-Wandsbek dio la razón a un inquilino frente a objeciones vagas de responsabilidad, mientras que el Amtsgericht Köln (13 de diciembre de 2024, Az. 208 C 460/23) y el Amtsgericht Dresden (18 de mayo de 2026, Az. 143 C 1125/25) la dieron a los arrendadores cuando la instalación suponía un riesgo de seguridad. La demanda de cesación de la DUH contra el acuerdo de autorización de Vonovia está pendiente ante el Oberlandesgericht Hamm. Consulta las sentencias completas antes de apoyarte en alguna. El 25 de noviembre de 2026, el Tribunal Supremo Federal (VIII ZR 248/25) sostuvo, en un caso de cooperativa de vivienda, que un aspecto modificado no justifica por sí solo la retirada.',
          },
          {
            q: '¿Puede una cooperativa de vivienda exigir la retirada de una instalación de balcón solo por su aspecto?',
            a: 'No solo por el aspecto, según el Tribunal Supremo Federal. En la sentencia del 25 de noviembre de 2026 (VIII ZR 248/25), tal como describe la nota de prensa n.º 226/2026, un aspecto modificado no justificó por sí solo la retirada conforme al § 554 BGB; se valora caso por caso. En ese caso, el inquilino había montado la instalación en el exterior aunque la cooperativa solo había permitido el montaje bajo el parapeto; el tribunal consideró igualmente excluida la exigencia de retirada. Según lo expuesto por la cooperativa, un acuerdo de su asamblea contra las instalaciones exteriores no cambió nada. PromptQuorum leyó la nota de prensa, no la sentencia completa. Esta es información general, no asesoramiento jurídico.',
          },
          {
            q: '¿Qué pueden hacer los copropietarios si la comunidad se niega?',
            a: 'Según el texto de la ley (leído el 22 de diciembre de 2026), el § 44 (1) frase 2 WEG permite a un tribunal adoptar un acuerdo necesario que no se aprobó. Si esa vía encaja en un caso concreto es una cuestión jurídica; Haufe y Cleanthinking informan además de la sentencia del BGH V ZR 29/24 sobre instalaciones sin acuerdo, así que consulta primero a tu administrador. Esta es información general, no asesoramiento jurídico.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[¿Qué es la energía solar de balcón?](/es/balcony-solar/what-is-balcony-solar) — incluye las preguntas frecuentes sobre el permiso del arrendador y la comunidad',
          '[Balkonkraftwerk: las reglas de Alemania](/es/balcony-solar/balkonkraftwerk-germany-rules) — registro, límites y marco regulatorio alemán',
          '[Baterías para energía solar de balcón en 2027: ¿se vuelven estándar?](/es/balcony-solar/balcony-solar-battery-storage-standard-2027) — reglas de almacenamiento con las que chocan las directrices de arrendadores',
          '[Cómo registrar la energía solar de balcón](/es/balcony-solar/how-to-register-balcony-solar) — registro paso a paso',
        ],
      },
    },
  },
  fr: {
    theme: 'Balcony Solar Long-Tail',
    heroImage: '/images/balcony-solar-housing-associations-b2b-2027-overview-hero-fr.webp',
    title: 'Le solaire de balcon pour les bailleurs et les organismes de logement en 2027',
    seoTitle: 'Solaire de balcon : bailleurs et organismes de logement',
    intro: 'En Allemagne, les locataires et les copropriétaires disposent depuis le 17 octobre 2024 d\'un droit légal aux appareils solaires plug-in (« Steckersolargeräte »), ce qui fait passer la question du bailleur de « puis-je ? » à « comment et à quelles conditions ? ». Cette page explique ce que dit la loi, ce que les bailleurs et les copropriétés peuvent exiger, comment un grand bailleur (Vonovia) a traité les demandes, et ce que la directive européenne sur les bâtiments exige ou non. Ce sont des informations générales sur l\'Allemagne, pas un conseil juridique.',
    metaDescription: 'Depuis octobre 2024, locataires et copropriétaires allemands ont droit à un appareil solaire plug-in. Ce que les bailleurs peuvent exiger, et l\'EPBD.',
    publishDate: '2026-07-18',
    dateModified: '2026-12-22',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    audience: 'Bailleurs, gestionnaires immobiliers, organismes de logement et locataires en Allemagne évaluant le solaire plug-in',
    primaryTerm: 'solaire de balcon pour bailleurs et organismes de logement',
    targetKeywords: [
      'solaire de balcon bailleurs',
      'balkonkraftwerk bailleur accord',
      'solaire de balcon droits des locataires allemagne',
    ],
    leadAnswerBlock: '**Depuis octobre 2024, les locataires (§ 554 BGB) et les copropriétaires (§ 20 WEG) en Allemagne peuvent exiger l\'autorisation d\'installer du solaire enfichable. Selon son communiqué, la Cour fédérale de justice a jugé le 25 novembre 2026 qu\'une coopérative ne peut exiger la dépose pour le seul aspect.**',
    quickAnswerTop: {
      fr: {
        question: 'Un bailleur ou un organisme de logement peut-il refuser le solaire de balcon en Allemagne ?',
        answer: 'Pas sans motif valable. Depuis le 17 octobre 2024, le § 554 BGB (locataires) et le § 20 al. 2 n° 5 WEG (copropriétaires) couvrent les appareils solaires plug-in. Un locataire peut demander l\'accord, sauf si la mesure est déraisonnable pour le bailleur même en tenant compte des intérêts du locataire. Les bailleurs et les copropriétés peuvent fixer des exigences sur la fixation de l\'appareil, mais pas au point de vider le droit de sa substance. La question de savoir si le droit s\'étend aux batteries est débattue.',
        bullets: [
          'Locataires : § 554 al. 1 BGB ; copropriétaires : § 20 al. 2 n° 5 WEG ; les deux en vigueur depuis le 17 octobre 2024',
          'Le refus suppose que la mesure soit déraisonnable pour le bailleur même en tenant compte des intérêts du locataire ; cette page ne se prononce sur aucun cas particulier',
          'Les bailleurs et les copropriétés peuvent fixer des règles de fixation ; selon Haufe, ces exigences ne doivent pas être excessives',
          'La Cour fédérale de justice (VIII ZR 248/25, 25 novembre 2026) a jugé, dans une affaire de coopérative d\'habitation, qu\'un aspect modifié ne justifie pas à lui seul la dépose ; l\'appréciation se fait au cas par cas (communiqué BGH n° 226/2026)',
          'Vonovia a accepté sans réserve l\'installation d\'un locataire d\'Aix-la-Chapelle en janvier 2026 après une action soutenue par la Deutsche Umwelthilfe. Un article de drweb.de du 17 juillet 2026, citant inside digital, cite la directive technique de Vonovia comme interdisant le stockage par batterie sur les installations de balcon pour des raisons de protection contre l\'incendie et indique que Vonovia a confirmé l\'authenticité du document ; la Deutsche Umwelthilfe et la Verbraucherzentrale NRW jugent problématique une interdiction générale. Selon le même rapport, Vonovia invoque aussi des questions d\'assurance et la protection du bâti et qualifie la directive de vérifiée et conforme à la loi',
          'L\'EPBD (directive (UE) 2024/1275) fait du solaire la norme pour les bâtiments neufs et certains bâtiments non résidentiels existants ; elle n\'oblige pas les bailleurs à installer du solaire plug-in',
          'La jurisprudence est mince et provient surtout de tribunaux locaux : des craintes vagues de responsabilité ont été écartées (Amtsgericht Hamburg-Wandsbek, décembre 2025), mais les bailleurs ont obtenu gain de cause lorsque l\'installation n\'était pas sûre (Amtsgericht Köln, Amtsgericht Dresden). La DUH a engagé devant l\'Oberlandesgericht Hamm une action en cessation contre l\'accord d\'autorisation de Vonovia (annoncée le 17 septembre 2026 ; aucune décision rapportée)',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Points clés', anchor: '#key-takeaways', },
      { label: 'Ce que le droit allemand donne aux locataires et aux copropriétaires', anchor: '#legal-claim', },
      { label: 'Pourquoi la directive européenne sur les bâtiments n\'impose pas le solaire plug-in', anchor: '#regulatory-driver', },
      { label: 'Comment les grands bailleurs traitent les demandes', anchor: '#landlord-practice', },
      { label: 'Ce que disent les tribunaux et la jurisprudence à ce jour', anchor: '#court-practice', },
      { label: 'Ce que bailleurs et copropriétés peuvent exiger, et ce que les locataires doivent faire', anchor: '#landlord-rules', },
      { label: 'Le canal des achats groupés', anchor: '#b2b-channel', },
      { label: 'Sources', anchor: '#sources', },
      { label: 'Questions fréquemment posées', anchor: '#faq', },
      { label: 'Lectures connexes', anchor: '#related-reading', },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Depuis le 17 octobre 2024, le § 554 al. 1 BGB pour les locataires et le § 20 al. 2 n° 5 WEG pour les copropriétaires donnent un droit aux mesures servant à la production d\'électricité par des appareils solaires plug-in.',
          'Le droit du locataire ne tombe que si la mesure est déraisonnable pour le bailleur même en tenant compte des intérêts du locataire (§ 554 BGB). Les accords contraires au détriment du locataire sont nuls.',
          'Les bailleurs et les copropriétés conservent leur mot à dire sur le mode de fixation d\'un appareil, mais les exigences ne doivent pas être excessives. Le texte de loi ne dit pas si une décision de la copropriété est formellement requise ; selon des comptes rendus d\'un arrêt de la Cour fédérale de justice (BGH) de juillet 2025, une installation nettement visible sans décision peut faire l\'objet d\'une demande de dépose. Interrogez donc votre syndic et demandez une décision avant d\'installer.',
          'Le 25 novembre 2026, la Cour fédérale de justice (VIII ZR 248/25) a jugé, dans une affaire de coopérative d\'habitation, qu\'un locataire disposant d\'un droit au titre du § 554 BGB ne peut pas être contraint de déposer une installation enfichable au seul motif qu\'elle a un autre aspect que celui autorisé par la coopérative ; l\'appréciation se fait au cas par cas. PromptQuorum a lu le communiqué de presse, pas l\'arrêt complet.',
          'Vonovia a accepté sans réserve l\'installation d\'un locataire d\'Aix-la-Chapelle en janvier 2026. Un article de drweb.de du 17 juillet 2026, citant inside digital, cite la directive technique de Vonovia comme interdisant le stockage par batterie sur les installations de balcon pour des raisons de protection contre l\'incendie et indique que Vonovia a confirmé l\'authenticité du document ; la Deutsche Umwelthilfe et la Verbraucherzentrale NRW jugent problématique une interdiction générale. Selon le même rapport, Vonovia invoque aussi des questions d\'assurance et la protection du bâti et qualifie la directive de vérifiée et conforme à la loi.',
          'La directive européenne sur les bâtiments n\'oblige pas les bailleurs à installer du solaire plug-in, et PromptQuorum n\'a trouvé aucune source primaire pour les annonces de programmes de bailleurs de plus de 50 000 unités.',
          'La jurisprudence est mince et provient surtout de tribunaux locaux : un tribunal a écarté des craintes vagues de responsabilité (Amtsgericht Hamburg-Wandsbek, décembre 2025), tandis que d\'autres ont donné raison aux bailleurs lorsque l\'installation n\'était pas sûre (Amtsgericht Köln, Amtsgericht Dresden). Le 17 septembre 2026, la DUH a annoncé une action en cessation contre l\'accord d\'autorisation type de Vonovia devant l\'Oberlandesgericht Hamm ; aucune décision n\'avait été rapportée.',
        ],
      },
      legalClaim: {
        id: 'legal-claim',
        title: 'Ce que le droit allemand donne aux locataires et aux copropriétaires',
        content: [
          '**Depuis le 17 octobre 2024, le droit allemand range les appareils solaires plug-in parmi les mesures que locataires et copropriétaires peuvent exiger.** Le § 554 al. 1 BGB permet au locataire de demander au bailleur d\'autoriser des modifications structurelles servant à la production d\'électricité par des appareils solaires plug-in (« Steckersolargeräte »), à côté de l\'accessibilité, de la recharge de véhicules électriques et de la protection contre l\'effraction. Le droit tombe si la modification est déraisonnable pour le bailleur même en tenant compte des intérêts du locataire. Le § 554 al. 2 BGB déclare nuls les accords contraires au détriment du locataire. Le locataire peut accepter de fournir une garantie particulière, le § 551 al. 3 BGB s\'appliquant par analogie. La loi a été promulguée au Bundesgesetzblatt 2024 I n° 306 du 16 octobre 2024 et, selon Haufe et Cleanthinking, est entrée en vigueur le 17 octobre 2024.',
          '**Le § 20 (2) n° 5 WEG donne à chaque copropriétaire un droit de même nature.** La copropriété décide de la mise en œuvre dans le cadre d\'une gestion régulière. Haufe indique que le consentement ne peut plus être refusé sans motif sérieux, que propriétaires et bailleurs gardent leur mot à dire sur le mode de fixation et que les exigences ne doivent pas être excessives. Le texte de loi ne dit pas si une décision reste formellement requise ; Haufe et Cleanthinking rapportent que la Cour fédérale de justice (BGH, 18 juillet 2025, V ZR 29/24) a permis à une copropriété d\'exiger la dépose d\'une installation enfichable nettement visible posée sans décision. PromptQuorum n\'a pas lu la décision complète et ne dispose d\'aucune source primaire sur la version de la loi applicable ; interrogez donc votre syndic et demandez une décision avant d\'installer. Selon le § 44 (1) phrase 2 WEG, un tribunal peut adopter une décision nécessaire mais non prise. PromptQuorum a lu le § 554 BGB, le § 20 WEG et le § 44 WEG sur gesetze-im-internet.de le 22 décembre 2026.',
        ],
      },
      regulatoryDriver: {
        id: 'regulatory-driver',
        title: 'Pourquoi la directive européenne sur les bâtiments n\'impose pas le solaire plug-in',
        content: [
          '**La directive européenne sur les bâtiments n\'oblige pas les bailleurs à installer du solaire de balcon.** La directive refondue sur la performance énergétique des bâtiments (UE) 2024/1275 est entrée en vigueur le 28 mai 2024, avec un délai de transposition nationale au 29 mai 2026. La Commission européenne décrit l\'installation de solaire comme devenant la norme pour les bâtiments neufs, qui doivent aussi être prêts pour le solaire, et comme un déploiement progressif pour certains bâtiments non résidentiels existants lorsque c\'est pertinent. Aucune de ces catégories ne correspond à un appareil plug-in sur le balcon d\'un logement locatif existant.',
          'PromptQuorum n\'a trouvé aucune source primaire pour les informations selon lesquelles de grands bailleurs allemands mèneraient des programmes avec des objectifs cumulés de plus de 50 000 appareils plug-in, ni pour des programmes institutionnels « émergents » aux Pays-Bas, en Autriche et en France. Considérez ces chiffres comme non confirmés.',
        ],
      },
      landlordPractice: {
        id: 'landlord-practice',
        title: 'Comment les grands bailleurs traitent les demandes',
        content: [
          '**Les grands bailleurs décident au cas par cas, et la pratique est contestée.** En janvier 2026, Vonovia a accepté « sans réserve » l\'installation de balcon d\'un locataire d\'Aix-la-Chapelle après une action en justice soutenue par la Deutsche Umwelthilfe (DUH) ; selon la DUH, Vonovia avait exigé des calculs de charge de vent, des justificatifs de structure et le respect d\'une norme de vitrage vertical. La DUH demande que Vonovia révise ses règles d\'installation.',
          '**Un article de drweb.de du 17 juillet 2026, citant inside digital, cite la directive technique de Vonovia comme interdisant le stockage par batterie sur les installations de balcon pour des raisons de protection contre l\'incendie et indique que Vonovia a confirmé l\'authenticité du document ; la Deutsche Umwelthilfe et la Verbraucherzentrale NRW jugent problématique une interdiction générale. Selon le même rapport, Vonovia invoque aussi des questions d\'assurance et la protection du bâti et qualifie la directive de vérifiée et conforme à la loi.** Ce sont des positions rapportées par des tiers, pas des décisions de justice sur le stockage ; pour les règles de stockage, voir [Les batteries pour le solaire de balcon en 2027](/fr/balcony-solar/balcony-solar-battery-storage-standard-2027).',
          '**Le 17 septembre 2026, la DUH a annoncé avoir engagé devant l\'Oberlandesgericht Hamm une action en cessation contre l\'accord d\'autorisation type de Vonovia (« Gestattungsvereinbarung ») ; aucune décision n\'avait été rapportée à cette date.** Selon la DUH, les locataires disposant d\'une prise extérieure doivent signer l\'accord et accepter une inspection sur place, supporter le coût des défauts constatés et décharger Vonovia de toute responsabilité, et le perçage ou le passage de câbles à l\'intérieur n\'est en principe pas autorisé pour les locataires sans prise extérieure. Il s\'agit de descriptions de la DUH sur les conditions de Vonovia ; PromptQuorum n\'a trouvé aucune déclaration de Vonovia sur cette action.',
        ],
      },
      courtPractice: {
        id: 'court-practice',
        title: 'Ce que disent les tribunaux et la jurisprudence à ce jour',
        content: [
          '**Le 25 novembre 2026, la Cour fédérale de justice (BGH, VIII ZR 248/25) a jugé qu\'une coopérative d\'habitation ne peut pas contraindre un locataire à déposer une installation enfichable au seul motif qu\'elle a un autre aspect que celui autorisé par la coopérative.** Selon le communiqué de presse du BGH n° 226/2026, la coopérative avait consenti à une fixation sous le parapet sans atteinte visuelle et le locataire avait fixé l\'installation à l\'extérieur ; l\'Amtsgericht Riesa (27 septembre 2024, réf. 6 C 227/24) avait donné raison à la coopérative, le Landgericht Dresden (5 août 2025, réf. 4 S 301/24) a infirmé, et le BGH a rejeté le pourvoi de la coopérative. Selon le communiqué, la demande de dépose se heurte au § 242 BGB parce que le locataire dispose d\'un droit au titre du § 554 (1) phrase 1 BGB ; un simple changement d\'aspect n\'est pas déraisonnable en soi et s\'apprécie au cas par cas, et ni la crainte d\'un « patchwork » ni un risque abstrait d\'éblouissement ne suffisaient. Les locataires de coopératives peuvent en principe aussi invoquer le § 554 BGB ; selon les écritures de la coopérative, une décision de son assemblée contre les installations extérieures n\'y changeait rien en l\'espèce, et le BGH a laissé ouverts les cas exceptionnels. PromptQuorum a lu le communiqué de presse le 22 décembre 2026, pas l\'arrêt complet ; consultez les motifs écrits avant de vous appuyer sur des détails.',
          '**Dans les affaires rapportées jusqu\'ici, les tribunaux ont accepté des conditions sur le mode d\'installation et écarté un refus général ; la jurisprudence est mince et provient surtout de tribunaux locaux.** Le 2 décembre 2025, l\'Amtsgericht Hamburg-Wandsbek (Az. 714 C 160/25) a jugé que des craintes vagues de responsabilité ou d\'esthétique ne justifiaient pas une demande de dépose et, selon Cleanthinking, s\'est appuyé sur la nouvelle norme produit pour autoriser le raccordement à une prise extérieure ordinaire. Haufe et la VDIV ont indiqué que le jugement n\'était pas encore définitif.',
          '**Les tribunaux ont aussi donné raison à des bailleurs lorsque l\'installation n\'était pas sûre.** L\'Amtsgericht Köln (13 décembre 2024, Az. 208 C 460/23) a ordonné à un locataire de retirer deux modules accrochés sans accord à l\'extérieur d\'un garde-corps de balcon en raison du risque en cas de tempête ; selon Cleanthinking (18 octobre 2026), l\'appel est pendant devant le Landgericht Köln. L\'Amtsgericht Dresden (18 mai 2026, Az. 143 C 1125/25) a rejeté la demande d\'un locataire dont les deux modules dépassaient au-dessus du garde-corps et laissaient un interstice d\'environ 4 cm où, selon le bailleur, des enfants pouvaient rester coincés ; le tribunal a suivi cet argument, d\'après Vermieter-Web (23 octobre 2026).',
          '**La VDIV, association professionnelle d\'administrateurs d\'immeubles, résume ainsi les conditions qu\'un bailleur peut en général imposer :** preuve d\'une assurance responsabilité civile privée, composants conformes à la norme, installation correcte, enregistrement au Marktstammdatenregister et dépose au départ du locataire. Selon Cleanthinking, aucun tribunal n\'a encore tranché la question de savoir si un bailleur peut exiger un dépôt de garantie. Ce sont des comptes rendus secondaires, pas un conseil juridique ; consultez les décisions complètes avant de vous appuyer sur l\'une d\'elles.',
        ],
      },
      landlordRules: {
        id: 'landlord-rules',
        title: 'Ce que bailleurs et copropriétés peuvent exiger, et ce que les locataires doivent faire',
        content: [
          '**Les règles sur la fixation de l\'appareil sont admises ; celles qui vident le droit de sa substance ne le sont pas.** L\'appareil lui-même est limité par la loi et la norme produit : le raccordement simplifié du § 8 (5a) EEG couvre jusqu\'à 800 VA de puissance d\'onduleur et 2 kW de puissance installée en modules, tandis que la norme produit DIN VDE V 0126-95 autorise jusqu\'à 960 W de modules avec une prise domestique normale et jusqu\'à 2 000 Wp avec une prise énergie spéciale installée par un électricien. L\'exploitant déclare lui-même l\'appareil dans le Marktstammdatenregister (cinq données techniques) ; depuis le Solarpaket I (mai 2024), le gestionnaire de réseau n\'a plus à être informé directement.',
          '**Pour les locataires, la marche à suivre pratique est de demander par écrit, de nommer l\'appareil et le mode de fixation, de proposer de suivre des règles de fixation raisonnables et de conserver la réponse.** Si l\'accord est refusé sans motif, les associations de consommateurs et de locataires peuvent aider. Ce sont des informations générales, pas un conseil juridique.',
          '**Les conditions que la VDIV cite comme généralement admissibles sont étroites et concrètes :** preuve d\'une assurance responsabilité civile privée, composants conformes à la norme, installation correcte, enregistrement et dépose au départ. Un véritable défaut de sécurité peut justifier un refus ; les échecs de locataires rapportés ci-dessus concernaient des modules accrochés à l\'extérieur ou dépassant au-dessus du garde-corps, décrivez donc précisément le mode de fixation dans votre demande. Ce sont des informations générales, pas un conseil juridique.',
          '**Contenu d\'une demande et comptage de la puissance par l\'Agence fédérale des réseaux.** Le guide d\'Immowelt (mis à jour le 27 août 2026) cite une fiche technique, un croquis de la position prévue et des indications sur le système de fixation comme pièces à joindre à la demande et conseille de n\'installer qu\'après autorisation ; selon Cleanthinking, les copropriétaires inscrivent la demande à l\'ordre du jour de l\'assemblée. La FAQ de l\'Agence fédérale des réseaux (Bundesnetzagentur, version du 21 février 2025, lue le 22 décembre 2026) indique que la puissance la plus élevée réglable de l\'onduleur compte pour la limite de 800 VA et que l\'enregistrement dans le Marktstammdatenregister reste requis. Selon pv magazine (10 décembre 2026), le Bundestag a adopté la réforme de l\'EEG ; l\'article cite le 18 décembre comme date possible pour le Bundesrat, dont PromptQuorum n\'a pas suivi l\'issue (l\'article ne mentionne pas le solaire enfichable) ; lisez donc le texte définitif avant de vous appuyer sur les valeurs du § 8 (5a) EEG. Ces informations sont générales et ne constituent pas un conseil juridique.',
        ],
      },
      b2bChannel: {
        id: 'b2b-channel',
        title: 'Le canal des achats groupés',
        content: [
          '**En principe, les organismes de logement constituent pour les fabricants et les installateurs un canal de vente différent de la vente au détail aux particuliers :** des accords-cadres et des commandes groupées pourraient signifier des commandes plus importantes et plus durables. Dans les sources lues par PromptQuorum, la voie principale en Allemagne reste toutefois la demande du locataire fondée sur le § 554 BGB, et PromptQuorum n\'a trouvé ni programme installé par des bailleurs ni nombre d\'unités. Les coopératives d\'habitation sont une autre voie : selon le communiqué du BGH du 25 novembre 2026 (VIII ZR 248/25), leurs locataires peuvent en principe aussi invoquer le § 554 BGB.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        links: [
          {
            url: 'https://www.gesetze-im-internet.de/bgb/__554.html',
            title: '§ 554 BGB – Gesetze im Internet',
            description: 'Texte de loi : droit du locataire aux modifications pour appareils solaires plug-in, test du caractère raisonnable, nullité des accords contraires',
          },
          {
            url: 'https://www.gesetze-im-internet.de/woeigg/__20.html',
            title: '§ 20 WEG – Gesetze im Internet',
            description: 'Texte de loi : droit du copropriétaire aux mesures pour appareils solaires plug-in (al. 2 n° 5)',
          },
          {
            url: 'https://www.haufe.de/immobilien/verwaltung/balkonkraftwerk-das-gilt-fuer-weg-vermieter_258_626800.html',
            title: 'Haufe – Balkonkraftwerke : Das gilt für WEG & Vermieter',
            description: 'Résumé du changement de règle du 17 octobre 2024 et de ce que bailleurs et copropriétés peuvent exiger',
          },
          {
            url: 'https://www.duh.de/presse/pressemitteilungen/pressemitteilung/signalwirkung-fuer-hunderttausende-mieterinnen-und-mieter-vonovia-erlaubt-balkonkraftwerk-nach-recht/',
            title: 'Deutsche Umwelthilfe – communiqué du 7 janvier 2026',
            description: 'Vonovia accepte sans réserve l\'installation de balcon d\'un locataire d\'Aix-la-Chapelle',
          },
          {
            url: 'https://www.drweb.de/vonovia-balkonkraftwerk-speicher-verbot/',
            title: 'drweb.de – Vonovia et le stockage pour le solaire de balcon (17 juillet 2026)',
            description: 'Article sur la directive technique de Vonovia interdisant le stockage et l\'évaluation contestée',
          },
          {
            url: 'https://energy.ec.europa.eu/topics/energy-efficiency/energy-efficient-buildings/energy-performance-buildings-directive_en',
            title: 'Commission européenne – directive sur la performance énergétique des bâtiments',
            description: 'Délai de transposition du 29 mai 2026 ; solaire comme norme pour les bâtiments neufs et certains bâtiments non résidentiels existants',
          },
          {
            url: 'https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/gesetze-und-normen-fuer-steckersolar-was-gilt-was-gilt-noch-nicht-90740',
            title: 'Verbraucherzentrale – Gesetze und Normen für Steckersolar',
            description: 'Enregistrement dans le Marktstammdatenregister, limites de 800 W et 2 000 W',
          },
          {
            url: 'https://www.dke.de/de/arbeitsfelder/energy/normenhinweise/faq-zur-dinvdev012695',
            title: 'DKE – FAQ zur DIN VDE V 0126-95',
            description: 'Limites de la norme produit : 800 VA, 960 W avec prise normale, 2 000 Wp avec prise énergie spéciale',
          },
          {
            url: 'https://www.duh.de/presse/pressemitteilungen/pressemitteilung/deutsche-umwelthilfe-verklagt-vonovia-rechtswidrige-huerden-fuer-balkonkraftwerke-stoppen/',
            title: 'Deutsche Umwelthilfe — communiqué de presse du 17 septembre 2026',
            description: 'Action en cessation contre l\'accord d\'autorisation de Vonovia devant l\'Oberlandesgericht Hamm ; description par la DUH des conditions de Vonovia',
          },
          {
            url: 'https://vdiv.de/news-details/gerichte-staerken-anspruch-auf-balkonkraftwerke-vermieter-muessen-zustimmen',
            title: 'VDIV — Les tribunaux renforcent le droit aux Balkonkraftwerke (20 janvier 2026)',
            description: 'Résumé du jugement de l\'Amtsgericht Hamburg-Wandsbek (Az. 714 C 160/25) et des conditions que les bailleurs peuvent imposer',
          },
          {
            url: 'https://www.haufe.de/immobilien/wirtschaft-politik/balkonkraftwerk-rechtsfaelle-fuer-mieter-und-vermieter_84342_603696.html',
            title: 'Haufe — Streit um Balkonkraftwerke vor Gericht',
            description: 'Panorama de jurisprudence : Amtsgericht Köln, Amtsgericht Hamburg-Wandsbek et arrêt du BGH V ZR 29/24 sur les copropriétés',
          },
          {
            url: 'https://www.cleanthinking.de/?p=1074097',
            title: 'Cleanthinking — locataires, propriétaires et solaire de balcon (18 octobre 2026)',
            description: 'Aperçu de la loi de 2024, de la jurisprudence et des questions ouvertes comme le dépôt de garantie',
          },
          {
            url: 'https://www.buhl.de/vermieter-web/?p=18171',
            title: 'Vermieter-Web — accord du bailleur pour le solaire de balcon (23 octobre 2026)',
            description: 'Compte rendu du jugement de l\'Amtsgericht Dresden du 18 mai 2026 (Az. 143 C 1125/25)',
          },
          {
            url: 'https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2026/2026226.html',
            title: 'Bundesgerichtshof — communiqué n° 226/2026 (25 novembre 2026)',
            description: 'Arrêt VIII ZR 248/25 : coopérative d\'habitation, droit du locataire au titre du § 554 BGB, aspect d\'une installation enfichable',
          },
          {
            url: 'https://recht.bund.de/bgbl/1/2024/306/VO.html',
            title: 'Bundesgesetzblatt 2024 I n° 306',
            description: 'Promulgation de la loi du 10 octobre 2024 (publiée le 16 octobre 2024)',
          },
          {
            url: 'https://www.gesetze-im-internet.de/woeigg/__44.html',
            title: '§ 44 WEG — Gesetze im Internet',
            description: 'Texte de loi : le tribunal peut adopter une décision nécessaire non prise (al. 1, phrase 2)',
          },
          {
            url: 'https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/ErneuerbareEnergien/Solaranlagen/Balkon_table.html',
            title: 'Bundesnetzagentur — FAQ sur le solaire de balcon (version du 21 février 2025)',
            description: 'Enregistrement au Marktstammdatenregister, pas de déclaration au gestionnaire de réseau, puissance maximale réglable de l\'onduleur',
          },
          {
            url: 'https://www.immowelt.de/ratgeber/news/balkonkraftwerk-2026-was-bei-vermieter-schuko-stecker-und-800-watt-gilt',
            title: 'Immowelt — guide sur le solaire de balcon et le bailleur (mis à jour le 27 août 2026)',
            description: 'Pièces usuelles d\'une demande et démarche auprès du bailleur',
          },
          {
            url: 'https://www.pv-magazine.de/2026/12/10/bundestag-stimmt-eeg-novelle-und-netzanschlusspaket-zu/',
            title: 'pv magazine — le Bundestag adopte la réforme de l\'EEG (10 décembre 2026)',
            description: 'Article sur le vote de la réforme de l\'EEG et du paquet de raccordement au réseau',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Un bailleur peut-il refuser le solaire de balcon en Allemagne ?',
            a: 'Pas sans motif valable. Depuis le 17 octobre 2024, le § 554 al. 1 BGB donne aux locataires un droit aux mesures servant à la production d\'électricité par des appareils solaires plug-in. Le droit ne tombe que si la mesure est déraisonnable pour le bailleur même en tenant compte des intérêts du locataire. Ce sont des informations générales, pas un conseil juridique.',
          },
          {
            q: 'Les copropriétaires ont-ils besoin d\'une décision de la communauté ?',
            a: 'Le § 20 (2) n° 5 WEG donne à chaque copropriétaire droit à des modifications structurelles adaptées pour des appareils solaires enfichables, et la copropriété décide de la mise en œuvre dans le cadre d\'une gestion régulière. Haufe et Cleanthinking rapportent que la Cour fédérale de justice (V ZR 29/24, 18 juillet 2025) a permis à une copropriété d\'exiger la dépose d\'une installation nettement visible posée sans décision. PromptQuorum n\'a pas lu la décision complète ; interrogez votre syndic et demandez une décision avant d\'installer.',
          },
          {
            q: 'Les grands bailleurs allemands mènent-ils des programmes de solaire de balcon ?',
            a: 'PromptQuorum n\'a trouvé aucune source primaire pour les informations selon lesquelles de grands bailleurs allemands mèneraient des programmes avec des objectifs cumulés de plus de 50 000 appareils plug-in. Considérez ces chiffres comme non confirmés. Selon la DUH, que reprend le VDIV, Vonovia a accepté sans réserve l\'installation d\'un locataire d\'Aix-la-Chapelle en janvier 2026 après une action soutenue par la Deutsche Umwelthilfe.',
          },
          {
            q: 'La directive européenne sur les bâtiments oblige-t-elle les bailleurs à installer du solaire de balcon ?',
            a: 'Non. L\'EPBD refondue (directive (UE) 2024/1275) fait des installations solaires la norme pour les bâtiments neufs, qui doivent aussi être prêts pour le solaire, et les déploie progressivement dans certains bâtiments non résidentiels existants. Elle n\'impose pas d\'appareils solaires plug-in dans les logements locatifs existants.',
          },
          {
            q: 'Mon bailleur peut-il interdire une batterie avec mon installation de balcon ?',
            a: 'C\'est contesté. Un article de drweb.de du 17 juillet 2026, citant inside digital, cite la directive technique de Vonovia comme interdisant le stockage par batterie sur les installations de balcon pour des raisons de protection contre l\'incendie et indique que Vonovia a confirmé l\'authenticité du document ; la Deutsche Umwelthilfe et la Verbraucherzentrale NRW jugent problématique une interdiction générale. Selon le même rapport, Vonovia invoque aussi des questions d\'assurance et la protection du bâti et qualifie la directive de vérifiée et conforme à la loi. La question de savoir si le § 554 BGB couvre le stockage est débattue. Demandez par écrit et faites-vous conseiller ; ceci n\'est pas un conseil juridique.',
          },
          {
            q: 'Quelles limites s\'appliquent à un appareil solaire plug-in en Allemagne ?',
            a: 'Le raccordement simplifié du § 8 (5a) EEG couvre jusqu\'à 800 VA de puissance d\'onduleur et 2 kW de puissance installée en modules. La norme produit DIN VDE V 0126-95 autorise jusqu\'à 960 W de modules avec une prise domestique normale et jusqu\'à 2 000 Wp avec une prise énergie spéciale installée par un électricien. La norme ne couvre pas les appareils avec stockage.',
          },
          {
            q: 'Quelles conditions un bailleur peut-il poser au solaire de balcon ?',
            a: 'La VDIV, association professionnelle d\'administrateurs d\'immeubles, résume comme généralement admissibles : preuve d\'une assurance responsabilité civile privée, composants conformes à la norme, installation correcte, enregistrement au Marktstammdatenregister et dépose au départ. L\'Amtsgericht Hamburg-Wandsbek (2 décembre 2025, Az. 714 C 160/25 ; rapporté comme non définitif) a écarté un refus général fondé sur des risques de responsabilité vagues. Selon Cleanthinking, aucun tribunal n\'a tranché la question du dépôt de garantie. Ce sont des informations générales, pas un conseil juridique.',
          },
          {
            q: 'Les tribunaux allemands ont-ils tranché des litiges sur le solaire de balcon ?',
            a: 'Oui, surtout au niveau des tribunaux locaux, et le tableau est mitigé. L\'Amtsgericht Hamburg-Wandsbek a donné raison à un locataire face à des craintes vagues de responsabilité, tandis que l\'Amtsgericht Köln (13 décembre 2024, Az. 208 C 460/23) et l\'Amtsgericht Dresden (18 mai 2026, Az. 143 C 1125/25) ont donné raison aux bailleurs lorsque l\'installation présentait un risque de sécurité. L\'action en cessation de la DUH contre l\'accord d\'autorisation de Vonovia est pendante devant l\'Oberlandesgericht Hamm. Consultez les décisions complètes avant de vous appuyer sur l\'une d\'elles. Le 25 novembre 2026, la Cour fédérale de justice (VIII ZR 248/25) a jugé, dans une affaire de coopérative d\'habitation, qu\'un aspect modifié ne justifie pas à lui seul la dépose.',
          },
          {
            q: 'Une coopérative d\'habitation peut-elle exiger la dépose d\'une installation de balcon à cause de son seul aspect ?',
            a: 'Pas pour le seul aspect, selon la Cour fédérale de justice. Dans l\'arrêt du 25 novembre 2026 (VIII ZR 248/25), tel que décrit dans le communiqué n° 226/2026, un aspect modifié ne justifiait pas à lui seul la dépose au titre du § 554 BGB ; l\'appréciation se fait au cas par cas. Dans cette affaire, le locataire avait fixé l\'installation à l\'extérieur alors que la coopérative n\'avait autorisé qu\'une fixation sous le parapet ; la Cour a tout de même jugé la demande de dépose exclue. Selon les écritures de la coopérative, une décision de son assemblée contre les installations extérieures n\'y changeait rien. PromptQuorum a lu le communiqué de presse, pas l\'arrêt complet. Ces informations sont générales et ne constituent pas un conseil juridique.',
          },
          {
            q: 'Que peuvent faire les copropriétaires si la copropriété refuse ?',
            a: 'Selon le texte de loi (lu le 22 décembre 2026), le § 44 (1) phrase 2 WEG permet à un tribunal d\'adopter une décision nécessaire mais non prise. Savoir si cette voie convient à un cas particulier est une question juridique ; Haufe et Cleanthinking rapportent aussi l\'arrêt du BGH V ZR 29/24 sur les installations sans décision, interrogez donc d\'abord votre syndic. Ces informations sont générales et ne constituent pas un conseil juridique.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures connexes',
        items: [
          '[Qu\'est-ce que le solaire de balcon ?](/fr/balcony-solar/what-is-balcony-solar) — avec la FAQ sur l\'accord du bailleur et de la copropriété',
          '[Balkonkraftwerk : les règles allemandes](/fr/balcony-solar/balkonkraftwerk-germany-rules) — enregistrement, limites et cadre réglementaire allemand',
          '[Les batteries pour le solaire de balcon en 2027 : un nouveau standard ?](/fr/balcony-solar/balcony-solar-battery-storage-standard-2027) — les règles de stockage auxquelles se heurtent les directives de bailleurs',
          '[Comment déclarer un solaire de balcon](/fr/balcony-solar/how-to-register-balcony-solar) — l\'enregistrement pas à pas',
        ],
      },
    },
  },
  ja: {
    theme: 'Balcony Solar Long-Tail',
    heroImage: '/images/balcony-solar-housing-associations-b2b-2027-overview-hero-ja.webp',
    title: '2027年の大家・住宅会社向けバルコニーソーラー',
    seoTitle: '2027年版 大家・住宅会社向けバルコニーソーラーの法的ポイント',
    intro: 'ドイツでは、2024年10月17日から、借主と区分所有者にプラグイン式ソーラー機器（「Steckersolargeräte」）を求める法的な権利があります。これにより、貸主にとっての問いは「設置してよいか」から「どのような条件で、どう設置するか」に移りました。このページでは、法律の内容、貸主や管理組合が求めてよいこと、大手貸主（Vonovia）の対応、EUの建築物指令が求めていること・求めていないことを説明します。ドイツに関する一般的な情報であり、法的助言ではありません。',
    metaDescription: '2024年10月以降、ドイツの借主と区分所有者はプラグイン式ソーラー機器を求める権利があります。貸主が求められることと、EU指令EPBDの内容を解説。',
    publishDate: '2026-07-18',
    dateModified: '2026-12-22',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    audience: 'プラグイン式ソーラーを検討しているドイツの貸主、不動産管理者、住宅会社、借主',
    primaryTerm: '大家・住宅会社向けバルコニーソーラー',
    targetKeywords: ['バルコニーソーラー 大家', 'バルコニーソーラー 借主 権利 ドイツ', 'バルコニーソーラー 住宅会社'],
    leadAnswerBlock: '**2024年10月17日以降、ドイツの借主はプラグイン式ソーラー機器について貸主の同意を§ 554 BGBに基づき、区分所有者は§ 20 Abs. 2 Nr. 5 WEGに基づき求めることができます。2026年11月25日、連邦通常裁判所はプレスリリースで、住宅協同組合は外観だけを理由に撤去を求められないとの判断を示しました。**',
    quickAnswerTop: {
      ja: {
        question: 'ドイツの貸主や住宅会社はバルコニーソーラーを拒否できますか？',
        answer: '正当な理由がなければできません。2024年10月17日以降、BGB第554条（借主）とWEG第20条第2項第5号（区分所有者）がプラグイン式ソーラー機器を対象としています。借主は、借主の利益を考慮しても貸主にとって受け入れがたい措置でない限り、同意を求めることができます。貸主や管理組合は取り付け方法の要件を定められますが、権利を空洞化させるほど厳しくはできません。この権利が蓄電池に及ぶかどうかは争いがあります。',
        bullets: [
          '借主：BGB第554条第1項、区分所有者：WEG第20条第2項第5号。いずれも2024年10月17日から施行',
          '拒否には、借主の利益を考慮しても措置が貸主にとって受け入れがたいことが必要。このページは個別の事案については何も述べません',
          '貸主や管理組合は取り付けのルールを定められるが、Haufeによるとその要件は過大であってはならない',
          '連邦通常裁判所（VIII ZR 248/25、2026年11月25日）は住宅協同組合の事案で、外観の変化だけでは撤去を正当化しないと判断しました。判断は個別事案ごとに行われます（BGHプレスリリースNr. 226/2026）',
          'Vonoviaは2026年1月、Deutsche Umwelthilfeが支援した訴訟を受け、アーヘンの借主の設置に留保なく同意。drweb.deの2026年7月17日付の報道は、inside digitalを引用して、Vonoviaの技術ガイドラインが防火上の理由からバルコニー設備への蓄電池の設置を禁止していると伝え、Vonoviaがこの文書の真正性を認めたとしています。Deutsche UmwelthilfeとVerbraucherzentrale NRWは一律の禁止には問題があるとしています。同じ報道によると、Vonoviaは保険上の問題や建物の保護も理由に挙げ、このガイドラインは検査済みで適法だと説明しています',
          'EPBD（指令(EU) 2024/1275）は新築建築物と一部の既存の非住宅建築物で太陽光を標準にするもので、貸主にプラグイン式ソーラーの設置を義務づけてはいない',
          '判例は少なく、大半は区裁判所のものです。漠然とした責任上の懸念は退けられましたが（Amtsgericht Hamburg-Wandsbek、2025年12月）、設置が安全でなかった事案では貸主が勝訴しました（Amtsgericht Köln、Amtsgericht Dresden）。DUHはVonoviaの承諾契約に対する差止訴訟をOberlandesgericht Hammに提起しました（2026年9月17日発表、判決は報じられていません）',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: '要点まとめ', anchor: '#key-takeaways', },
      { label: 'ドイツの法律が借主と区分所有者に認めていること', anchor: '#legal-claim', },
      { label: 'EUの建築物指令がプラグイン式ソーラーを義務づけない理由', anchor: '#regulatory-driver', },
      { label: '大手貸主は申請にどう対応しているか', anchor: '#landlord-practice', },
      { label: 'これまでの裁判所の判断と判例', anchor: '#court-practice', },
      { label: '貸主・管理組合が求められることと、借主がすべきこと', anchor: '#landlord-rules', },
      { label: '一括調達というチャネル', anchor: '#b2b-channel', },
      { label: '出典', anchor: '#sources', },
      { label: 'よくある質問', anchor: '#faq', },
      { label: '関連記事', anchor: '#related-reading', },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '2024年10月17日以降、BGB第554条第1項が借主に、WEG第20条第2項第5号が区分所有者に、プラグイン式ソーラー機器による発電に資する措置を求める権利を認めています。',
          '借主の権利が認められないのは、借主の利益を考慮しても措置が貸主にとって受け入れがたい場合だけです（BGB第554条）。借主に不利な、これと異なる合意は無効です。',
          '貸主と区分所有者の管理組合は、機器の取り付け方法について発言権を持ちますが、要求は過度であってはなりません。法律の条文は、管理組合の決議が形式上必要かどうかを定めていません。2025年7月の連邦通常裁判所（BGH）の判決に関する報道によれば、決議なしに外から明らかに見える形で設置した場合は撤去を命じられる可能性があります。設置前に管理者へ確認し、決議を求めてください。',
          '2026年11月25日、連邦通常裁判所（VIII ZR 248/25）は住宅協同組合の事案で、§ 554 BGBに基づく請求権を持つ借主に対し、協同組合が許可した形と見た目が違うというだけでプラグイン式設備の撤去を強制することはできないと判断しました。判断は個別事案ごとに行われます。PromptQuorumは判決全文ではなくプレスリリースを読み取りました。',
          'Vonoviaは2026年1月、アーヘンの借主の設置に留保なく同意しました。drweb.deの2026年7月17日付の報道は、inside digitalを引用して、Vonoviaの技術ガイドラインが防火上の理由からバルコニー設備への蓄電池の設置を禁止していると伝え、Vonoviaがこの文書の真正性を認めたとしています。Deutsche UmwelthilfeとVerbraucherzentrale NRWは一律の禁止には問題があるとしています。同じ報道によると、Vonoviaは保険上の問題や建物の保護も理由に挙げ、このガイドラインは検査済みで適法だと説明しています。',
          'EUの建築物指令は貸主にプラグイン式ソーラーの設置を義務づけておらず、5万台超の貸主プログラムとする報道について、PromptQuorumは一次情報を見つけられませんでした。',
          '判例は少なく、大半は区裁判所のものです。ある裁判所は漠然とした責任上の懸念を退け（Amtsgericht Hamburg-Wandsbek、2025年12月）、設置が安全でなかった事案では貸主の主張が認められました（Amtsgericht Köln、Amtsgericht Dresden）。2026年9月17日、DUHはVonovia（ヴォノヴィア）の標準的な承諾契約に対する差止訴訟をOberlandesgericht Hammに提起したと発表しましたが、判決は報じられていません。',
        ],
      },
      legalClaim: {
        id: 'legal-claim',
        title: 'ドイツの法律が借主と区分所有者に認めていること',
        content: [
          '**2024年10月17日以降、ドイツの法律はプラグイン式ソーラー機器を、借主と区分所有者が求めることのできる措置に加えています。** BGB第554条第1項は、バリアフリー、電気自動車の充電、侵入防止と並んで、プラグイン式ソーラー機器（「Steckersolargeräte」）による発電に資する構造上の変更を貸主に許可するよう求める権利を借主に認めています。借主の利益を考慮しても貸主にとって受け入れがたい変更であれば、この権利は認められません。同条第2項により、借主に不利でこれと異なる合意は無効です。借主は特別な担保の提供に同意でき、その場合はBGB第551条第3項が準用されます。この法律は2024年10月16日付のBundesgesetzblatt 2024 I Nr. 306で公布され、HaufeとCleanthinkingによると2024年10月17日に施行されました。',
          '**§ 20 (2) Nr. 5 WEGは、各区分所有者に同種の請求権を与えています。** 実施方法は、適切な管理の範囲内で管理組合が決定します。Haufeは、正当な理由なく同意を拒否することはできなくなったこと、所有者と貸主は取り付け方法について発言権を持つこと、要求は過度であってはならないことを指摘しています。条文は決議が形式上なお必要かどうかを定めていません。HaufeとCleanthinkingは、連邦通常裁判所（BGH、2025年7月18日、V ZR 29/24）が、決議なしに設置された外から明らかに見えるプラグイン式の設備について、管理組合が撤去を求めることを認めたと報じています。PromptQuorumは判決全文を読んでおらず、どの法律の版が適用されたかを示す一次情報源もないため、管理者に確認し、設置前に決議を求めてください。§ 44 Abs. 1 Satz 2 WEGにより、必要な決議が行われなかった場合は、裁判所が決議を行うことができます。PromptQuorumは§ 554 BGB、§ 20 WEG、§ 44 WEGを2026年12月22日にgesetze-im-internet.deで読み取りました。',
        ],
      },
      regulatoryDriver: {
        id: 'regulatory-driver',
        title: 'EUの建築物指令がプラグイン式ソーラーを義務づけない理由',
        content: [
          '**EUの建築物指令は、貸主にバルコニーソーラーの設置を義務づけていません。** 改正建築物エネルギー性能指令(EU) 2024/1275は2024年5月28日に発効し、各国での国内法化の期限は2026年5月29日でした。欧州委員会は、太陽光の設置は新築建築物（ソーラー対応も必要）で標準になり、一部の既存の非住宅建築物でも適切な場合に段階的に広がると説明しています。どちらの区分も、既存の賃貸住宅のバルコニーに付けるプラグイン式機器には当たりません。',
          'ドイツの大手貸主が合計5万台超のプラグイン式機器を目標とするプログラムを進めているという報道や、オランダ、オーストリア、フランスの「台頭する」機関プログラムについて、PromptQuorumは一次情報を見つけられませんでした。これらの数字は未確認のものとして扱ってください。',
        ],
      },
      landlordPractice: {
        id: 'landlord-practice',
        title: '大手貸主は申請にどう対応しているか',
        content: [
          '**大手貸主は個別に判断しており、その運用には争いがあります。** 2026年1月、Vonoviaは、Deutsche Umwelthilfe（DUH）が支援した訴訟を受けて、アーヘンの借主のバルコニー設備に「留保なく」同意しました。DUHによると、Vonoviaはそれまで、風荷重の計算、構造上の証明、垂直ガラス規格の順守を求めていました。DUHはVonoviaに設置ルールの見直しを求めています。',
          '**drweb.deの2026年7月17日付の報道は、inside digitalを引用して、Vonoviaの技術ガイドラインが防火上の理由からバルコニー設備への蓄電池の設置を禁止していると伝え、Vonoviaがこの文書の真正性を認めたとしています。Deutsche UmwelthilfeとVerbraucherzentrale NRWは一律の禁止には問題があるとしています。同じ報道によると、Vonoviaは保険上の問題や建物の保護も理由に挙げ、このガイドラインは検査済みで適法だと説明しています。** これは第三者が伝える立場であり、蓄電池に関する裁判所の判断ではありません。蓄電池のルールは[2027年のバルコニーソーラー用蓄電池](/ja/balcony-solar/balcony-solar-battery-storage-standard-2027)をご覧ください。',
          '**2026年9月17日、DUHはVonoviaの標準的な承諾契約（「Gestattungsvereinbarung」）に対する差止訴訟をOberlandesgericht Hammに提起したと発表しました。この時点で判決は報じられていません。** DUHによると、屋外コンセントのある借主は契約への署名と現地検査の受け入れ、発見された不具合の費用負担、Vonoviaの責任の免除に応じる必要があり、屋外コンセントのない借主には、室内での穴あけやケーブル配線は原則として認められません。これらはVonoviaの条件に関するDUHの説明であり、本訴訟についてVonovia側の声明は確認できていません。',
        ],
      },
      courtPractice: {
        id: 'court-practice',
        title: 'これまでの裁判所の判断と判例',
        content: [
          '**2026年11月25日、連邦通常裁判所（BGH、VIII ZR 248/25）は、住宅協同組合は、協同組合が許可した形と見た目が違うというだけで、借主にプラグイン式設備の撤去を強制することはできないと判断しました。** BGHプレスリリースNr. 226/2026によると、協同組合はバルコニーの腰壁の下に見た目を損なわない形で取り付けることに同意していましたが、借主は設備を外側に取り付けました。Amtsgericht Riesa（2024年9月27日、Az. 6 C 227/24）は協同組合の主張を認め、Landgericht Dresden（2025年8月5日、Az. 4 S 301/24）はこれを取り消し、BGHは協同組合の上告を棄却しました。プレスリリースによると、借主が§ 554 Abs. 1 Satz 1 BGBに基づく請求権を持つため、撤去の要求は§ 242 BGBにより認められません。外観の変化だけでは直ちに不合理とはいえず、個別事案ごとに判断され、「つぎはぎ」への懸念や抽象的な反射の危険だけでは足りませんでした。協同組合の借主も原則として§ 554 BGBを援用でき、協同組合の主張によると、外部設置に反対する総会決議も本件では請求権を妨げず、BGHは例外的な場合を未解決のままにしました。PromptQuorumは2026年12月22日にプレスリリースを読み取りましたが、判決全文は読んでいません。詳細に依拠する前に、書面の理由を確認してください。',
          '**これまでに報じられた事案では、裁判所は設置方法に関する条件を認め、一律の拒否は退けました。判例は少なく、大半が区裁判所のものです。** Amtsgericht Hamburg-Wandsbek（2025年12月2日、Az. 714 C 160/25）は、漠然とした責任上または外観上の懸念では撤去請求は正当化されないと判断し、Cleanthinkingによれば、新しい製品規格を根拠に通常の屋外コンセントへの接続を認めました。HaufeとVDIVは、この判決は未確定と報じています。',
          '**設置が安全でなかった事案では、裁判所は貸主側に立ったこともあります。** Amtsgericht Köln（2024年12月13日、Az. 208 C 460/23）は、無断でバルコニーの手すりの外側に掛けられた2枚のモジュールについて、暴風時の危険を理由に借主に撤去を命じました。Cleanthinking（2026年10月18日）によれば、控訴はLandgericht Kölnに係属中です。Amtsgericht Dresden（2026年5月18日、Az. 143 C 1125/25）は、2枚のモジュールが手すりより上に出て約4 cmの隙間ができ、貸主が子どもが挟まる恐れがあると主張した事案で借主の請求を棄却し、裁判所もこれを認めました（Vermieter-Web、2026年10月23日の報道）。',
          '**不動産管理者の業界団体であるVDIVは、貸主が一般に課せる条件を次のようにまとめています。** 個人賠償責任保険の証明、規格に適合した部品、適切な設置、Marktstammdatenregisterへの登録、退去時の撤去です。Cleanthinkingによれば、貸主が敷金（保証金）を求められるかどうかは、まだどの裁判所も判断していません。これらは二次的な報道であり、法的助言ではありません。いずれかに依拠する前に判決全文をご確認ください。',
        ],
      },
      landlordRules: {
        id: 'landlord-rules',
        title: '貸主・管理組合が求められることと、借主がすべきこと',
        content: [
          '**機器の取り付け方法に関するルールは認められますが、権利を空洞化させるルールは認められません。** 機器そのものは法律と製品規格で制限されています。EEG第8条第5a項の簡易接続は、インバーター出力800 VA以下、モジュールの設置出力2 kW以下が対象です。製品規格DIN VDE V 0126-95では、通常の家庭用プラグでモジュール最大960 W、電気技術者が設置する専用エネルギープラグで最大2,000 Wpまで認められます。運転者はMarktstammdatenregisterに機器を自分で登録します（技術情報5項目）。Solarpaket I（2024年5月）以降、系統事業者に直接通知する必要はなくなりました。',
          '**借主にとっての実際の手順は、書面で申し出る、機器と取り付け方法を明示する、合理的な取り付けルールに従うと申し出る、回答を保管する、の4つです。** 理由なく同意が拒否された場合は、消費者相談センターや借家人団体が支援してくれます。これは一般的な情報であり、法的助言ではありません。',
          '**VDIVが一般に認められる条件として挙げているものは、限定的で具体的です。** 個人賠償責任保険の証明、規格適合部品、適切な設置、登録、退去時の撤去です。実際の安全上の欠陥があれば拒否の理由になり得ます。上で報じた借主側の敗訴事例は、外側に掛けたモジュールや手すりより上に出たモジュールに関するものでしたので、申請では取り付け方法を正確に説明してください。これは一般的な情報であり、法的助言ではありません。',
          '**申請に含めるべき内容と、連邦ネットワーク庁の出力の数え方。** Immowelt（2026年8月27日更新）のガイドは、データシート、設置予定位置のスケッチ、固定方法の情報を申請に添付する書類として挙げ、許可を得てから設置するよう勧めています。Cleanthinkingによると、区分所有者は申請を所有者集会の議題に載せます。連邦ネットワーク庁（Bundesnetzagentur）のFAQ（2025年2月21日版、2026年12月22日に読み取り）は、800 VAの上限にはインバーターに設定できる最大出力が適用され、Marktstammdatenregisterへの登録は引き続き必要だとしています。pv magazine（2026年12月10日）によると、連邦議会はEEG改正を可決しました。記事は連邦参議院（Bundesrat）の12月18日の審議を可能性として挙げていますが、PromptQuorumはその結果を追っていません（記事はプラグイン式ソーラーに触れていません）。そのため、§ 8 Abs. 5a EEGの数値に依拠する前に最終的な条文を読んでください。これは一般的な情報であり、法的助言ではありません。',
        ],
      },
      b2bChannel: {
        id: 'b2b-channel',
        title: '一括調達というチャネル',
        content: [
          '**原則として、住宅会社はメーカーや施工業者にとって、一般消費者向けの小売とは別の販売チャネルです。** 基本契約や大量発注により、より大きく長期の受注になる可能性があります。ただし、PromptQuorumが読んだ情報源では、ドイツでの主な経路は依然としてBGB第554条に基づく借主からの申し出であり、貸主が設置するプログラムや台数は見つかりませんでした。住宅協同組合も一つの経路で、2026年11月25日のBGHプレスリリース（VIII ZR 248/25）によると、協同組合の借主も原則として§ 554 BGBを援用できます。日本については、[ギズモード・ジャパン](https://www.gizmodo.jp/article/2610-balcony-solar-power-japan/)（2026年10月27日）が東京都の委託調査を紹介し、マンションのバルコニーは法律上「共用部分」で、住人には「専用使用権」があるだけであり、避難経路でもあると伝えています。詳しくは[日本のバルコニーソーラーの現状](/ja/balcony-solar/balcony-solar-japan-status-2027)をご覧ください。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        links: [
          {
            url: 'https://www.gesetze-im-internet.de/bgb/__554.html',
            title: '§ 554 BGB — Gesetze im Internet',
            description: '法令本文：プラグイン式ソーラー機器のための構造変更を求める借主の権利、受け入れ可能性の判断、無効となる異なる合意',
          },
          {
            url: 'https://www.gesetze-im-internet.de/woeigg/__20.html',
            title: '§ 20 WEG — Gesetze im Internet',
            description: '法令本文：プラグイン式ソーラー機器のための措置を求める区分所有者の権利（第2項第5号）',
          },
          {
            url: 'https://www.haufe.de/immobilien/verwaltung/balkonkraftwerk-das-gilt-fuer-weg-vermieter_258_626800.html',
            title: 'Haufe — Balkonkraftwerke: Das gilt für WEG & Vermieter',
            description: '2024年10月17日の法改正と、貸主・管理組合が求められることの要約',
          },
          {
            url: 'https://www.duh.de/presse/pressemitteilungen/pressemitteilung/signalwirkung-fuer-hunderttausende-mieterinnen-und-mieter-vonovia-erlaubt-balkonkraftwerk-nach-recht/',
            title: 'Deutsche Umwelthilfe — 2026年1月7日のプレスリリース',
            description: 'Vonoviaがアーヘンの借主のバルコニー設備に留保なく同意',
          },
          {
            url: 'https://www.drweb.de/vonovia-balkonkraftwerk-speicher-verbot/',
            title: 'drweb.de — Vonoviaとバルコニーソーラーの蓄電池（2026年7月17日）',
            description: '蓄電池を禁止するVonoviaの技術ガイドラインと、争いのある評価に関する報道',
          },
          {
            url: 'https://energy.ec.europa.eu/topics/energy-efficiency/energy-efficient-buildings/energy-performance-buildings-directive_en',
            title: '欧州委員会 — 建築物エネルギー性能指令',
            description: '国内法化期限2026年5月29日、新築建築物と一部の既存非住宅建築物で標準となる太陽光',
          },
          {
            url: 'https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/gesetze-und-normen-fuer-steckersolar-was-gilt-was-gilt-noch-nicht-90740',
            title: 'Verbraucherzentrale — プラグイン式ソーラーの法律と規格',
            description: 'Marktstammdatenregisterへの登録、800 Wと2,000 Wの上限',
          },
          {
            url: 'https://www.dke.de/de/arbeitsfelder/energy/normenhinweise/faq-zur-dinvdev012695',
            title: 'DKE — DIN VDE V 0126-95に関するFAQ',
            description: '製品規格の上限：800 VA、通常のプラグで960 W、専用エネルギープラグで2,000 Wp',
          },
          {
            url: 'https://www.duh.de/presse/pressemitteilungen/pressemitteilung/deutsche-umwelthilfe-verklagt-vonovia-rechtswidrige-huerden-fuer-balkonkraftwerke-stoppen/',
            title: 'Deutsche Umwelthilfe（ドイツ環境援助協会）– 2026年9月17日のプレスリリース',
            description: 'Vonoviaの承諾契約に対するOberlandesgericht Hammでの差止訴訟、およびVonoviaの条件に関するDUHの説明',
          },
          {
            url: 'https://vdiv.de/news-details/gerichte-staerken-anspruch-auf-balkonkraftwerke-vermieter-muessen-zustimmen',
            title: 'VDIV – 裁判所がバルコニー発電の請求権を強化（2026年1月20日）',
            description: 'Amtsgericht Hamburg-Wandsbek判決（Az. 714 C 160/25）の要約と、貸主が課せる条件',
          },
          {
            url: 'https://www.haufe.de/immobilien/wirtschaft-politik/balkonkraftwerk-rechtsfaelle-fuer-mieter-und-vermieter_84342_603696.html',
            title: 'Haufe – Streit um Balkonkraftwerke vor Gericht',
            description: '判例の概観：Amtsgericht Köln、Amtsgericht Hamburg-Wandsbek、および区分所有に関するBGH判決V ZR 29/24',
          },
          {
            url: 'https://www.cleanthinking.de/?p=1074097',
            title: 'Cleanthinking – 借主、所有者とバルコニー発電（2026年10月18日）',
            description: '2024年の法律、判例、敷金などの未解決の論点の概観',
          },
          {
            url: 'https://www.buhl.de/vermieter-web/?p=18171',
            title: 'Vermieter-Web – バルコニー発電に対する貸主の同意（2026年10月23日）',
            description: 'Amtsgericht Dresdenの2026年5月18日付判決（Az. 143 C 1125/25）に関する報道',
          },
          {
            url: 'https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2026/2026226.html',
            title: '連邦通常裁判所 — プレスリリースNr. 226/2026（2026年11月25日）',
            description: '判決VIII ZR 248/25：住宅協同組合、§ 554 BGBに基づく借主の請求権、プラグイン式設備の外観',
          },
          {
            url: 'https://recht.bund.de/bgbl/1/2024/306/VO.html',
            title: 'Bundesgesetzblatt 2024 I Nr. 306',
            description: '2024年10月10日の法律の公布（2024年10月16日公表）',
          },
          {
            url: 'https://www.gesetze-im-internet.de/woeigg/__44.html',
            title: '§ 44 WEG — Gesetze im Internet',
            description: '条文：裁判所は、必要だが行われなかった決議を行うことができる（第1項第2文）',
          },
          {
            url: 'https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/ErneuerbareEnergien/Solaranlagen/Balkon_table.html',
            title: 'Bundesnetzagentur — バルコニーソーラーFAQ（2025年2月21日版）',
            description: 'Marktstammdatenregisterへの登録、系統事業者への届出不要、インバーターの設定可能な最大出力',
          },
          {
            url: 'https://www.immowelt.de/ratgeber/news/balkonkraftwerk-2026-was-bei-vermieter-schuko-stecker-und-800-watt-gilt',
            title: 'Immowelt — バルコニーソーラーと貸主のガイド（2026年8月27日更新）',
            description: '一般的な申請書類と貸主への進め方',
          },
          {
            url: 'https://www.pv-magazine.de/2026/12/10/bundestag-stimmt-eeg-novelle-und-netzanschlusspaket-zu/',
            title: 'pv magazine — 連邦議会がEEG改正を可決（2026年12月10日）',
            description: 'EEG改正と系統接続パッケージの採決に関する記事',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ドイツの貸主はバルコニーソーラーを拒否できますか？',
            a: '正当な理由がなければできません。2024年10月17日以降、BGB第554条第1項は、プラグイン式ソーラー機器による発電に資する措置を求める権利を借主に認めています。この権利が認められないのは、借主の利益を考慮しても措置が貸主にとって受け入れがたい場合だけです。これは一般的な情報であり、法的助言ではありません。',
          },
          {
            q: '区分所有者は管理組合の決議が必要ですか？',
            a: '§ 20 (2) Nr. 5 WEGは、各所有者にプラグイン式ソーラー機器のための適切な構造変更を求める権利を与えており、実施方法は適切な管理の範囲内で管理組合が決定します。HaufeとCleanthinkingは、連邦通常裁判所（V ZR 29/24、2025年7月18日）が、決議なしに設置された外から明らかに見える設備について、管理組合が撤去を求めることを認めたと報じています。PromptQuorumは判決全文を読んでいませんので、管理者に確認し、設置前に決議を求めてください。',
          },
          {
            q: 'ドイツの大手貸主はバルコニーソーラーのプログラムを実施していますか？',
            a: 'ドイツの大手貸主が合計5万台超のプラグイン式機器を目標とするプログラムを進めているという報道について、PromptQuorumは一次情報を見つけられませんでした。これらの数字は未確認のものとして扱ってください。DUHによると（VDIVもこれを伝えています）、Vonoviaは2026年1月、Deutsche Umwelthilfeが支援した訴訟を受けて、アーヘンの借主の設置に留保なく同意しました。',
          },
          {
            q: 'EUの建築物指令は貸主にバルコニーソーラーの設置を義務づけていますか？',
            a: 'いいえ。改正EPBD（指令(EU) 2024/1275）は、新築建築物（ソーラー対応も必要）で太陽光の設置を標準とし、一部の既存の非住宅建築物で段階的に広げるものです。既存の賃貸住宅にプラグイン式ソーラー機器を求めてはいません。',
          },
          {
            q: '貸主は私のバルコニー設備に蓄電池を付けることを禁止できますか？',
            a: '争いがあります。drweb.deの2026年7月17日付の報道は、inside digitalを引用して、Vonoviaの技術ガイドラインが防火上の理由からバルコニー設備への蓄電池の設置を禁止していると伝え、Vonoviaがこの文書の真正性を認めたとしています。Deutsche UmwelthilfeとVerbraucherzentrale NRWは一律の禁止には問題があるとしています。同じ報道によると、Vonoviaは保険上の問題や建物の保護も理由に挙げ、このガイドラインは検査済みで適法だと説明しています。BGB第554条が蓄電池を含むかどうかは議論があります。書面で問い合わせ、助言を受けてください。これは法的助言ではありません。',
          },
          {
            q: 'ドイツでプラグイン式ソーラー機器にはどのような上限がありますか？',
            a: 'EEG第8条第5a項の簡易接続は、インバーター出力800 VA以下、モジュールの設置出力2 kW以下が対象です。製品規格DIN VDE V 0126-95では、通常の家庭用プラグでモジュール最大960 W、電気技術者が設置する専用エネルギープラグで最大2,000 Wpまで認められます。この規格は蓄電池付きの機器を対象としていません。',
          },
          {
            q: '貸主はバルコニーソーラーにどのような条件を付けられますか。',
            a: '不動産管理者の業界団体であるVDIVは、一般に認められる条件として、個人賠償責任保険の証明、規格適合部品、適切な設置、Marktstammdatenregisterへの登録、退去時の撤去を挙げています。Amtsgericht Hamburg-Wandsbek（2025年12月2日、Az. 714 C 160/25、未確定と報じられています）は、漠然とした責任リスクを理由とする一律の拒否を退けました。Cleanthinkingによれば、貸主が敷金を求められるかどうかは、まだどの裁判所も判断していません。これは一般的な情報であり、法的助言ではありません。',
          },
          {
            q: 'ドイツの裁判所はバルコニーソーラーの紛争について判断していますか。',
            a: 'はい。主に区裁判所の段階で、結果はまちまちです。Amtsgericht Hamburg-Wandsbekは漠然とした責任上の懸念に対して借主を支持した一方、Amtsgericht Köln（2024年12月13日、Az. 208 C 460/23）とAmtsgericht Dresden（2026年5月18日、Az. 143 C 1125/25）は、設置が安全上のリスクだった事案で貸主を支持しました。DUHによるVonoviaの承諾契約への差止訴訟は、Oberlandesgericht Hammに係属中です。いずれかに依拠する前に判決全文をご確認ください。2026年11月25日には、連邦通常裁判所（VIII ZR 248/25）が住宅協同組合の事案で、外観の変化だけでは撤去を正当化しないと判断しました。',
          },
          {
            q: '住宅協同組合は、見た目だけを理由にベランダ用ソーラーの撤去を求められますか？',
            a: '連邦通常裁判所によると、見た目だけを理由にはできません。2026年11月25日の判決（VIII ZR 248/25）では、プレスリリースNr. 226/2026の説明のとおり、外観の変化だけでは§ 554 BGBに基づく撤去を正当化できず、判断は個別事案ごとに行われます。この事案では、協同組合がバルコニーの腰壁の下への取り付けしか認めていなかったのに借主が設備を外側に取り付けましたが、裁判所はそれでも撤去の要求は認められないと判断しました。協同組合の主張によると、外部設置に反対する総会決議もこれを変えませんでした。PromptQuorumは判決全文ではなくプレスリリースを読み取りました。これは一般的な情報であり、法的助言ではありません。',
          },
          {
            q: '管理組合が拒否した場合、区分所有者には何ができますか？',
            a: '条文（2026年12月22日に読み取り）によると、§ 44 Abs. 1 Satz 2 WEGは、必要な決議が行われなかった場合に裁判所が決議を行うことを認めています。この方法が個別の事案に合うかどうかは法律上の問題です。HaufeとCleanthinkingは、決議なしの設置に関するBGH判決V ZR 29/24も報じているため、まず管理者に確認してください。これは一般的な情報であり、法的助言ではありません。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[バルコニーソーラーとは？](/ja/balcony-solar/what-is-balcony-solar) — 貸主・管理組合の許可に関するFAQを含みます',
          '[Balkonkraftwerk：ドイツのバルコニーソーラー規則](/ja/balcony-solar/balkonkraftwerk-germany-rules) — 登録、上限、ドイツの規制の枠組み',
          '[2027年のバルコニーソーラー用蓄電池：標準になるのか](/ja/balcony-solar/balcony-solar-battery-storage-standard-2027) — 貸主のガイドラインがぶつかる蓄電池のルール',
          '[バルコニーソーラーの登録方法](/ja/balcony-solar/how-to-register-balcony-solar) — 登録の手順',
        ],
      },
    },
  },
  ko: {
    theme: 'Balcony Solar Long-Tail',
    heroImage: '/images/balcony-solar-housing-associations-b2b-2027-overview-hero-ko.webp',
    title: '2027년 임대인과 주택협회를 위한 발코니 태양광',
    seoTitle: '임대인·주택협회를 위한 발코니 태양광: 법적 권리와 규정',
    intro: '독일에서는 세입자와 구분소유자가 2024년 10월 17일부터 플러그인 태양광 장치("Steckersolargeräte")를 요구할 법적 권리를 갖습니다. 이로써 임대인의 질문은 "설치해도 되는가"에서 "어떤 조건으로, 어떻게 하는가"로 옮겨 갔습니다. 이 글은 법이 정하는 내용, 임대인과 관리조합이 요구할 수 있는 것, 대형 임대인(Vonovia)의 대응, EU 건축물 지침이 요구하는 것과 요구하지 않는 것을 설명합니다. 독일에 관한 일반 정보이며 법률 자문이 아닙니다.',
    metaDescription: '2024년 10월부터 독일 세입자와 구분소유자는 플러그인 태양광 장치를 요구할 수 있습니다. 임대인이 요구할 수 있는 것과 EU EPBD의 내용을 정리합니다.',
    publishDate: '2026-07-18',
    dateModified: '2026-12-22',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    audience: '플러그인 태양광을 검토하는 독일의 임대인, 부동산 관리자, 주택협회, 세입자',
    primaryTerm: '임대인 및 주택협회를 위한 발코니 태양광',
    targetKeywords: ['발코니 태양광 임대인', '독일 발코니 태양광 세입자 권리', '발코니 태양광 주택협회'],
    leadAnswerBlock: '**2024년 10월 17일부터 독일 세입자는 § 554 BGB에 따라, 구분소유자는 § 20 Abs. 2 Nr. 5 WEG에 따라 플러그인 태양광 장치에 대한 임대인의 동의를 요구할 수 있습니다. 2026년 11월 25일 연방대법원은 보도자료에서 주택협동조합이 외관만을 이유로 철거를 요구할 수 없다고 판단했다고 밝혔습니다.**',
    quickAnswerTop: {
      ko: {
        question: '독일의 임대인이나 주택협회는 발코니 태양광을 거부할 수 있습니까?',
        answer: '정당한 사유 없이는 안 됩니다. 2024년 10월 17일부터 BGB 제554조(세입자)와 WEG 제20조 제2항 제5호(구분소유자)가 플러그인 태양광 장치를 다룹니다. 세입자는 세입자의 이익을 고려하더라도 임대인에게 기대하기 어려운 조치가 아닌 한 동의를 요구할 수 있습니다. 임대인과 관리조합은 장치 설치 방식에 대한 요건을 정할 수 있지만 권리를 공동화할 만큼 엄격해서는 안 됩니다. 이 권리가 배터리에도 미치는지는 다툼이 있습니다.',
        bullets: [
          '세입자: BGB 제554조 제1항, 구분소유자: WEG 제20조 제2항 제5호. 둘 다 2024년 10월 17일부터 시행',
          '거부하려면 세입자의 이익을 고려하더라도 조치가 임대인에게 기대하기 어려워야 합니다. 이 글은 개별 사안에 대해 어떤 주장도 하지 않습니다',
          '임대인과 관리조합은 설치 규칙을 정할 수 있으나, Haufe에 따르면 그 요건이 과도해서는 안 됩니다',
          '연방대법원(VIII ZR 248/25, 2026년 11월 25일)은 주택협동조합 사건에서 외관 변화만으로는 철거를 정당화할 수 없다고 판단했으며, 판단은 개별 사안별로 이루어집니다(BGH 보도자료 Nr. 226/2026)',
          'Vonovia는 2026년 1월 Deutsche Umwelthilfe(DUH)가 지원한 소송 이후 아헨 세입자의 설치에 유보 없이 동의했습니다. drweb.de의 2026년 7월 17일 보도는 inside digital을 인용하여 Vonovia의 기술 지침이 화재 방지를 이유로 발코니 설비에 배터리 저장장치를 금지한다고 전하며 Vonovia가 해당 문서가 진본임을 확인했다고 밝힙니다. Deutsche Umwelthilfe와 Verbraucherzentrale NRW는 일괄 금지가 문제라고 봅니다. 같은 보도에 따르면 Vonovia는 보험 문제와 건물 보호도 이유로 들며 해당 지침이 검토를 거쳤고 적법하다고 설명합니다',
          'EPBD(지침 (EU) 2024/1275)는 신축 건물과 일부 기존 비주거 건물에서 태양광을 표준으로 삼으며, 임대인에게 플러그인 태양광 설치를 의무화하지 않습니다',
          '판례는 많지 않고 대부분 지방법원 수준입니다. 막연한 책임 우려는 배척되었지만(Amtsgericht Hamburg-Wandsbek, 2025년 12월), 설치가 안전하지 않았던 사건에서는 임대인이 승소했습니다(Amtsgericht Köln, Amtsgericht Dresden). DUH는 Vonovia의 허가 계약에 대한 금지 소송을 Oberlandesgericht Hamm에 제기했습니다(2026년 9월 17일 발표, 판결 보도 없음)',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: '핵심 요약', anchor: '#key-takeaways', },
      { label: '독일 법이 세입자와 구분소유자에게 주는 것', anchor: '#legal-claim', },
      { label: 'EU 건축물 지침이 플러그인 태양광을 의무화하지 않는 이유', anchor: '#regulatory-driver', },
      { label: '대형 임대인이 요청을 다루는 방식', anchor: '#landlord-practice', },
      { label: '지금까지 법원과 판례가 말하는 내용', anchor: '#court-practice', },
      { label: '임대인과 관리조합이 요구할 수 있는 것, 세입자가 할 일', anchor: '#landlord-rules', },
      { label: '대량 조달 채널', anchor: '#b2b-channel', },
      { label: '출처', anchor: '#sources', },
      { label: '자주 묻는 질문', anchor: '#faq', },
      { label: '관련 자료', anchor: '#related-reading', },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '2024년 10월 17일부터 BGB 제554조 제1항은 세입자에게, WEG 제20조 제2항 제5호는 구분소유자에게 플러그인 태양광 장치로 발전하는 데 도움이 되는 조치를 요구할 권리를 인정합니다.',
          '세입자의 청구권이 성립하지 않는 것은 세입자의 이익을 고려하더라도 조치가 임대인에게 기대하기 어려운 경우뿐입니다(BGB 제554조). 세입자에게 불리하게 이와 달리 정한 합의는 무효입니다.',
          '임대인과 소유자 공동체는 장치의 설치 방식에 대해 발언권을 가지지만, 요구가 과도해서는 안 됩니다. 법 조문은 공동체 결의가 형식상 필요한지 밝히고 있지 않습니다. 2025년 7월 연방대법원(BGH) 판결에 관한 보도에 따르면, 결의 없이 외부에서 뚜렷하게 보이게 설치한 경우 철거를 요구받을 수 있습니다. 따라서 관리자에게 문의하고 설치 전에 결의를 신청하시기 바랍니다.',
          '2026년 11월 25일 연방대법원(VIII ZR 248/25)은 주택협동조합 사건에서, § 554 BGB에 따른 청구권이 있는 세입자에게 협동조합이 허용한 모습과 다르다는 이유만으로 플러그인 설비의 철거를 강제할 수 없다고 판단했으며, 판단은 개별 사안별로 이루어집니다. PromptQuorum은 판결 전문이 아니라 보도자료를 읽었습니다.',
          'Vonovia는 2026년 1월 아헨 세입자의 설치에 유보 없이 동의했습니다. drweb.de의 2026년 7월 17일 보도는 inside digital을 인용하여 Vonovia의 기술 지침이 화재 방지를 이유로 발코니 설비에 배터리 저장장치를 금지한다고 전하며 Vonovia가 해당 문서가 진본임을 확인했다고 밝힙니다. Deutsche Umwelthilfe와 Verbraucherzentrale NRW는 일괄 금지가 문제라고 봅니다. 같은 보도에 따르면 Vonovia는 보험 문제와 건물 보호도 이유로 들며 해당 지침이 검토를 거쳤고 적법하다고 설명합니다.',
          'EU 건축물 지침은 임대인에게 플러그인 태양광 설치를 의무화하지 않으며, 임대인 프로그램이 5만 대를 넘는다는 보도에 대해 PromptQuorum은 1차 출처를 찾지 못했습니다.',
          '판례는 많지 않고 대부분 지방법원 수준입니다. 한 법원은 막연한 책임 우려를 배척했고(Amtsgericht Hamburg-Wandsbek, 2025년 12월), 설치가 안전하지 않았던 사건에서는 다른 법원들이 임대인의 손을 들어 주었습니다(Amtsgericht Köln, Amtsgericht Dresden). 2026년 9월 17일 DUH는 Vonovia의 표준 허가 계약에 대한 금지 소송을 Oberlandesgericht Hamm에 제기했다고 발표했으며, 판결은 보도되지 않았습니다.',
        ],
      },
      legalClaim: {
        id: 'legal-claim',
        title: '독일 법이 세입자와 구분소유자에게 주는 것',
        content: [
          '**2024년 10월 17일부터 독일 법은 플러그인 태양광 장치를 세입자와 구분소유자가 요구할 수 있는 조치에 포함합니다.** BGB 제554조 제1항은 장애인 접근성, 전기차 충전, 침입 방지와 함께, 플러그인 태양광 장치("Steckersolargeräte")를 이용한 발전에 도움이 되는 구조 변경을 허용해 달라고 세입자가 임대인에게 요구할 수 있게 합니다. 세입자의 이익을 고려하더라도 그 변경이 임대인에게 기대하기 어려우면 청구권은 성립하지 않습니다. 같은 조 제2항에 따라 세입자에게 불리하게 이와 달리 정한 합의는 무효입니다. 세입자는 특별 담보 제공에 동의할 수 있으며, 이때 BGB 제551조 제3항이 준용됩니다. 이 법은 2024년 10월 16일자 Bundesgesetzblatt 2024 I Nr. 306으로 공포되었고, Haufe와 Cleanthinking에 따르면 2024년 10월 17일 시행되었습니다.',
          '**§ 20 (2) Nr. 5 WEG는 각 구분소유자에게 같은 종류의 청구권을 부여합니다.** 실행 방법은 적정한 관리의 범위 안에서 공동체가 결정합니다. Haufe는 정당한 이유 없이 동의를 거부할 수 없게 되었고, 소유자와 임대인이 설치 방식에 대해 발언권을 가지며, 요구가 과도해서는 안 된다고 지적합니다. 법 조문은 결의가 형식상 여전히 필요한지 밝히고 있지 않습니다. Haufe와 Cleanthinking은 연방대법원(BGH, 2025년 7월 18일, V ZR 29/24)이 결의 없이 설치된, 외부에서 뚜렷하게 보이는 플러그인 설비에 대해 공동체가 철거를 요구하도록 허용했다고 보도합니다. PromptQuorum은 판결 전문을 읽지 않았고 어느 시점의 법이 적용되었는지에 대한 1차 출처도 없으므로, 관리자에게 문의하고 설치 전에 결의를 신청하시기 바랍니다. § 44 Abs. 1 Satz 2 WEG에 따라 필요한 결의가 이루어지지 않은 경우 법원이 결의를 대신할 수 있습니다. PromptQuorum은 § 554 BGB, § 20 WEG, § 44 WEG를 2026년 12월 22일 gesetze-im-internet.de에서 읽었습니다.',
        ],
      },
      regulatoryDriver: {
        id: 'regulatory-driver',
        title: 'EU 건축물 지침이 플러그인 태양광을 의무화하지 않는 이유',
        content: [
          '**EU 건축물 지침은 임대인에게 발코니 태양광 설치를 의무화하지 않습니다.** 개정 건축물 에너지 성능 지침 (EU) 2024/1275는 2024년 5월 28일 발효되었고, 각국의 국내법 반영 기한은 2026년 5월 29일이었습니다. 유럽연합 집행위원회는 태양광 설치가 신축 건물(태양광 설치 준비도 갖춰야 함)에서는 표준이 되고, 일부 기존 비주거 건물에서는 적절한 경우 단계적으로 확대된다고 설명합니다. 두 범주 모두 기존 임대 주택 발코니의 플러그인 장치는 아닙니다.',
          '독일의 대형 임대인이 합계 5만 대가 넘는 플러그인 장치를 목표로 한 프로그램을 운영한다는 보도나, 네덜란드·오스트리아·프랑스의 "부상하는" 기관 프로그램에 대해서는 PromptQuorum이 1차 출처를 찾지 못했습니다. 이런 수치는 확인되지 않은 것으로 취급하십시오.',
        ],
      },
      landlordPractice: {
        id: 'landlord-practice',
        title: '대형 임대인이 요청을 다루는 방식',
        content: [
          '**대형 임대인은 사안별로 판단하며, 그 관행에는 다툼이 있습니다.** 2026년 1월 Vonovia는 Deutsche Umwelthilfe(DUH)가 지원한 소송 이후 아헨 세입자의 발코니 설비에 "유보 없이" 동의했습니다. DUH에 따르면 Vonovia는 그 전까지 풍하중 계산, 구조 증명, 수직 유리 규격 준수를 요구했습니다. DUH는 Vonovia가 설치 규칙을 수정하기를 요구합니다.',
          '**drweb.de의 2026년 7월 17일 보도는 inside digital을 인용하여 Vonovia의 기술 지침이 화재 방지를 이유로 발코니 설비에 배터리 저장장치를 금지한다고 전하며 Vonovia가 해당 문서가 진본임을 확인했다고 밝힙니다. Deutsche Umwelthilfe와 Verbraucherzentrale NRW는 일괄 금지가 문제라고 봅니다. 같은 보도에 따르면 Vonovia는 보험 문제와 건물 보호도 이유로 들며 해당 지침이 검토를 거쳤고 적법하다고 설명합니다.** 이는 제3자가 전하는 입장이며, 저장장치에 대한 법원 판결이 아닙니다. 저장장치 규정은 [2027년 발코니 태양광 배터리](/ko/balcony-solar/balcony-solar-battery-storage-standard-2027)를 참고하십시오.',
          '**2026년 9월 17일 DUH는 Vonovia의 표준 허가 계약(「Gestattungsvereinbarung」)에 대한 금지 소송을 Oberlandesgericht Hamm에 제기했다고 발표했으며, 그 시점에 판결은 보도되지 않았습니다.** DUH에 따르면 실외 콘센트가 있는 세입자는 계약에 서명하고 현장 점검을 받아들이며, 발견된 하자의 비용을 부담하고 Vonovia의 책임을 면제해야 합니다. 실외 콘센트가 없는 세입자에게는 실내 천공이나 케이블 배선이 원칙적으로 허용되지 않습니다. 이는 Vonovia의 조건에 대한 DUH의 설명이며, 이 소송에 대한 Vonovia의 입장은 확인하지 못했습니다.',
        ],
      },
      courtPractice: {
        id: 'court-practice',
        title: '지금까지 법원과 판례가 말하는 내용',
        content: [
          '**2026년 11월 25일 연방대법원(BGH, VIII ZR 248/25)은 주택협동조합이 협동조합이 허용한 모습과 다르다는 이유만으로 세입자에게 플러그인 설비의 철거를 강제할 수 없다고 판단했습니다.** BGH 보도자료 Nr. 226/2026에 따르면 협동조합은 발코니 난간벽 아래에 시각적 방해 없이 설치하는 데 동의했으나 세입자는 설비를 바깥쪽에 설치했습니다. Amtsgericht Riesa(2024년 9월 27일, Az. 6 C 227/24)는 협동조합의 손을 들어주었고, Landgericht Dresden(2025년 8월 5일, Az. 4 S 301/24)은 이를 파기했으며, BGH는 협동조합의 상고를 기각했습니다. 보도자료에 따르면 세입자가 § 554 Abs. 1 Satz 1 BGB에 따른 청구권을 가지므로 철거 요구는 § 242 BGB에 의해 막힙니다. 외관 변화만으로는 곧바로 부당하다고 볼 수 없고 개별 사안별로 판단하며, \'누더기\' 우려나 추상적인 눈부심 위험만으로는 충분하지 않았습니다. 협동조합 세입자도 원칙적으로 § 554 BGB를 원용할 수 있으며, 협동조합의 주장에 따르면 외부 설치에 반대하는 총회 결의도 이 사건에서는 청구권을 막지 못했고, BGH는 예외적인 경우를 열어 두었습니다. PromptQuorum은 2026년 12월 22일에 보도자료를 읽었으며 판결 전문은 읽지 않았으므로, 세부 사항에 의존하기 전에 서면 이유를 확인하시기 바랍니다.',
          '**지금까지 보도된 사건에서 법원은 설치 방식에 관한 조건을 받아들이고 일괄적인 거부를 배척했습니다. 판례는 많지 않고 대부분 지방법원 수준입니다.** Amtsgericht Hamburg-Wandsbek(2025년 12월 2일, Az. 714 C 160/25)은 막연한 책임 또는 외관 우려만으로는 철거 청구가 정당화되지 않는다고 보았고, Cleanthinking에 따르면 새로운 제품 규격을 근거로 일반 실외 콘센트 연결을 허용했습니다. Haufe와 VDIV는 이 판결이 아직 확정되지 않았다고 보도했습니다.',
          '**설치가 안전하지 않았던 경우 법원이 임대인의 손을 들어 준 사례도 있습니다.** Amtsgericht Köln(2024년 12월 13일, Az. 208 C 460/23)은 동의 없이 발코니 난간 바깥쪽에 건 모듈 두 장에 대해 폭풍 시 위험을 이유로 세입자에게 철거를 명령했습니다. Cleanthinking(2026년 10월 18일)에 따르면 항소는 Landgericht Köln에 계류 중입니다. Amtsgericht Dresden(2026년 5월 18일, Az. 143 C 1125/25)은 모듈 두 장이 난간 위로 튀어나와 약 4 cm의 틈이 생겼고 임대인이 아이들이 끼일 수 있다고 주장한 사건에서 세입자의 청구를 기각했으며, 법원이 이를 받아들였습니다(Vermieter-Web, 2026년 10월 23일 보도).',
          '**부동산 관리자 업계 단체인 VDIV는 임대인이 일반적으로 요구할 수 있는 조건을 다음과 같이 정리합니다.** 개인 배상책임보험 증빙, 규격에 맞는 부품, 적절한 설치, Marktstammdatenregister 등록, 퇴거 시 철거입니다. Cleanthinking에 따르면 임대인이 보증금을 요구할 수 있는지는 아직 어느 법원도 판단하지 않았습니다. 이는 2차 보도이며 법률 자문이 아닙니다. 어느 것에든 의존하기 전에 판결 전문을 확인하시기 바랍니다.',
        ],
      },
      landlordRules: {
        id: 'landlord-rules',
        title: '임대인과 관리조합이 요구할 수 있는 것, 세입자가 할 일',
        content: [
          '**장치를 설치하는 방식에 대한 규칙은 허용되지만, 권리를 공동화하는 규칙은 허용되지 않습니다.** 장치 자체는 법과 제품 표준으로 제한됩니다. EEG 제8조 5a항의 간소화 연결은 인버터 출력 800 VA 이하, 모듈 설치 용량 2 kW 이하에 적용되고, 제품 표준 DIN VDE V 0126-95는 일반 가정용 플러그에서 모듈 최대 960 W, 전기기술자가 설치하는 특수 에너지 플러그에서 최대 2,000 Wp를 허용합니다. 운영자는 Marktstammdatenregister에 직접 장치를 등록합니다(기술 정보 5가지). Solarpaket I(2024년 5월) 이후 전력망 사업자에 직접 알릴 필요는 없습니다.',
          '**세입자의 실무 순서는 서면으로 요청하고, 장치와 설치 방식을 명시하고, 합리적인 설치 규칙을 따르겠다고 제안하고, 답변을 보관하는 것입니다.** 이유 없이 동의가 거부되면 소비자 상담센터와 세입자 단체가 도움을 줄 수 있습니다. 이는 일반 정보이며 법률 자문이 아닙니다.',
          '**VDIV가 일반적으로 허용되는 조건으로 꼽는 것은 한정적이고 구체적입니다.** 개인 배상책임보험 증빙, 규격에 맞는 부품, 적절한 설치, 등록, 퇴거 시 철거입니다. 실제 안전상 결함이 있으면 거부의 근거가 될 수 있습니다. 위에서 보도한 세입자 패소 사례는 바깥쪽에 걸었거나 난간 위로 튀어나온 모듈에 관한 것이었으므로, 신청서에 설치 방식을 정확히 기재하시기 바랍니다. 이는 일반 정보이며 법률 자문이 아닙니다.',
          '**신청서에 담을 내용과 연방네트워크청이 출력을 세는 방식.** Immowelt 가이드(2026년 8월 27일 갱신)는 데이터시트, 설치 예정 위치 스케치, 고정 방식 정보를 신청서에 첨부할 서류로 들고 허가를 받은 뒤에 설치하라고 권합니다. Cleanthinking에 따르면 구분소유자는 신청을 소유자 집회 안건에 올립니다. 연방네트워크청(Bundesnetzagentur) FAQ(2025년 2월 21일 기준, 2026년 12월 22일에 읽음)는 800 VA 한도에 인버터에 설정할 수 있는 최대 출력이 적용되며 Marktstammdatenregister 등록이 여전히 필요하다고 밝힙니다. pv magazine(2026년 12월 10일)에 따르면 연방의회는 EEG 개정안을 가결했습니다. 기사는 12월 18일을 연방참사원(Bundesrat)의 가능한 처리 일자로 언급하지만 PromptQuorum은 그 결과를 따라가지 않았습니다(기사는 플러그인 태양광을 언급하지 않습니다). 따라서 § 8 Abs. 5a EEG의 수치에 의존하기 전에 최종 조문을 읽으시기 바랍니다. 이는 일반 정보이며 법률 자문이 아닙니다.',
        ],
      },
      b2bChannel: {
        id: 'b2b-channel',
        title: '대량 조달 채널',
        content: [
          '**원칙적으로 주택협회는 제조사와 설치업체에 일반 소비자 소매와는 다른 판매 채널입니다.** 기본 계약과 대량 주문은 더 크고 장기적인 주문을 뜻할 수 있습니다. 다만 PromptQuorum이 읽은 출처에서 독일의 주된 경로는 여전히 BGB 제554조에 따른 세입자의 요청이며, 임대인이 설치하는 프로그램이나 대수는 찾지 못했습니다. 주택협동조합도 또 하나의 경로로, 2026년 11월 25일 BGH 보도자료(VIII ZR 248/25)에 따르면 협동조합 세입자도 원칙적으로 § 554 BGB를 원용할 수 있습니다. 한국에 대해서는 [ESG경제](https://www.esgeconomy.com/news/articleView.html?idxno=15470)(2026년 5월 11일)가 정부가 올해 추가경정예산안에 발코니 태양광 사업 예산 375억 원을 반영해 약 10만 가구 보급을 추진 중이며, 아파트 외벽 사용에 대한 입주민 동의 문제가 과제로 남아 있다고 보도했습니다. 자세한 내용은 [한국의 발코니 태양광](/ko/balcony-solar/balcony-solar-south-korea)을 참고하십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        links: [
          {
            url: 'https://www.gesetze-im-internet.de/bgb/__554.html',
            title: '§ 554 BGB — Gesetze im Internet',
            description: '법령 원문: 플러그인 태양광 장치를 위한 구조 변경에 대한 세입자의 청구권, 기대 가능성 판단, 무효가 되는 반대 합의',
          },
          {
            url: 'https://www.gesetze-im-internet.de/woeigg/__20.html',
            title: '§ 20 WEG — Gesetze im Internet',
            description: '법령 원문: 플러그인 태양광 장치를 위한 조치에 대한 구분소유자의 권리(제2항 제5호)',
          },
          {
            url: 'https://www.haufe.de/immobilien/verwaltung/balkonkraftwerk-das-gilt-fuer-weg-vermieter_258_626800.html',
            title: 'Haufe — Balkonkraftwerke: Das gilt für WEG & Vermieter',
            description: '2024년 10월 17일 법 개정과 임대인·관리조합이 요구할 수 있는 것에 대한 요약',
          },
          {
            url: 'https://www.duh.de/presse/pressemitteilungen/pressemitteilung/signalwirkung-fuer-hunderttausende-mieterinnen-und-mieter-vonovia-erlaubt-balkonkraftwerk-nach-recht/',
            title: 'Deutsche Umwelthilfe — 2026년 1월 7일 보도자료',
            description: 'Vonovia가 아헨 세입자의 발코니 설비에 유보 없이 동의',
          },
          {
            url: 'https://www.drweb.de/vonovia-balkonkraftwerk-speicher-verbot/',
            title: 'drweb.de — Vonovia와 발코니 태양광 저장장치(2026년 7월 17일)',
            description: '저장장치를 금지하는 Vonovia 기술 지침과 논란이 있는 평가에 관한 보도',
          },
          {
            url: 'https://energy.ec.europa.eu/topics/energy-efficiency/energy-efficient-buildings/energy-performance-buildings-directive_en',
            title: '유럽연합 집행위원회 — 건축물 에너지 성능 지침',
            description: '국내법 반영 기한 2026년 5월 29일, 신축 건물과 일부 기존 비주거 건물에서 표준이 되는 태양광',
          },
          {
            url: 'https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/gesetze-und-normen-fuer-steckersolar-was-gilt-was-gilt-noch-nicht-90740',
            title: 'Verbraucherzentrale — 플러그인 태양광의 법률과 표준',
            description: 'Marktstammdatenregister 등록, 800 W와 2,000 W 한도',
          },
          {
            url: 'https://www.dke.de/de/arbeitsfelder/energy/normenhinweise/faq-zur-dinvdev012695',
            title: 'DKE — DIN VDE V 0126-95 FAQ',
            description: '제품 표준 한도: 800 VA, 일반 플러그 960 W, 특수 에너지 플러그 2,000 Wp',
          },
          {
            url: 'https://www.duh.de/presse/pressemitteilungen/pressemitteilung/deutsche-umwelthilfe-verklagt-vonovia-rechtswidrige-huerden-fuer-balkonkraftwerke-stoppen/',
            title: 'Deutsche Umwelthilfe – 2026년 9월 17일 보도자료',
            description: 'Oberlandesgericht Hamm에서의 Vonovia 허가 계약에 대한 금지 소송, 그리고 Vonovia 조건에 대한 DUH의 설명',
          },
          {
            url: 'https://vdiv.de/news-details/gerichte-staerken-anspruch-auf-balkonkraftwerke-vermieter-muessen-zustimmen',
            title: 'VDIV – 법원이 발코니 태양광 청구권을 강화(2026년 1월 20일)',
            description: 'Amtsgericht Hamburg-Wandsbek 판결(Az. 714 C 160/25) 요약 및 임대인이 요구할 수 있는 조건',
          },
          {
            url: 'https://www.haufe.de/immobilien/wirtschaft-politik/balkonkraftwerk-rechtsfaelle-fuer-mieter-und-vermieter_84342_603696.html',
            title: 'Haufe – Streit um Balkonkraftwerke vor Gericht',
            description: '판례 개관: Amtsgericht Köln, Amtsgericht Hamburg-Wandsbek, 구분소유 공동체에 관한 BGH 판결 V ZR 29/24',
          },
          {
            url: 'https://www.cleanthinking.de/?p=1074097',
            title: 'Cleanthinking – 세입자, 소유자와 발코니 태양광(2026년 10월 18일)',
            description: '2024년 법, 판례, 보증금 같은 미해결 쟁점 개관',
          },
          {
            url: 'https://www.buhl.de/vermieter-web/?p=18171',
            title: 'Vermieter-Web – 발코니 태양광에 대한 임대인의 동의(2026년 10월 23일)',
            description: 'Amtsgericht Dresden 2026년 5월 18일 판결(Az. 143 C 1125/25)에 관한 보도',
          },
          {
            url: 'https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2026/2026226.html',
            title: '연방대법원 — 보도자료 Nr. 226/2026(2026년 11월 25일)',
            description: '판결 VIII ZR 248/25: 주택협동조합, § 554 BGB에 따른 세입자의 청구권, 플러그인 설비의 외관',
          },
          {
            url: 'https://recht.bund.de/bgbl/1/2024/306/VO.html',
            title: 'Bundesgesetzblatt 2024 I Nr. 306',
            description: '2024년 10월 10일 법률의 공포(2024년 10월 16일 공표)',
          },
          {
            url: 'https://www.gesetze-im-internet.de/woeigg/__44.html',
            title: '§ 44 WEG — Gesetze im Internet',
            description: '법 조문: 법원은 필요하지만 이루어지지 않은 결의를 대신할 수 있음(제1항 제2문)',
          },
          {
            url: 'https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/ErneuerbareEnergien/Solaranlagen/Balkon_table.html',
            title: 'Bundesnetzagentur — 발코니 태양광 FAQ(2025년 2월 21일 기준)',
            description: 'Marktstammdatenregister 등록, 계통 운영자 신고 불필요, 인버터의 설정 가능한 최대 출력',
          },
          {
            url: 'https://www.immowelt.de/ratgeber/news/balkonkraftwerk-2026-was-bei-vermieter-schuko-stecker-und-800-watt-gilt',
            title: 'Immowelt — 발코니 태양광과 임대인 가이드(2026년 8월 27일 갱신)',
            description: '일반적인 신청 서류와 임대인에게 접근하는 방법',
          },
          {
            url: 'https://www.pv-magazine.de/2026/12/10/bundestag-stimmt-eeg-novelle-und-netzanschlusspaket-zu/',
            title: 'pv magazine — 연방의회, EEG 개정안 가결(2026년 12월 10일)',
            description: 'EEG 개정안과 계통 연결 패키지 표결에 관한 기사',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '독일 임대인은 발코니 태양광을 거부할 수 있습니까?',
            a: '정당한 사유 없이는 안 됩니다. 2024년 10월 17일부터 BGB 제554조 제1항은 플러그인 태양광 장치로 발전하는 데 도움이 되는 조치를 요구할 권리를 세입자에게 줍니다. 세입자의 이익을 고려하더라도 조치가 임대인에게 기대하기 어려운 경우에만 청구권이 성립하지 않습니다. 이는 일반 정보이며 법률 자문이 아닙니다.',
          },
          {
            q: '구분소유자는 관리조합 결의가 필요합니까?',
            a: '§ 20 (2) Nr. 5 WEG는 각 소유자에게 플러그인 태양광 장치를 위한 적절한 구조 변경을 청구할 권리를 부여하며, 실행 방법은 적정한 관리의 범위 안에서 공동체가 결정합니다. Haufe와 Cleanthinking은 연방대법원(V ZR 29/24, 2025년 7월 18일)이 결의 없이 설치된, 외부에서 뚜렷하게 보이는 설비에 대해 공동체가 철거를 요구하도록 허용했다고 보도합니다. 판결 전문은 읽지 않았으므로, 관리자에게 문의하고 설치 전에 결의를 신청하시기 바랍니다.',
          },
          {
            q: '독일의 대형 임대인은 발코니 태양광 프로그램을 운영합니까?',
            a: '독일의 대형 임대인이 합계 5만 대가 넘는 플러그인 장치를 목표로 한 프로그램을 운영한다는 보도에 대해서는 PromptQuorum이 1차 출처를 찾지 못했습니다. 이런 수치는 확인되지 않은 것으로 취급하십시오. Deutsche Umwelthilfe(DUH)에 따르면(VDIV도 이를 전합니다) Vonovia는 2026년 1월 DUH가 지원한 소송 이후 아헨 세입자의 설치에 유보 없이 동의했습니다.',
          },
          {
            q: 'EU 건축물 지침은 임대인에게 발코니 태양광 설치를 의무화합니까?',
            a: '아니요. 개정 EPBD(지침 (EU) 2024/1275)는 신축 건물(태양광 설치 준비도 갖춰야 함)에서 태양광 설치를 표준으로 삼고 일부 기존 비주거 건물에서 단계적으로 확대합니다. 기존 임대 주택에 플러그인 태양광 장치를 요구하지는 않습니다.',
          },
          {
            q: '임대인이 제 발코니 설비에 배터리를 금지할 수 있습니까?',
            a: '다툼이 있습니다. drweb.de의 2026년 7월 17일 보도는 inside digital을 인용하여 Vonovia의 기술 지침이 화재 방지를 이유로 발코니 설비에 배터리 저장장치를 금지한다고 전하며 Vonovia가 해당 문서가 진본임을 확인했다고 밝힙니다. Deutsche Umwelthilfe와 Verbraucherzentrale NRW는 일괄 금지가 문제라고 봅니다. 같은 보도에 따르면 Vonovia는 보험 문제와 건물 보호도 이유로 들며 해당 지침이 검토를 거쳤고 적법하다고 설명합니다. BGB 제554조가 저장장치를 포함하는지는 논란이 있습니다. 서면으로 문의하고 조언을 구하십시오. 이는 법률 자문이 아닙니다.',
          },
          {
            q: '독일에서 플러그인 태양광 장치에는 어떤 한도가 적용됩니까?',
            a: 'EEG 제8조 5a항의 간소화 연결은 인버터 출력 800 VA 이하, 모듈 설치 용량 2 kW 이하에 적용됩니다. 제품 표준 DIN VDE V 0126-95는 일반 가정용 플러그에서 모듈 최대 960 W, 전기기술자가 설치하는 특수 에너지 플러그에서 최대 2,000 Wp를 허용합니다. 이 표준은 저장장치가 포함된 장치를 다루지 않습니다.',
          },
          {
            q: '임대인은 발코니 태양광에 어떤 조건을 붙일 수 있나요?',
            a: '부동산 관리자 업계 단체인 VDIV는 일반적으로 허용되는 조건으로 개인 배상책임보험 증빙, 규격에 맞는 부품, 적절한 설치, Marktstammdatenregister 등록, 퇴거 시 철거를 꼽습니다. Amtsgericht Hamburg-Wandsbek(2025년 12월 2일, Az. 714 C 160/25, 아직 확정되지 않은 것으로 보도됨)은 막연한 책임 위험을 이유로 한 일괄 거부를 배척했습니다. Cleanthinking에 따르면 임대인이 보증금을 요구할 수 있는지는 아직 어느 법원도 판단하지 않았습니다. 이는 일반 정보이며 법률 자문이 아닙니다.',
          },
          {
            q: '독일 법원이 발코니 태양광 분쟁에 대해 판단한 적이 있나요?',
            a: '네, 주로 지방법원 수준이며 결과는 엇갈립니다. Amtsgericht Hamburg-Wandsbek은 막연한 책임 우려에 맞서 세입자의 손을 들어 주었고, Amtsgericht Köln(2024년 12월 13일, Az. 208 C 460/23)과 Amtsgericht Dresden(2026년 5월 18일, Az. 143 C 1125/25)은 설치가 안전상 위험이었던 사건에서 임대인의 손을 들어 주었습니다. DUH가 Vonovia의 허가 계약에 대해 제기한 금지 소송은 Oberlandesgericht Hamm에 계류 중입니다. 어느 것에든 의존하기 전에 판결 전문을 확인하시기 바랍니다. 2026년 11월 25일 연방대법원(VIII ZR 248/25)은 주택협동조합 사건에서 외관 변화만으로는 철거를 정당화할 수 없다고 판단했습니다.',
          },
          {
            q: '주택협동조합은 외관만을 이유로 발코니 태양광의 철거를 요구할 수 있나요?',
            a: '연방대법원에 따르면 외관만을 이유로는 안 됩니다. 2026년 11월 25일 판결(VIII ZR 248/25)에서, 보도자료 Nr. 226/2026이 설명하는 바로는 외관 변화만으로는 § 554 BGB에 따른 철거를 정당화할 수 없었으며, 이는 개별 사안별로 판단합니다. 이 사건에서 세입자는 협동조합이 발코니 난간벽 아래 설치만 허용했는데도 설비를 바깥쪽에 설치했지만, 법원은 그래도 철거 요구가 허용되지 않는다고 판단했습니다. 협동조합의 주장에 따르면 외부 설치에 반대하는 총회 결의도 이를 바꾸지 못했습니다. PromptQuorum은 판결 전문이 아니라 보도자료를 읽었습니다. 이는 일반 정보이며 법률 자문이 아닙니다.',
          },
          {
            q: '공동체가 거부하면 구분소유자는 무엇을 할 수 있나요?',
            a: '법 조문(2026년 12월 22일에 읽음)에 따르면 § 44 Abs. 1 Satz 2 WEG는 필요한 결의가 이루어지지 않은 경우 법원이 결의를 대신하도록 허용합니다. 이 경로가 개별 사안에 맞는지는 법적 판단의 문제이며, Haufe와 Cleanthinking은 결의 없는 설치에 관한 BGH 판결 V ZR 29/24도 보도하므로 먼저 관리자에게 문의하시기 바랍니다. 이는 일반 정보이며 법률 자문이 아닙니다.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[발코니 태양광이란?](/ko/balcony-solar/what-is-balcony-solar) — 임대인·관리조합 허가에 관한 FAQ 포함',
          '[Balkonkraftwerk: 독일 발코니 태양광 규정](/ko/balcony-solar/balkonkraftwerk-germany-rules) — 등록, 한도, 독일의 규제 배경',
          '[2027년 발코니 태양광 배터리: 표준이 되고 있습니까?](/ko/balcony-solar/balcony-solar-battery-storage-standard-2027) — 임대인 지침이 부딪히는 저장장치 규정',
          '[발코니 태양광 등록 방법](/ko/balcony-solar/how-to-register-balcony-solar) — 단계별 등록',
        ],
      },
    },
  },
  pt: {
    theme: 'Balcony Solar Long-Tail',
    heroImage: '/images/balcony-solar-housing-associations-b2b-2027-overview-hero-pt.webp',
    title: 'Energia solar de varanda para locadores e associações habitacionais em 2027',
    seoTitle: 'Solar de varanda: locadores e associações habitacionais',
    intro: 'Na Alemanha, inquilinos e condôminos têm desde 17 de outubro de 2024 um direito legal a dispositivos solares plug-in ("Steckersolargeräte"), o que desloca a pergunta do locador de "posso?" para "como e em que condições?". Esta página explica o que diz a lei, o que locadores e comunidades de proprietários podem exigir, como um grande locador (Vonovia) tratou os pedidos e o que a diretiva europeia de edifícios exige ou não exige. São informações gerais sobre a Alemanha, não aconselhamento jurídico.',
    metaDescription: 'Desde outubro de 2024, inquilinos e condôminos alemães podem reivindicar um dispositivo solar plug-in. O que locadores podem exigir e o que diz a EPBD.',
    publishDate: '2026-07-18',
    dateModified: '2026-12-22',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    audience: 'Locadores, administradores de imóveis, associações habitacionais e inquilinos na Alemanha avaliando solar plug-in',
    primaryTerm: 'energia solar de varanda para locadores e associações habitacionais',
    targetKeywords: [
      'energia solar de varanda proprietários',
      'balkonkraftwerk locador consentimento',
      'energia solar de varanda direitos do inquilino alemanha',
    ],
    leadAnswerBlock: '**Desde outubro de 2024, inquilinos (§ 554 BGB) e condôminos (§ 20 WEG) na Alemanha podem exigir autorização para instalar energia solar plug-in. Segundo seu comunicado, o Tribunal Federal de Justiça decidiu em 25 de novembro de 2026 que uma cooperativa não pode exigir remoção só pela aparência.**',
    quickAnswerTop: {
      pt: {
        question: 'Um locador ou associação habitacional na Alemanha pode recusar o solar de varanda?',
        answer: 'Não sem um motivo válido. Desde 17 de outubro de 2024, o § 554 BGB (inquilinos) e o § 20 (2) n.º 5 WEG (condôminos) abrangem dispositivos solares plug-in. Um inquilino pode pedir o consentimento, a menos que a medida seja irrazoável para o locador mesmo ponderando os interesses do inquilino. Locadores e comunidades ainda podem estabelecer requisitos sobre a fixação do dispositivo, mas não tão rígidos que esvaziem o direito. Se o direito se estende a baterias é objeto de disputa.',
        bullets: [
          'Inquilinos: § 554 (1) BGB; condôminos: § 20 (2) n.º 5 WEG; ambos em vigor desde 17 de outubro de 2024',
          'A recusa exige que a medida seja irrazoável para o locador mesmo ponderando os interesses do inquilino; esta página não faz afirmações sobre nenhum caso individual',
          'Locadores e comunidades podem estabelecer regras de fixação; segundo a Haufe, esses requisitos não devem ser excessivos',
          'O Tribunal Federal de Justiça (VIII ZR 248/25, 25 de novembro de 2026) decidiu, em um caso de cooperativa habitacional, que uma aparência alterada não justifica sozinha a remoção; a análise é feita caso a caso (comunicado de imprensa do BGH n.º 226/2026)',
          'A Vonovia concordou sem reservas com a instalação de um inquilino de Aachen em janeiro de 2026 após uma ação apoiada pela Deutsche Umwelthilfe. Uma reportagem do drweb.de de 17 de julho de 2026, citando o inside digital, cita a diretriz técnica da Vonovia como proibindo o armazenamento em baterias em instalações de varanda por motivos de proteção contra incêndio e informa que a Vonovia confirmou a autenticidade do documento; a Deutsche Umwelthilfe e a Verbraucherzentrale NRW consideram problemática uma proibição geral. Segundo o mesmo relatório, a Vonovia cita também questões de seguro e a proteção da estrutura do edifício e descreve a diretriz como examinada e conforme à lei',
          'A EPBD (Diretiva (UE) 2024/1275) faz da energia solar a norma para edifícios novos e certos edifícios não residenciais existentes; não obriga locadores a instalar solar plug-in',
          'A jurisprudência é escassa e vem sobretudo de tribunais locais: preocupações vagas de responsabilidade foram rejeitadas (Amtsgericht Hamburg-Wandsbek, dezembro de 2025), mas os locadores venceram quando a instalação era insegura (Amtsgericht Köln, Amtsgericht Dresden). A DUH ajuizou no Oberlandesgericht Hamm uma ação inibitória contra o acordo de autorização da Vonovia (anunciada em 17 de setembro de 2026; nenhuma decisão relatada)',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: '#key-takeaways', },
      { label: 'O que a lei alemã dá a inquilinos e condôminos', anchor: '#legal-claim', },
      { label: 'Por que a diretiva europeia de edifícios não obriga ao solar plug-in', anchor: '#regulatory-driver', },
      { label: 'Como grandes locadores tratam os pedidos', anchor: '#landlord-practice', },
      { label: 'O que os tribunais e a jurisprudência dizem até agora', anchor: '#court-practice', },
      { label: 'O que locadores e comunidades podem exigir, e o que inquilinos devem fazer', anchor: '#landlord-rules', },
      { label: 'O canal de compras em volume', anchor: '#b2b-channel', },
      { label: 'Fontes', anchor: '#sources', },
      { label: 'Perguntas frequentes', anchor: '#faq', },
      { label: 'Leituras relacionadas', anchor: '#related-reading', },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Desde 17 de outubro de 2024, o § 554 (1) BGB para inquilinos e o § 20 (2) n.º 5 WEG para condôminos dão direito a medidas destinadas à geração de eletricidade por dispositivos solares plug-in.',
          'O direito do inquilino só cai se a medida for irrazoável para o locador mesmo ponderando os interesses do inquilino (§ 554 BGB). Acordos em contrário que prejudiquem o inquilino são nulos.',
          'Locadores e condomínios mantêm voz sobre a forma de fixação do equipamento, mas as exigências não podem ser excessivas. O texto da lei não diz se uma deliberação do condomínio é formalmente exigida; relatos sobre uma decisão do Tribunal Federal de Justiça (BGH) de julho de 2025 indicam que uma instalação claramente visível sem deliberação pode ter a remoção determinada. Por isso, pergunte ao seu administrador e peça uma deliberação antes de instalar.',
          'Em 25 de novembro de 2026, o Tribunal Federal de Justiça (VIII ZR 248/25) decidiu, em um caso de cooperativa habitacional, que um inquilino com direito conforme o § 554 BGB não pode ser obrigado a remover um sistema plug-in apenas porque ele parece diferente do que a cooperativa havia permitido; a análise é feita caso a caso. A PromptQuorum leu o comunicado de imprensa, não a decisão completa.',
          'A Vonovia concordou sem reservas com a instalação de um inquilino de Aachen em janeiro de 2026. Uma reportagem do drweb.de de 17 de julho de 2026, citando o inside digital, cita a diretriz técnica da Vonovia como proibindo o armazenamento em baterias em instalações de varanda por motivos de proteção contra incêndio e informa que a Vonovia confirmou a autenticidade do documento; a Deutsche Umwelthilfe e a Verbraucherzentrale NRW consideram problemática uma proibição geral. Segundo o mesmo relatório, a Vonovia cita também questões de seguro e a proteção da estrutura do edifício e descreve a diretriz como examinada e conforme à lei.',
          'A diretiva europeia de edifícios não obriga os locadores a instalar energia solar plug-in, e a PromptQuorum não encontrou fonte primária para relatos de programas de locadores com mais de 50.000 unidades.',
          'A jurisprudência é escassa e vem sobretudo de tribunais locais: um tribunal rejeitou preocupações vagas de responsabilidade (Amtsgericht Hamburg-Wandsbek, dezembro de 2025), enquanto outros deram razão aos locadores quando a instalação era insegura (Amtsgericht Köln, Amtsgericht Dresden). Em 17 de setembro de 2026, a DUH anunciou uma ação inibitória contra o acordo de autorização padrão da Vonovia no Oberlandesgericht Hamm; nenhuma decisão havia sido relatada.',
        ],
      },
      legalClaim: {
        id: 'legal-claim',
        title: 'O que a lei alemã dá a inquilinos e condôminos',
        content: [
          '**Desde 17 de outubro de 2024, a lei alemã inclui dispositivos solares plug-in entre as medidas que inquilinos e condôminos podem exigir.** O § 554 (1) BGB permite ao inquilino pedir ao locador que autorize alterações estruturais destinadas à geração de eletricidade por dispositivos solares plug-in ("Steckersolargeräte"), ao lado de acessibilidade, recarga de veículos elétricos e proteção contra arrombamento. O direito cai se a alteração for irrazoável para o locador mesmo ponderando os interesses do inquilino. O § 554 (2) BGB torna nulos acordos em contrário que prejudiquem o inquilino. O inquilino pode concordar em prestar uma garantia especial, aplicando-se por analogia o § 551 (3) BGB. A lei foi promulgada no Bundesgesetzblatt 2024 I n.º 306, de 16 de outubro de 2024, e, segundo a Haufe e a Cleanthinking, entrou em vigor em 17 de outubro de 2024.',
          '**O § 20 (2) n.º 5 WEG dá a cada condômino o mesmo tipo de direito.** O condomínio decide sobre a execução dentro de uma administração regular. A Haufe observa que o consentimento não pode mais ser recusado sem motivo justo, que proprietários e locadores mantêm voz sobre a forma de fixação e que as exigências não podem ser excessivas. O texto da lei não diz se uma deliberação ainda é formalmente necessária; Haufe e Cleanthinking relatam que o Tribunal Federal de Justiça (BGH, 18 de julho de 2025, V ZR 29/24) permitiu que um condomínio exigisse a remoção de um sistema plug-in claramente visível instalado sem deliberação. A PromptQuorum não leu a decisão completa e não dispõe de fonte primária sobre qual versão da lei foi aplicada; por isso, pergunte ao seu administrador e peça uma deliberação antes de instalar. Segundo o § 44 (1) frase 2 WEG, um tribunal pode adotar uma deliberação necessária que não foi aprovada. A PromptQuorum leu o § 554 BGB, o § 20 WEG e o § 44 WEG em gesetze-im-internet.de em 22 de dezembro de 2026.',
        ],
      },
      regulatoryDriver: {
        id: 'regulatory-driver',
        title: 'Por que a diretiva europeia de edifícios não obriga ao solar plug-in',
        content: [
          '**A diretiva europeia de edifícios não obriga locadores a instalar solar de varanda.** A Diretiva reformulada de desempenho energético dos edifícios (UE) 2024/1275 entrou em vigor em 28 de maio de 2024, com prazo nacional de transposição até 29 de maio de 2026. A Comissão Europeia descreve a instalação de energia solar como a futura norma para edifícios novos, que também devem estar preparados para energia solar, e como uma implantação gradual em certos edifícios não residenciais existentes quando faz sentido. Nenhuma dessas categorias é um dispositivo plug-in na varanda de um imóvel alugado existente.',
          'A PromptQuorum não encontrou fonte primária para relatos de que grandes locadores alemães executam programas com metas somadas acima de 50.000 dispositivos plug-in, nem para programas institucionais «emergentes» nos Países Baixos, na Áustria e na França. Trate esses números como não confirmados.',
        ],
      },
      landlordPractice: {
        id: 'landlord-practice',
        title: 'Como grandes locadores tratam os pedidos',
        content: [
          '**Grandes locadores decidem caso a caso, e a prática é contestada.** Em janeiro de 2026, a Vonovia concordou "sem reservas" com o sistema de varanda de um inquilino de Aachen após uma ação apoiada pela Deutsche Umwelthilfe (DUH); segundo a DUH, a Vonovia havia exigido cálculos de carga de vento, comprovações estruturais e cumprimento de uma norma de envidraçamento vertical. A DUH quer que a Vonovia revise suas regras de instalação.',
          '**Uma reportagem do drweb.de de 17 de julho de 2026, citando o inside digital, cita a diretriz técnica da Vonovia como proibindo o armazenamento em baterias em instalações de varanda por motivos de proteção contra incêndio e informa que a Vonovia confirmou a autenticidade do documento; a Deutsche Umwelthilfe e a Verbraucherzentrale NRW consideram problemática uma proibição geral. Segundo o mesmo relatório, a Vonovia cita também questões de seguro e a proteção da estrutura do edifício e descreve a diretriz como examinada e conforme à lei.** São posições relatadas por terceiros, não decisões judiciais sobre armazenamento; para as regras de armazenamento, veja [Baterias para energia solar de varanda em 2027](/pt/balcony-solar/balcony-solar-battery-storage-standard-2027).',
          '**Em 17 de setembro de 2026, a DUH anunciou ter ajuizado no Oberlandesgericht Hamm uma ação inibitória contra o acordo de autorização padrão da Vonovia («Gestattungsvereinbarung»); nenhuma decisão havia sido relatada nessa data.** Segundo a DUH, inquilinos com tomada externa precisam assinar o acordo e aceitar uma inspeção no local, arcar com os custos de defeitos encontrados e isentar a Vonovia de responsabilidade, e furar paredes ou passar cabos por dentro, em regra, não é permitido a inquilinos sem tomada externa. São descrições da DUH sobre as condições da Vonovia; a PromptQuorum não encontrou nenhuma manifestação da Vonovia sobre a ação.',
        ],
      },
      courtPractice: {
        id: 'court-practice',
        title: 'O que os tribunais e a jurisprudência dizem até agora',
        content: [
          '**Em 25 de novembro de 2026, o Tribunal Federal de Justiça (BGH, VIII ZR 248/25) decidiu que uma cooperativa habitacional não pode obrigar um inquilino a remover um sistema plug-in apenas porque ele parece diferente do que a cooperativa havia permitido.** Segundo o comunicado de imprensa do BGH n.º 226/2026, a cooperativa havia consentido a fixação abaixo do parapeito da varanda sem prejuízo visual e o inquilino fixou o sistema do lado de fora; o Amtsgericht Riesa (27 de setembro de 2024, Az. 6 C 227/24) deu razão à cooperativa, o Landgericht Dresden (5 de agosto de 2025, Az. 4 S 301/24) reformou a sentença e o BGH negou provimento ao recurso de revisão da cooperativa. Segundo o comunicado, a exigência de remoção esbarra no § 242 BGB porque o inquilino tem um direito conforme o § 554 (1) frase 1 BGB; uma simples mudança de aparência não é, por si só, irrazoável e é avaliada caso a caso, e nem o receio de um «mosaico» visual nem um risco abstrato de ofuscamento bastaram. Inquilinos de cooperativas também podem, em princípio, invocar o § 554 BGB; segundo a alegação da cooperativa, uma deliberação de sua assembleia contra instalações externas não alterou nada neste caso, e o BGH deixou em aberto os casos excepcionais. A PromptQuorum leu o comunicado de imprensa em 22 de dezembro de 2026, não a decisão completa; consulte os fundamentos escritos antes de confiar nos detalhes.',
          '**Nos casos relatados até agora, os tribunais aceitaram condições sobre a forma de instalação e rejeitaram uma recusa genérica; a jurisprudência é escassa e vem sobretudo de tribunais locais.** Em 2 de dezembro de 2025, o Amtsgericht Hamburg-Wandsbek (Az. 714 C 160/25) entendeu que preocupações vagas de responsabilidade ou estética não justificavam um pedido de remoção e, segundo a Cleanthinking, apoiou-se na nova norma de produto para permitir a ligação a uma tomada externa comum. Haufe e VDIV relataram que a sentença ainda não era definitiva.',
          '**Os tribunais também decidiram a favor de locadores quando a instalação era insegura.** O Amtsgericht Köln (13 de dezembro de 2024, Az. 208 C 460/23) determinou que um inquilino retirasse dois módulos pendurados sem consentimento na parte externa do guarda-corpo da varanda, por causa do risco em tempestades; segundo a Cleanthinking (18 de outubro de 2026), o recurso está pendente no Landgericht Köln. O Amtsgericht Dresden (18 de maio de 2026, Az. 143 C 1125/25) rejeitou a ação de um inquilino cujos dois módulos ficavam acima do guarda-corpo e deixavam uma fresta de cerca de 4 cm na qual, segundo o locador, crianças poderiam ficar presas; o tribunal concordou, conforme relata o Vermieter-Web (23 de outubro de 2026).',
          '**A VDIV, associação setorial de administradores de imóveis, resume as condições que um locador em geral pode impor:** comprovante de seguro privado de responsabilidade civil, componentes em conformidade com a norma, instalação adequada, registro no Marktstammdatenregister e remoção na saída. Segundo a Cleanthinking, nenhum tribunal decidiu ainda se um locador pode exigir caução. São relatos secundários, não aconselhamento jurídico; consulte as decisões completas antes de se apoiar em qualquer uma delas.',
        ],
      },
      landlordRules: {
        id: 'landlord-rules',
        title: 'O que locadores e comunidades podem exigir, e o que inquilinos devem fazer',
        content: [
          '**Regras sobre como o dispositivo é fixado são permitidas; regras que esvaziam o direito não são.** O próprio dispositivo é limitado pela lei e pela norma de produto: a ligação simplificada do § 8(5a) da EEG abrange até 800 VA de potência do inversor e 2 kW de potência instalada em módulos, enquanto a norma de produto DIN VDE V 0126-95 permite até 960 W de módulos com uma tomada doméstica normal e até 2.000 Wp com uma tomada de energia especial instalada por um eletricista. O operador registra o dispositivo no Marktstammdatenregister (cinco dados técnicos); desde o Solarpaket I (maio de 2024), a operadora de rede não precisa mais ser informada diretamente.',
          '**Para inquilinos, a sequência prática é perguntar por escrito, nomear o dispositivo e o método de fixação, oferecer-se para seguir regras razoáveis de fixação e guardar a resposta.** Se o consentimento for recusado sem motivo, centros de defesa do consumidor e associações de inquilinos podem ajudar. São informações gerais, não aconselhamento jurídico.',
          '**As condições que a VDIV lista como em geral admissíveis são restritas e concretas:** comprovante de seguro privado de responsabilidade civil, componentes em conformidade com a norma, instalação adequada, registro e remoção na saída. Um defeito real de segurança pode justificar a recusa; as derrotas de inquilinos relatadas acima envolviam módulos pendurados do lado de fora ou acima do guarda-corpo, por isso descreva com precisão o método de fixação no seu pedido. São informações gerais, não aconselhamento jurídico.',
          '**O que um pedido deve conter e como a Agência Federal de Redes conta a potência.** O guia da Immowelt (atualizado em 27 de agosto de 2026) cita ficha técnica, croqui da posição prevista e dados do sistema de fixação como documentos a anexar ao pedido e aconselha instalar só após a autorização; segundo a Cleanthinking, os condôminos incluem o pedido na pauta da assembleia. As perguntas frequentes da Agência Federal de Redes (Bundesnetzagentur, versão de 21 de fevereiro de 2025, lidas em 22 de dezembro de 2026) indicam que, para o limite de 800 VA, vale a maior potência que pode ser ajustada no inversor e que o registro no Marktstammdatenregister continua exigido. Segundo a pv magazine (10 de dezembro de 2026), o Bundestag aprovou a reforma da EEG; a matéria cita 18 de dezembro como possível data do Bundesrat, cujo resultado a PromptQuorum não acompanhou (a matéria não menciona energia solar plug-in); por isso, leia o texto final antes de confiar nos valores do § 8 (5a) EEG. Esta é uma informação geral, não aconselhamento jurídico.',
        ],
      },
      b2bChannel: {
        id: 'b2b-channel',
        title: 'O canal de compras em volume',
        content: [
          '**Em princípio, as empresas de habitação são para fabricantes e instaladores um canal de venda diferente do varejo ao consumidor:** acordos-quadro e pedidos em grande volume poderiam significar pedidos maiores e mais duradouros. Nas fontes que a PromptQuorum leu, porém, o caminho principal na Alemanha continua sendo o pedido do inquilino com base no § 554 BGB, e a PromptQuorum não encontrou programas instalados por locadores nem números de unidades. As cooperativas habitacionais são outro caminho: segundo o comunicado de imprensa do BGH de 25 de novembro de 2026 (VIII ZR 248/25), seus inquilinos também podem, em princípio, invocar o § 554 BGB.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        links: [
          {
            url: 'https://www.gesetze-im-internet.de/bgb/__554.html',
            title: '§ 554 BGB – Gesetze im Internet',
            description: 'Texto legal: direito do inquilino a alterações para dispositivos solares plug-in, teste de razoabilidade, nulidade de acordos em contrário',
          },
          {
            url: 'https://www.gesetze-im-internet.de/woeigg/__20.html',
            title: '§ 20 WEG – Gesetze im Internet',
            description: 'Texto legal: direito do condômino a medidas para dispositivos solares plug-in (parágrafo 2 n.º 5)',
          },
          {
            url: 'https://www.haufe.de/immobilien/verwaltung/balkonkraftwerk-das-gilt-fuer-weg-vermieter_258_626800.html',
            title: 'Haufe – Balkonkraftwerke: Das gilt für WEG & Vermieter',
            description: 'Resumo da mudança legal de 17 de outubro de 2024 e do que locadores e comunidades podem exigir',
          },
          {
            url: 'https://www.duh.de/presse/pressemitteilungen/pressemitteilung/signalwirkung-fuer-hunderttausende-mieterinnen-und-mieter-vonovia-erlaubt-balkonkraftwerk-nach-recht/',
            title: 'Deutsche Umwelthilfe – comunicado de 7 de janeiro de 2026',
            description: 'A Vonovia concorda sem reservas com o sistema de varanda de um inquilino de Aachen',
          },
          {
            url: 'https://www.drweb.de/vonovia-balkonkraftwerk-speicher-verbot/',
            title: 'drweb.de – Vonovia e armazenamento em solar de varanda (17 de julho de 2026)',
            description: 'Reportagem sobre a diretriz técnica da Vonovia que proíbe armazenamento e a avaliação contestada',
          },
          {
            url: 'https://energy.ec.europa.eu/topics/energy-efficiency/energy-efficient-buildings/energy-performance-buildings-directive_en',
            title: 'Comissão Europeia – Diretiva de desempenho energético dos edifícios',
            description: 'Prazo de transposição de 29 de maio de 2026; energia solar como norma para edifícios novos e certos edifícios não residenciais existentes',
          },
          {
            url: 'https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/gesetze-und-normen-fuer-steckersolar-was-gilt-was-gilt-noch-nicht-90740',
            title: 'Verbraucherzentrale – Gesetze und Normen für Steckersolar',
            description: 'Registro no Marktstammdatenregister, limites de 800 W e 2.000 W',
          },
          {
            url: 'https://www.dke.de/de/arbeitsfelder/energy/normenhinweise/faq-zur-dinvdev012695',
            title: 'DKE – FAQ zur DIN VDE V 0126-95',
            description: 'Limites da norma de produto: 800 VA, 960 W com tomada normal, 2.000 Wp com tomada de energia especial',
          },
          {
            url: 'https://www.duh.de/presse/pressemitteilungen/pressemitteilung/deutsche-umwelthilfe-verklagt-vonovia-rechtswidrige-huerden-fuer-balkonkraftwerke-stoppen/',
            title: 'Deutsche Umwelthilfe — comunicado de imprensa de 17 de setembro de 2026',
            description: 'Ação inibitória contra o acordo de autorização da Vonovia no Oberlandesgericht Hamm; descrição da DUH das condições da Vonovia',
          },
          {
            url: 'https://vdiv.de/news-details/gerichte-staerken-anspruch-auf-balkonkraftwerke-vermieter-muessen-zustimmen',
            title: 'VDIV — Tribunais fortalecem o direito aos Balkonkraftwerke (20 de janeiro de 2026)',
            description: 'Resumo da sentença do Amtsgericht Hamburg-Wandsbek (Az. 714 C 160/25) e das condições que os locadores podem impor',
          },
          {
            url: 'https://www.haufe.de/immobilien/wirtschaft-politik/balkonkraftwerk-rechtsfaelle-fuer-mieter-und-vermieter_84342_603696.html',
            title: 'Haufe — Streit um Balkonkraftwerke vor Gericht',
            description: 'Panorama da jurisprudência: Amtsgericht Köln, Amtsgericht Hamburg-Wandsbek e a decisão do BGH V ZR 29/24 sobre condomínios',
          },
          {
            url: 'https://www.cleanthinking.de/?p=1074097',
            title: 'Cleanthinking — inquilinos, proprietários e energia solar de varanda (18 de outubro de 2026)',
            description: 'Visão geral da lei de 2024, da jurisprudência e de questões em aberto, como a caução',
          },
          {
            url: 'https://www.buhl.de/vermieter-web/?p=18171',
            title: 'Vermieter-Web — consentimento do locador para energia solar de varanda (23 de outubro de 2026)',
            description: 'Relato da sentença do Amtsgericht Dresden de 18 de maio de 2026 (Az. 143 C 1125/25)',
          },
          {
            url: 'https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2026/2026226.html',
            title: 'Bundesgerichtshof — comunicado de imprensa n.º 226/2026 (25 de novembro de 2026)',
            description: 'Decisão VIII ZR 248/25: cooperativa habitacional, direito do inquilino conforme o § 554 BGB, aparência de um sistema plug-in',
          },
          {
            url: 'https://recht.bund.de/bgbl/1/2024/306/VO.html',
            title: 'Bundesgesetzblatt 2024 I n.º 306',
            description: 'Promulgação da lei de 10 de outubro de 2024 (publicada em 16 de outubro de 2024)',
          },
          {
            url: 'https://www.gesetze-im-internet.de/woeigg/__44.html',
            title: '§ 44 WEG — Gesetze im Internet',
            description: 'Texto da lei: o tribunal pode adotar uma deliberação necessária não aprovada (par. 1, frase 2)',
          },
          {
            url: 'https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/ErneuerbareEnergien/Solaranlagen/Balkon_table.html',
            title: 'Bundesnetzagentur — perguntas frequentes sobre energia solar de varanda (versão de 21 de fevereiro de 2025)',
            description: 'Registro no Marktstammdatenregister, sem aviso à operadora de rede, maior potência ajustável do inversor',
          },
          {
            url: 'https://www.immowelt.de/ratgeber/news/balkonkraftwerk-2026-was-bei-vermieter-schuko-stecker-und-800-watt-gilt',
            title: 'Immowelt — guia sobre energia solar de varanda e locador (atualizado em 27 de agosto de 2026)',
            description: 'Documentos habituais de um pedido e como abordar o locador',
          },
          {
            url: 'https://www.pv-magazine.de/2026/12/10/bundestag-stimmt-eeg-novelle-und-netzanschlusspaket-zu/',
            title: 'pv magazine — Bundestag aprova a reforma da EEG (10 de dezembro de 2026)',
            description: 'Matéria sobre a votação da reforma da EEG e do pacote de conexão à rede',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Um locador pode recusar o solar de varanda na Alemanha?',
            a: 'Não sem um motivo válido. Desde 17 de outubro de 2024, o § 554 (1) BGB dá aos inquilinos um direito a medidas destinadas à geração de eletricidade por dispositivos solares plug-in. O direito só cai se a medida for irrazoável para o locador mesmo ponderando os interesses do inquilino. São informações gerais, não aconselhamento jurídico.',
          },
          {
            q: 'Os condôminos precisam de uma deliberação da comunidade?',
            a: 'O § 20 (2) n.º 5 WEG dá a cada proprietário direito a alterações estruturais adequadas para equipamentos solares plug-in, e o condomínio decide sobre a execução dentro de uma administração regular. Haufe e Cleanthinking relatam que o Tribunal Federal de Justiça (V ZR 29/24, 18 de julho de 2025) permitiu que um condomínio exigisse a remoção de um sistema claramente visível instalado sem deliberação. A PromptQuorum não leu a decisão completa; pergunte ao seu administrador e peça uma deliberação antes de instalar.',
          },
          {
            q: 'Grandes locadores alemães têm programas de solar de varanda?',
            a: 'A PromptQuorum não encontrou fonte primária para relatos de que grandes locadores alemães executam programas com metas somadas acima de 50.000 dispositivos plug-in. Trate esses números como não confirmados. Segundo a DUH, que o VDIV reproduz, a Vonovia concordou sem reservas com a instalação de um inquilino de Aachen em janeiro de 2026 após uma ação apoiada pela Deutsche Umwelthilfe.',
          },
          {
            q: 'A diretiva europeia de edifícios obriga locadores a instalar solar de varanda?',
            a: 'Não. A EPBD reformulada (Diretiva (UE) 2024/1275) faz das instalações solares a norma para edifícios novos, que também devem estar preparados para energia solar, e as implanta gradualmente em certos edifícios não residenciais existentes. Ela não exige dispositivos solares plug-in em imóveis alugados existentes.',
          },
          {
            q: 'Meu locador pode proibir uma bateria no meu sistema de varanda?',
            a: 'Isso é contestado. Uma reportagem do drweb.de de 17 de julho de 2026, citando o inside digital, cita a diretriz técnica da Vonovia como proibindo o armazenamento em baterias em instalações de varanda por motivos de proteção contra incêndio e informa que a Vonovia confirmou a autenticidade do documento; a Deutsche Umwelthilfe e a Verbraucherzentrale NRW consideram problemática uma proibição geral. Segundo o mesmo relatório, a Vonovia cita também questões de seguro e a proteção da estrutura do edifício e descreve a diretriz como examinada e conforme à lei. Se o § 554 BGB abrange armazenamento é discutido. Pergunte por escrito e busque orientação; isto não é aconselhamento jurídico.',
          },
          {
            q: 'Quais limites se aplicam a um dispositivo solar plug-in na Alemanha?',
            a: 'A ligação simplificada do § 8(5a) da EEG abrange até 800 VA de potência do inversor e 2 kW de potência instalada em módulos. A norma de produto DIN VDE V 0126-95 permite até 960 W de módulos com uma tomada doméstica normal e até 2.000 Wp com uma tomada de energia especial instalada por um eletricista. A norma não cobre dispositivos com armazenamento.',
          },
          {
            q: 'Que condições um locador pode impor à energia solar de varanda?',
            a: 'A VDIV, associação setorial de administradores de imóveis, resume como em geral admissíveis: comprovante de seguro privado de responsabilidade civil, componentes em conformidade com a norma, instalação adequada, registro no Marktstammdatenregister e remoção na saída. O Amtsgericht Hamburg-Wandsbek (2 de dezembro de 2025, Az. 714 C 160/25; relatado como ainda não definitivo) rejeitou uma recusa genérica baseada em riscos vagos de responsabilidade. Segundo a Cleanthinking, nenhum tribunal decidiu se um locador pode exigir caução. São informações gerais, não aconselhamento jurídico.',
          },
          {
            q: 'Os tribunais alemães já decidiram disputas sobre energia solar de varanda?',
            a: 'Sim, sobretudo em tribunais locais, e o quadro é misto. O Amtsgericht Hamburg-Wandsbek deu razão a um inquilino contra preocupações vagas de responsabilidade, enquanto o Amtsgericht Köln (13 de dezembro de 2024, Az. 208 C 460/23) e o Amtsgericht Dresden (18 de maio de 2026, Az. 143 C 1125/25) deram razão aos locadores quando a instalação representava risco de segurança. A ação inibitória da DUH contra o acordo de autorização da Vonovia está pendente no Oberlandesgericht Hamm. Consulte as decisões completas antes de se apoiar em qualquer uma delas. Em 25 de novembro de 2026, o Tribunal Federal de Justiça (VIII ZR 248/25) decidiu, em um caso de cooperativa habitacional, que uma aparência alterada não justifica sozinha a remoção.',
          },
          {
            q: 'Uma cooperativa habitacional pode exigir a remoção de um sistema de varanda apenas por causa da aparência?',
            a: 'Não apenas pela aparência, segundo o Tribunal Federal de Justiça. Na decisão de 25 de novembro de 2026 (VIII ZR 248/25), como descrita no comunicado de imprensa n.º 226/2026, uma aparência alterada não justificou sozinha a remoção conforme o § 554 BGB; a análise é feita caso a caso. Nesse caso, o inquilino havia fixado o sistema do lado de fora, embora a cooperativa só tivesse permitido a fixação abaixo do parapeito; o tribunal ainda assim considerou excluída a exigência de remoção. Segundo a alegação da cooperativa, uma deliberação de sua assembleia contra instalações externas não alterou isso. A PromptQuorum leu o comunicado de imprensa, não a decisão completa. Esta é uma informação geral, não aconselhamento jurídico.',
          },
          {
            q: 'O que os condôminos podem fazer se o condomínio recusar?',
            a: 'Segundo o texto da lei (lido em 22 de dezembro de 2026), o § 44 (1) frase 2 WEG permite que um tribunal adote uma deliberação necessária que não foi aprovada. Se esse caminho serve a um caso concreto é uma questão jurídica; Haufe e Cleanthinking relatam ainda a decisão do BGH V ZR 29/24 sobre instalações sem deliberação, por isso pergunte primeiro ao seu administrador. Esta é uma informação geral, não aconselhamento jurídico.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[O que é energia solar de varanda?](/pt/balcony-solar/what-is-balcony-solar) — inclui o FAQ sobre a permissão de locador e condomínio',
          '[Balkonkraftwerk: as regras da Alemanha](/pt/balcony-solar/balkonkraftwerk-germany-rules) — registro, limites e o quadro regulatório alemão',
          '[Baterias para energia solar de varanda em 2027: viram padrão?](/pt/balcony-solar/balcony-solar-battery-storage-standard-2027) — regras de armazenamento com que as diretrizes de locadores colidem',
          '[Como registrar a energia solar de varanda](/pt/balcony-solar/how-to-register-balcony-solar) — registro passo a passo',
        ],
      },
    },
  },
  zh: {
    theme: 'Balcony Solar Long-Tail',
    heroImage: '/images/balcony-solar-housing-associations-b2b-2027-overview-hero-zh.webp',
    title: '面向房东与住房协会的阳台光伏：2027年',
    seoTitle: '2027年房东与住房协会阳台光伏：租户权利与规则',
    intro: '在德国，租户和业主自2024年10月17日起依法有权要求安装插拔式光伏设备（“Steckersolargeräte”），这使房东的问题从“我可以吗？”变成了“怎么装、条件是什么？”。本页说明法律规定了什么、房东和业主委员会可以提出哪些要求、大型房东（Vonovia）如何处理申请，以及欧盟建筑指令要求和不要求什么。以下是关于德国的一般信息，不构成法律建议。',
    metaDescription: '2024年10月起，德国租户和业主有权要求安装插拔式光伏设备。房东可提出哪些要求、法院目前如何裁判，欧盟EPBD指令是否要求房东安装，以及租户的实际做法。',
    publishDate: '2026-07-18',
    dateModified: '2026-12-22',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    audience: '正在评估插拔式光伏的德国房东、物业管理人员、住房协会和租户',
    primaryTerm: '面向房东和住房协会的阳台光伏',
    targetKeywords: ['阳台光伏 房东', '德国阳台光伏 租户权利', '阳台光伏 住房协会'],
    leadAnswerBlock: '**自2024年10月17日起，德国租户可依据BGB第554条要求房东同意安装插拔式光伏设备，业主依据WEG第20条第2款第5项享有类似权利。2026年11月25日，联邦最高法院在新闻稿中表示，住房合作社不能仅因外观要求拆除。**',
    quickAnswerTop: {
      zh: {
        question: '德国的房东或住房协会可以拒绝阳台光伏吗？',
        answer: '没有正当理由不可以。自2024年10月17日起，BGB第554条（租户）和WEG第20条第2款第5项（业主）涵盖插拔式光伏设备。租户可以要求同意，除非在权衡租户利益后该措施仍对房东不可合理期待。房东和业主委员会仍可就设备安装方式提出要求，但不能严苛到使该权利落空。该权利是否延伸到电池存在争议。',
        bullets: [
          '租户：BGB第554条第1款；业主：WEG第20条第2款第5项；均自2024年10月17日起施行',
          '拒绝的前提是：在权衡租户利益后，该措施对房东仍不可合理期待；本页不对任何个案作出判断',
          '房东和业主委员会可以制定安装规则；据Haufe，这些要求不得过度',
          '联邦最高法院（VIII ZR 248/25，2026年11月25日）在一宗住房合作社案件中认定，外观变化本身不足以证明拆除有理；由法院逐案判断（BGH新闻稿Nr. 226/2026）',
          '2026年1月，在Deutsche Umwelthilfe（DUH）支持的诉讼之后，Vonovia无保留同意了亚琛一名租户的安装。drweb.de在2026年7月17日的报道援引inside digital，称Vonovia的技术指南以防火为由禁止在阳台系统上安装电池储能，并称Vonovia确认该文件属实；Deutsche Umwelthilfe和Verbraucherzentrale NRW认为一刀切的禁令有问题。同一报道称，Vonovia还提到保险问题和建筑本体保护，并称该指南已经审查且合法',
          'EPBD（指令(EU) 2024/1275）使太阳能成为新建建筑和部分现有非住宅建筑的常态；它并不要求房东安装插拔式光伏',
          '判例很少，且主要来自地方法院：含糊的责任顾虑被驳回（Amtsgericht Hamburg-Wandsbek，2025年12月），但在安装不安全时房东胜诉（Amtsgericht Köln、Amtsgericht Dresden）。DUH已就Vonovia的许可协议向Oberlandesgericht Hamm提起禁令之诉（2026年9月17日公布；尚无判决的报道）',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: '要点速览', anchor: '#key-takeaways', },
      { label: '德国法律赋予租户和业主的权利', anchor: '#legal-claim', },
      { label: '为什么欧盟建筑指令并未强制要求插拔式光伏', anchor: '#regulatory-driver', },
      { label: '大型房东如何处理申请', anchor: '#landlord-practice', },
      { label: '法院与判例目前的立场', anchor: '#court-practice', },
      { label: '房东和业主委员会可以提出哪些要求，租户该怎么做', anchor: '#landlord-rules', },
      { label: '批量采购渠道', anchor: '#b2b-channel', },
      { label: '资料来源', anchor: '#sources', },
      { label: '常见问题', anchor: '#faq', },
      { label: '相关阅读', anchor: '#related-reading', },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '自2024年10月17日起，BGB第554条第1款赋予租户、WEG第20条第2款第5项赋予业主要求采取有助于通过插拔式光伏设备发电的措施的权利。',
          '只有在权衡租户利益后该措施对房东仍不可合理期待时，租户的请求权才不成立（BGB第554条）。对租户不利且与该规定不一致的约定无效。',
          '房东和业主委员会对设备的安装方式仍有发言权，但要求不得过分。法条本身并未说明是否仍须形式上的业主决议；有关联邦最高法院（BGH）2025年7月判决的报道显示，未经决议安装且从外部明显可见的设备，可能被要求拆除。因此请先询问物业管理人，并在安装前申请决议。',
          '2026年11月25日，联邦最高法院（VIII ZR 248/25）在一宗住房合作社案件中认定，对享有BGB第554条请求权的租户，不能仅因插拔式设备的外观与合作社许可的不同就强制其拆除；由法院逐案判断。PromptQuorum阅读了新闻稿，而非判决全文。',
          '2026年1月，Vonovia无保留同意了亚琛一名租户的安装。drweb.de在2026年7月17日的报道援引inside digital，称Vonovia的技术指南以防火为由禁止在阳台系统上安装电池储能，并称Vonovia确认该文件属实；Deutsche Umwelthilfe和Verbraucherzentrale NRW认为一刀切的禁令有问题。同一报道称，Vonovia还提到保险问题和建筑本体保护，并称该指南已经审查且合法。',
          '欧盟建筑指令并不要求房东安装插拔式光伏，关于房东计划达到5万套以上的报道，PromptQuorum没有找到一手来源。',
          '判例很少，且主要来自地方法院：一家法院驳回了含糊的责任顾虑（Amtsgericht Hamburg-Wandsbek，2025年12月），另有法院在安装不安全时支持了房东（Amtsgericht Köln、Amtsgericht Dresden）。2026年9月17日，DUH宣布已就Vonovia的标准许可协议向Oberlandesgericht Hamm提起禁令之诉；尚无判决的报道。',
        ],
      },
      legalClaim: {
        id: 'legal-claim',
        title: '德国法律赋予租户和业主的权利',
        content: [
          '**自2024年10月17日起，德国法律将插拔式光伏设备列入租户和业主可以要求的措施。** BGB第554条第1款允许租户要求房东同意有助于通过插拔式光伏设备（“Steckersolargeräte”）发电的建筑改动，与无障碍改造、电动汽车充电和防盗措施并列。如果在权衡租户利益后该改动对房东仍不可合理期待，则请求权不成立。BGB第554条第2款规定，对租户不利且与该规定不一致的约定无效。租户可以同意提供特别担保，此时准用BGB第551条第3款。该法于2024年10月16日刊载于Bundesgesetzblatt 2024 I Nr. 306，据Haufe和Cleanthinking，于2024年10月17日生效。',
          '**§ 20 (2) Nr. 5 WEG赋予每位业主同类的请求权。** 如何实施由业主团体在正当管理范围内决定。Haufe指出，同意不能再无正当理由被拒绝，业主和房东对设备的安装方式仍有发言权，且要求不得过分。法条本身并未说明是否仍须形式上的决议；Haufe和Cleanthinking报道称，联邦最高法院（BGH，2025年7月18日，V ZR 29/24）允许业主团体要求拆除一套未经决议安装、从外部明显可见的插拔式设备。PromptQuorum未阅读判决全文，也没有关于适用哪一版本法律的一手来源，因此请先询问物业管理人，并在安装前申请决议。根据WEG第44条第1款第2句，对于必要但未作出的决议，法院可以自行作出。PromptQuorum于2026年12月22日在gesetze-im-internet.de阅读了BGB第554条、WEG第20条和第44条。',
        ],
      },
      regulatoryDriver: {
        id: 'regulatory-driver',
        title: '为什么欧盟建筑指令并未强制要求插拔式光伏',
        content: [
          '**欧盟建筑指令并不要求房东安装阳台光伏。** 修订后的《建筑能效指令》(EU) 2024/1275于2024年5月28日生效，成员国须在2026年5月29日前将其转化为国内法。欧盟委员会表示，安装太阳能将成为新建建筑（同时必须具备太阳能就绪条件）的常态，并在合适的情况下逐步推广到部分现有非住宅建筑。这两类都不是现有出租房阳台上的插拔式设备。',
          '对于“德国大型房东开展了合计目标超过5万套插拔式设备的计划”，以及荷兰、奥地利和法国“正在兴起”的机构计划等报道，PromptQuorum没有找到一手来源。请将这些数字视为未经证实。',
        ],
      },
      landlordPractice: {
        id: 'landlord-practice',
        title: '大型房东如何处理申请',
        content: [
          '**大型房东逐案决定，其做法也存在争议。** 2026年1月，在Deutsche Umwelthilfe（DUH）支持的诉讼之后，Vonovia对亚琛一名租户的阳台系统表示“无保留”同意；据DUH称，此前Vonovia曾要求提供风荷载计算、结构证明并符合垂直玻璃幕规范。DUH希望Vonovia修订其安装规则。',
          '**drweb.de在2026年7月17日的报道援引inside digital，称Vonovia的技术指南以防火为由禁止在阳台系统上安装电池储能，并称Vonovia确认该文件属实；Deutsche Umwelthilfe和Verbraucherzentrale NRW认为一刀切的禁令有问题。同一报道称，Vonovia还提到保险问题和建筑本体保护，并称该指南已经审查且合法。** 这些是第三方转述的立场，而非法院对储能作出的判决；储能规则参见[2027年阳台光伏电池](/zh/balcony-solar/balcony-solar-battery-storage-standard-2027)。',
          '**2026年9月17日，DUH宣布已就Vonovia的标准许可协议（“Gestattungsvereinbarung”）向Oberlandesgericht Hamm提起禁令之诉；截至当日尚无判决的报道。** 据DUH称，有室外插座的租户必须签署该协议并接受现场检查，承担发现缺陷的费用，并免除Vonovia的责任；对于没有室外插座的租户，原则上不允许在室内钻孔或布线。以上是DUH对Vonovia条件的描述；PromptQuorum未找到Vonovia就该诉讼发表的声明。',
        ],
      },
      courtPractice: {
        id: 'court-practice',
        title: '法院与判例目前的立场',
        content: [
          '**2026年11月25日，联邦最高法院（BGH，VIII ZR 248/25）认定，住房合作社不能仅因租户安装的插拔式设备外观与合作社许可的不同，就强制其拆除。** 据BGH新闻稿Nr. 226/2026，合作社曾同意将设备装在阳台女儿墙下方且不影响外观，租户却将设备装在外侧；Amtsgericht Riesa（2024年9月27日，Az. 6 C 227/24）支持合作社，Landgericht Dresden（2025年8月5日，Az. 4 S 301/24）撤销了该判决，BGH驳回了合作社的上告。据新闻稿，由于租户享有BGB第554条第1款第1句的请求权，拆除要求受BGB第242条阻却；外观变化本身并非当然不可合理期待，须逐案判断，对“拼凑感”的担忧或抽象的眩光风险并不足够。合作社的租户原则上同样可以援引BGB第554条；据合作社的陈述，其大会反对外部安装的决议在本案中并未使该请求权落空，BGH对例外情形未作定论。PromptQuorum于2026年12月22日阅读了新闻稿，未阅读判决全文；依赖细节前请查阅书面理由。',
          '**在迄今报道的案件中，法院接受对安装方式设定条件，并驳回了一概拒绝；判例很少，且主要来自地方法院。** Amtsgericht Hamburg-Wandsbek（2025年12月2日，Az. 714 C 160/25）认为含糊的责任或外观顾虑不足以支持拆除请求；据Cleanthinking报道，该院依据新的产品标准允许连接普通室外插座。Haufe和VDIV报道称该判决尚未生效。',
          '**在安装不安全时，法院也支持过房东。** Amtsgericht Köln（2024年12月13日，Az. 208 C 460/23）因暴风天气下的风险，判令一名租户拆除未经同意挂在阳台栏杆外侧的两块组件；据Cleanthinking（2026年10月18日）报道，上诉正在Landgericht Köln审理。Amtsgericht Dresden（2026年5月18日，Az. 143 C 1125/25）驳回了一名租户的诉求：两块组件高出栏杆，留下约4厘米的缝隙，房东主张儿童可能被卡住，法院予以认同（Vermieter-Web，2026年10月23日报道）。',
          '**房地产管理人行业协会VDIV将房东一般可以提出的条件归纳为：** 提供个人责任险证明、符合标准的部件、规范安装、在Marktstammdatenregister登记以及搬离时拆除。据Cleanthinking称，房东能否要求押金，目前尚无法院作出裁判。以上为二手报道，不构成法律意见；依赖任何一项前请核对判决全文。',
        ],
      },
      landlordRules: {
        id: 'landlord-rules',
        title: '房东和业主委员会可以提出哪些要求，租户该怎么做',
        content: [
          '**关于设备安装方式的规则是允许的；使该权利落空的规则则不允许。** 设备本身受法律和产品标准限制：EEG第8条第5a款的简化接入适用于逆变器输出不超过800 VA、组件装机功率不超过2 kW的设备；产品标准DIN VDE V 0126-95在使用普通家用插头时允许组件最高960 W，使用由电工安装的专用能源插头时最高2,000 Wp。运营者自行在Marktstammdatenregister中登记设备（五项技术信息）；自Solarpaket I（2024年5月）起，无需再直接通知电网运营商。',
          '**对租户而言，实际步骤是：书面提出申请，说明设备和安装方式，表示愿意遵守合理的安装规则，并保存答复。** 如果无理由被拒绝，消费者咨询中心和租户协会可以提供帮助。以上为一般信息，不构成法律建议。',
          '**VDIV列为一般可接受的条件范围狭窄且具体：** 个人责任险证明、符合标准的部件、规范安装、登记以及搬离时拆除。确实存在的安全缺陷可以成为拒绝的理由；上文报道的租户败诉案件涉及挂在外侧或高出栏杆的组件，因此请在申请中准确说明安装方式。以上为一般性信息，不构成法律意见。',
          '**申请应包含的内容，以及联邦网络局如何计算功率。** Immowelt的指南（2026年8月27日更新）将数据表、预定位置草图和固定方式说明列为随申请附上的材料，并建议获得许可后再安装；据Cleanthinking，业主将申请列入业主大会议程。联邦网络局（Bundesnetzagentur）的常见问题解答（2025年2月21日版本，2026年12月22日阅读）指出，800 VA上限按逆变器可设定的最高功率计算，仍须在Marktstammdatenregister登记。据pv magazine（2026年12月10日），联邦议院通过了EEG修正案；报道提到联邦参议院（Bundesrat）可能在12月18日处理，PromptQuorum未跟进其结果（报道未提及插拔式光伏），因此请在依赖EEG第8条第5a款的数值之前阅读最终文本。以上是一般性信息，不构成法律意见。',
        ],
      },
      b2bChannel: {
        id: 'b2b-channel',
        title: '批量采购渠道',
        content: [
          '**原则上，住房协会对制造商和安装商来说是不同于消费者零售的销售渠道：** 框架协议和批量订单可能意味着更大、更长期的订单。但在PromptQuorum阅读的来源中，德国的主要途径仍是租户依据BGB第554条提出的申请，PromptQuorum没有找到由房东安装的计划或具体数量。住房合作社是另一条途径：据BGH于2026年11月25日发布的新闻稿（VIII ZR 248/25），合作社租户原则上同样可以援引BGB第554条。',
        ],
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        links: [
          {
            url: 'https://www.gesetze-im-internet.de/bgb/__554.html',
            title: '§ 554 BGB — Gesetze im Internet',
            description: '法条原文：租户就插拔式光伏设备要求建筑改动的请求权、可合理期待性检验、无效的相反约定',
          },
          {
            url: 'https://www.gesetze-im-internet.de/woeigg/__20.html',
            title: '§ 20 WEG — Gesetze im Internet',
            description: '法条原文：业主就插拔式光伏设备要求采取措施的权利（第2款第5项）',
          },
          {
            url: 'https://www.haufe.de/immobilien/verwaltung/balkonkraftwerk-das-gilt-fuer-weg-vermieter_258_626800.html',
            title: 'Haufe — Balkonkraftwerke: Das gilt für WEG & Vermieter',
            description: '对2024年10月17日法律变更以及房东和业主团体可提出要求的概述',
          },
          {
            url: 'https://www.duh.de/presse/pressemitteilungen/pressemitteilung/signalwirkung-fuer-hunderttausende-mieterinnen-und-mieter-vonovia-erlaubt-balkonkraftwerk-nach-recht/',
            title: 'Deutsche Umwelthilfe — 2026年1月7日新闻稿',
            description: 'Vonovia无保留同意亚琛一名租户的阳台系统',
          },
          {
            url: 'https://www.drweb.de/vonovia-balkonkraftwerk-speicher-verbot/',
            title: 'drweb.de — Vonovia与阳台光伏储能（2026年7月17日）',
            description: '关于Vonovia禁止储能的技术指南及其有争议评估的报道',
          },
          {
            url: 'https://energy.ec.europa.eu/topics/energy-efficiency/energy-efficient-buildings/energy-performance-buildings-directive_en',
            title: '欧盟委员会 — 建筑能效指令',
            description: '转化期限2026年5月29日；太阳能成为新建建筑和部分现有非住宅建筑的常态',
          },
          {
            url: 'https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/gesetze-und-normen-fuer-steckersolar-was-gilt-was-gilt-noch-nicht-90740',
            title: 'Verbraucherzentrale — 插拔式光伏的法律与标准',
            description: '在Marktstammdatenregister登记，800 W与2,000 W上限',
          },
          {
            url: 'https://www.dke.de/de/arbeitsfelder/energy/normenhinweise/faq-zur-dinvdev012695',
            title: 'DKE — DIN VDE V 0126-95常见问题',
            description: '产品标准上限：800 VA，普通插头960 W，专用能源插头2,000 Wp',
          },
          {
            url: 'https://www.duh.de/presse/pressemitteilungen/pressemitteilung/deutsche-umwelthilfe-verklagt-vonovia-rechtswidrige-huerden-fuer-balkonkraftwerke-stoppen/',
            title: 'Deutsche Umwelthilfe（德国环境援助协会）– 2026年9月17日新闻稿',
            description: '就Vonovia许可协议向Oberlandesgericht Hamm提起的禁令之诉；DUH对Vonovia条件的描述',
          },
          {
            url: 'https://vdiv.de/news-details/gerichte-staerken-anspruch-auf-balkonkraftwerke-vermieter-muessen-zustimmen',
            title: 'VDIV – 法院强化阳台光伏请求权（2026年1月20日）',
            description: 'Amtsgericht Hamburg-Wandsbek判决（Az. 714 C 160/25）摘要及房东可提出的条件',
          },
          {
            url: 'https://www.haufe.de/immobilien/wirtschaft-politik/balkonkraftwerk-rechtsfaelle-fuer-mieter-und-vermieter_84342_603696.html',
            title: 'Haufe – Streit um Balkonkraftwerke vor Gericht',
            description: '判例概览：Amtsgericht Köln、Amtsgericht Hamburg-Wandsbek以及关于业主团体的BGH判决V ZR 29/24',
          },
          {
            url: 'https://www.cleanthinking.de/?p=1074097',
            title: 'Cleanthinking – 租户、业主与阳台光伏（2026年10月18日）',
            description: '2024年法律、判例及押金等未决问题概览',
          },
          {
            url: 'https://www.buhl.de/vermieter-web/?p=18171',
            title: 'Vermieter-Web – 房东对阳台光伏的同意（2026年10月23日）',
            description: '关于Amtsgericht Dresden 2026年5月18日判决（Az. 143 C 1125/25）的报道',
          },
          {
            url: 'https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2026/2026226.html',
            title: '联邦最高法院 — 新闻稿Nr. 226/2026（2026年11月25日）',
            description: '判决VIII ZR 248/25：住房合作社、租户依据BGB第554条的请求权、插拔式设备的外观',
          },
          {
            url: 'https://recht.bund.de/bgbl/1/2024/306/VO.html',
            title: 'Bundesgesetzblatt 2024 I Nr. 306',
            description: '2024年10月10日法律的公布（2024年10月16日发布）',
          },
          {
            url: 'https://www.gesetze-im-internet.de/woeigg/__44.html',
            title: 'WEG第44条 — Gesetze im Internet',
            description: '法条文本：法院可以作出必要但未作出的决议（第1款第2句）',
          },
          {
            url: 'https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/ErneuerbareEnergien/Solaranlagen/Balkon_table.html',
            title: 'Bundesnetzagentur — 阳台光伏常见问题（2025年2月21日版本）',
            description: 'Marktstammdatenregister登记、无需通知电网运营商、逆变器可设定的最高功率',
          },
          {
            url: 'https://www.immowelt.de/ratgeber/news/balkonkraftwerk-2026-was-bei-vermieter-schuko-stecker-und-800-watt-gilt',
            title: 'Immowelt — 阳台光伏与房东指南（2026年8月27日更新）',
            description: '常见的申请材料及与房东沟通的方式',
          },
          {
            url: 'https://www.pv-magazine.de/2026/12/10/bundestag-stimmt-eeg-novelle-und-netzanschlusspaket-zu/',
            title: 'pv magazine — 联邦议院通过EEG修正案（2026年12月10日）',
            description: '关于EEG修正案和电网接入一揽子方案表决的报道',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '德国的房东可以拒绝阳台光伏吗？',
            a: '没有正当理由不可以。自2024年10月17日起，BGB第554条第1款赋予租户要求采取有助于通过插拔式光伏设备发电的措施的权利。只有在权衡租户利益后该措施对房东仍不可合理期待时，请求权才不成立。以上为一般信息，不构成法律建议。',
          },
          {
            q: '业主需要业主团体的决议吗？',
            a: '§ 20 (2) Nr. 5 WEG赋予每位业主就插拔式光伏设备要求适当结构改动的请求权，如何实施由业主团体在正当管理范围内决定。Haufe和Cleanthinking报道称，联邦最高法院（V ZR 29/24，2025年7月18日）允许业主团体要求拆除一套未经决议安装、从外部明显可见的设备。PromptQuorum未阅读判决全文，因此请先询问物业管理人，并在安装前申请决议。',
          },
          {
            q: '德国大型房东是否开展阳台光伏计划？',
            a: '对于“德国大型房东开展了合计目标超过5万套插拔式设备的计划”的报道，PromptQuorum没有找到一手来源。请将这些数字视为未经证实。据Deutsche Umwelthilfe（DUH）称（VDIV也转述了这一点），Vonovia在2026年1月、在DUH支持的诉讼之后无保留同意了亚琛一名租户的安装。',
          },
          {
            q: '欧盟建筑指令要求房东安装阳台光伏吗？',
            a: '不要求。修订后的EPBD（指令(EU) 2024/1275）使太阳能安装成为新建建筑（同时必须具备太阳能就绪条件）的常态，并逐步推广到部分现有非住宅建筑。它并不要求在现有出租房中安装插拔式光伏设备。',
          },
          {
            q: '房东可以禁止我的阳台系统使用电池吗？',
            a: '这存在争议。drweb.de在2026年7月17日的报道援引inside digital，称Vonovia的技术指南以防火为由禁止在阳台系统上安装电池储能，并称Vonovia确认该文件属实；Deutsche Umwelthilfe和Verbraucherzentrale NRW认为一刀切的禁令有问题。同一报道称，Vonovia还提到保险问题和建筑本体保护，并称该指南已经审查且合法。BGB第554条是否涵盖储能存在争论。请以书面方式询问并寻求专业意见；这不构成法律建议。',
          },
          {
            q: '德国的插拔式光伏设备适用哪些上限？',
            a: 'EEG第8条第5a款的简化接入适用于逆变器输出不超过800 VA、组件装机功率不超过2 kW的设备。产品标准DIN VDE V 0126-95在使用普通家用插头时允许组件最高960 W，使用由电工安装的专用能源插头时最高2,000 Wp。该标准不涵盖带储能的设备。',
          },
          {
            q: '房东可以对阳台光伏附加哪些条件？',
            a: '房地产管理人行业协会VDIV将一般可接受的条件归纳为：提供个人责任险证明、符合标准的部件、规范安装、在Marktstammdatenregister登记以及搬离时拆除。Amtsgericht Hamburg-Wandsbek（2025年12月2日，Az. 714 C 160/25；据报道尚未生效）驳回了以含糊的责任风险为由的一概拒绝。据Cleanthinking称，房东能否要求押金，目前尚无法院作出裁判。以上为一般性信息，不构成法律意见。',
          },
          {
            q: '德国法院审理过阳台光伏纠纷吗？',
            a: '审理过，主要在地方法院，结果不一。Amtsgericht Hamburg-Wandsbek在面对含糊的责任顾虑时支持了租户，而Amtsgericht Köln（2024年12月13日，Az. 208 C 460/23）和Amtsgericht Dresden（2026年5月18日，Az. 143 C 1125/25）在安装构成安全风险时支持了房东。DUH针对Vonovia许可协议的禁令之诉正在Oberlandesgericht Hamm审理。依赖任何一项前请核对判决全文。2026年11月25日，联邦最高法院（VIII ZR 248/25）在一宗住房合作社案件中认定，外观变化本身不足以证明拆除有理。',
          },
          {
            q: '住房合作社可以仅因外观要求拆除阳台光伏设备吗？',
            a: '据联邦最高法院，不能仅因外观要求拆除。在2026年11月25日的判决（VIII ZR 248/25）中，据新闻稿Nr. 226/2026的描述，外观变化本身不足以根据BGB第554条证明拆除有理，须逐案判断。该案中，租户将设备装在外侧，而合作社只允许装在阳台女儿墙下方；法院仍认为拆除要求不成立。据合作社的陈述，其大会反对外部安装的决议也未改变这一点。PromptQuorum阅读了新闻稿，而非判决全文。以上是一般性信息，不构成法律意见。',
          },
          {
            q: '业主团体拒绝时，业主可以怎么做？',
            a: '据法条文本（2026年12月22日阅读），WEG第44条第1款第2句允许法院自行作出必要但未作出的决议。这一途径是否适合具体个案属于法律问题；Haufe和Cleanthinking还报道了BGH关于未经决议安装的判决V ZR 29/24，因此请先询问物业管理人。以上是一般性信息，不构成法律意见。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[什么是阳台光伏？](/zh/balcony-solar/what-is-balcony-solar) — 包含关于房东和业主团体许可的常见问题',
          '[Balkonkraftwerk：德国阳台光伏规则](/zh/balcony-solar/balkonkraftwerk-germany-rules) — 登记、上限与德国监管背景',
          '[2027年阳台光伏电池：会成为标配吗？](/zh/balcony-solar/balcony-solar-battery-storage-standard-2027) — 房东指南所涉及的储能规则',
          '[如何登记阳台光伏](/zh/balcony-solar/how-to-register-balcony-solar) — 分步登记',
        ],
      },
    },
  },
}
