// Slug: net-metering-rollback-balcony-solar-2027
// BSOL-29 — Tier 5 (2027 Trends), legislation, annual.
// NOTE: adjacent to a prior "DO NOT BUILD" gate in docs/BALCONY_SOLAR_TIER5_BACKLOG.md
// on a general net-metering/grid-export explainer (pending GSC demand data, never
// pulled). This article is a narrower, differentiated angle — the specific NL
// saldering rollback taking effect Jan 1, 2027 — approved to proceed 2026-07-18
// despite that gate; flag this distinction explicitly in the article body.
import type { Language } from "@/lib/blog/blogContent";
import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'annual',
    specific_year: 2027,
    next_refresh_due: '2027-01-18',
    last_full_refresh: '2026-12-18',
    theme: 'Balcony Solar Legislation',
    heroImage: '/images/net-metering-rollback-balcony-solar-2027-overview-hero-en.webp',
    title: 'Netherlands Net Metering Ends in 2027: What It Means for Balcony Solar',
    seoTitle: 'Dutch Net Metering Ends in 2027: Balcony Solar Impact',
    intro: 'The Netherlands ends its saldering scheme, the 1:1 netting of fed-in and drawn electricity, on January 1, 2027. The law passed the Dutch parliament in late 2024. Afterwards, households that feed power back receive a "reasonable compensation" from their supplier, with a statutory floor until 2030. This page covers the Dutch change only; it is not a general EU net-metering guide and not legal or financial advice.',
    metaDescription: 'Dutch net metering ends January 1, 2027. Until 2030, feed-in pay is at least 50% of the ex-tax price, before possible fees. Impact on balcony solar.',
    publishDate: '2026-07-18',
    dateModified: '2026-12-18',
    readTime: '7 min read',
    educationalLevel: 'Beginner',
    audience: 'Dutch balcony solar owners and buyers affected by the end of saldering',
    primaryTerm: 'netherlands net metering ending 2027',
    targetKeywords: [
      'saldering 2027',
      'netherlands net metering balcony solar',
      'balcony solar netherlands 2027',
      'terugleververgoeding 2027',
    ],
    leadAnswerBlock: '**The Netherlands ends 1:1 net metering (saldering) on January 1, 2027. Fed-in power then earns a “reasonable compensation”, at least 50% of the pre-tax supply price until 2030; suppliers may deduct feed-in fees, so self-consumption gains value.**',
    quickAnswerTop: {
      en: {
        question: 'Is net metering ending for balcony solar in 2027?',
        answer: 'Yes, in the Netherlands only. The Wet beëindiging salderingsregeling takes effect on January 1, 2027 (Tweede Kamer vote on November 14, 2024, Eerste Kamer vote on December 17, 2024). After that date suppliers pay a "reasonable compensation" for fed-in power, which must be at least 50% of the price excluding energy tax and VAT until January 1, 2030, and they may charge feed-in fees. This is a Dutch law; it does not change the rules in other EU countries.',
        bullets: [
          'Netting ends January 1, 2027 under the Wet beëindiging salderingsregeling (bill 36611)',
          'Fed-in power is then paid a "reasonable compensation": at least 50% of the price excluding energy tax and VAT until January 1, 2030',
          'Suppliers may still charge feed-in fees (terugleverkosten), which the regulator ACM says can sometimes exceed the payment for the power fed back',
          'Suppliers cannot postpone the date; they must split consumption and feed-in into the periods before and from January 1, 2027',
          'Self-consumption gains value; a battery only pays off if the gap between your purchase price and your export payment is large enough',
        ],
        updatedDate: '2026-12-18',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways', },
      { label: 'The Scheme That Ends and What Replaces It', anchor: '#current-scheme', },
      { label: 'What a Fed-In Kilowatt-Hour Pays After 2027', anchor: '#feed-in-payment', },
      { label: 'Contract and Fee Details to Check Before 2027', anchor: '#contract-check', },
      { label: 'Why Self-Consumption and Batteries Gain Value', anchor: '#battery-connection', },
      { label: 'Sources', anchor: '#sources', },
      { label: 'Frequently Asked Questions', anchor: '#faq', },
      { label: 'Related Reading', anchor: '#related-reading', },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'The Netherlands ends saldering (1:1 net metering) on January 1, 2027; the law passed the Tweede Kamer on November 14, 2024 and the Eerste Kamer on December 17, 2024.',
          'Until January 1, 2027, fed-in and drawn electricity are netted: feeding in 3,000 kWh and drawing 4,000 kWh means paying for 1,000 kWh.',
          'From 2027 suppliers owe a "reasonable compensation" for fed-in power. Until January 1, 2030 it must be at least 50% of the price excluding energy tax and VAT, according to the Dutch regulator ACM.',
          'Feed-in fees remain allowed and can exceed the payment for the power fed back. ACM has stated that a net-negative compensation is not banned as such, unless it leads to unreasonable tariffs.',
          'This is a Dutch change only. It does not alter balcony solar rules in Germany or any other country.',
        ],
      },
      currentScheme: {
        id: 'current-scheme',
        title: 'The Scheme That Ends and What Replaces It',
        content: [
          '**Under saldering, electricity drawn from the grid and fed into it are netted 1:1, including energy tax and VAT.** Until January 1, 2027, a household that feeds in 3,000 kWh and draws 4,000 kWh pays for the 1,000 kWh difference. The scheme ends by law on January 1, 2027. The Wet beëindiging salderingsregeling (bill 36611) passed the Tweede Kamer on November 14, 2024 and the Eerste Kamer on December 17, 2024.',
          '**From January 1, 2027, households are entitled to a "reasonable compensation" (redelijke vergoeding) from their supplier for the power they feed in.** The law sets no fixed price. According to the consumer site of the regulator ACM, the compensation must be at least 50% of the price paid for electricity excluding energy tax and VAT until January 1, 2030. ACM supervises whether compensation is reasonable. Because the floor is written to run only until 2030, check the rules in force when you sign or renew a contract.',
          '**From 2027 you pay energy tax and VAT on all electricity you draw from the grid, while power from your own system that you use directly is not taxed.** Under saldering the netting included energy tax and VAT, so only the net difference was taxed. ACM states this on its consumer site.',
          'The change concerns small connections: business.gov.nl defines these as connections of at most 3x80 amperes, and according to the regulator ACM a normal household has one.',
        ],
      },
      feedInPayment: {
        id: 'feed-in-payment',
        title: 'What a Fed-In Kilowatt-Hour Pays After 2027',
        content: [
          '**After feed-in fees, fed-in power typically earns very little.** The consumer information centre Milieu Centraal puts the net figure at around 1.25 cents per kWh with a fixed or variable contract. The Dutch government states that compensation and fees are offset against each other, so it is possible that nothing remains, and where the fees are higher than the compensation, feeding in costs money. Milieu Centraal notes that a few small suppliers charge a net negative amount, which ACM says is not prohibited in their case, as long as tariffs do not become unreasonable.',
          '**Worked example with the numbers above (illustration, not a forecast):** until the end of 2026, feeding in 3,000 kWh and drawing 4,000 kWh means paying for 1,000 kWh, plus any feed-in fee your supplier already charges. From 2027 you pay your contract price, including energy tax and VAT, for all 4,000 kWh, and receive the compensation for 3,000 kWh minus feed-in fees. At 1.25 cents net per kWh that is about €37.50 a year. Your contract decides the real figure. These are rooftop-sized figures; a balcony system feeds in far less.',
          '**The type of contract decides how the payment can change.** According to ACM, a supplier may not change the compensation in a fixed-rate contract. In a variable contract it may change only if the contract or terms say so clearly, with at least one month\'s notice. With a dynamic contract it follows the current power price and can differ from hour to hour. ACM has noted that dynamic suppliers charge hardly any feed-in costs or none, but that such contracts suit only people who can bear strongly fluctuating tariffs.',
        ],
      },
      contractCheck: {
        id: 'contract-check',
        title: 'Contract and Fee Details to Check Before 2027',
        content: [
          '**Check three items in your energy contract: the per-kWh feed-in payment, the feed-in fee (terugleverkosten), and how the contract handles the switch on January 1, 2027.** ACM explains that feed-in fees can be a fixed amount or a charge per kWh fed back, and that they can sometimes be higher than the compensation for the power you feed back.',
          '**Suppliers cannot postpone the legal end date, but your contract terms may still matter.** ACM states that a contract can still grant a right to netting under its own terms, and that the supplier must split your consumption and feed-in into the period up to December 31, 2026 and the period from January 1, 2027. ACM advises comparing offers carefully, especially contracts that run past 2027. This page does not quote supplier rates because offers change often.',
          '**A supplier may change the terms of a contract that runs past 2027 only if the current terms clearly explain why.** In that case, according to ACM, you can switch to another supplier free of charge. If you receive such a change notice, compare it with the feed-in payment and feed-in fee in your current contract before you accept it.',
          '**From January 1, 2027, a supplier must explain in a contract offer how its feed-in fees are calculated, and the bill must show the fee per fed-in kWh.** According to the Dutch government, the fees may only cover costs the supplier actually incurs. ACM\'s energy monitor shows large differences between suppliers and contracts, and ACM expects feed-in fees to fall after January 1, 2027.',
          '**Check that your system is registered.** ACM states that solar panels must be registered through Energieleveren.nl, and that an installer can do this for you. That guidance does not set out a separate rule for plug-in systems, so ask your grid operator if you are unsure. Electrical limits and insurance terms for a plug-in system are a separate check with an electrician and your insurer.',
        ],
        callouts: [
          { type: 'info', text: 'This page is general information, not legal or financial advice. Check your own contract and ask your supplier or a qualified adviser before deciding.' },
        ],
      },
      batteryConnection: {
        id: 'battery-connection',
        title: 'Why Self-Consumption and Batteries Gain Value',
        content: [
          '**Without netting, a kWh you use yourself saves the full retail price, while a kWh you export earns only the supplier\'s compensation.** At the statutory floor that payment is half of the price before energy tax and VAT, which is well below half of what a kWh costs at the meter. A battery or shifted consumption, such as running a washing machine at midday, can capture part of that gap.',
          'The consumer organisation Milieu Centraal assumes that roughly 30% of a typical rooftop system\'s output is used directly and about 70% is fed back, and gives a yearly yield without netting of about €170 for six panels (indicative figures). Plug-in systems are small relative to a household\'s constant base load, so they typically export a smaller share; for many of them, shifting consumption is the cheaper first step and a battery is optional. See [Do You Need a Battery for Balcony Solar?](/balcony-solar/do-you-need-a-battery-balcony-solar) for the decision test and [Balcony Solar Batteries in 2027](/balcony-solar/balcony-solar-battery-storage-standard-2027) for the current rules and prices.',
          '**A new tax point for battery owners:** from January 1, 2027, suppliers can avoid charging energy tax twice on electricity that a home battery only stores and feeds back to the grid, if they can show this with smart-meter data and guard against fraud. The government says suppliers can also introduce the method later, so ask yours. ACM also warns about sellers who approach people at the door or by phone and push a quick purchase, and says it is not true that the end of netting makes a battery necessary.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        links: [
          {
            url: 'https://www.eerstekamer.nl/wetsvoorstel/36611_wet_beeindiging',
            title: 'Eerste Kamer — bill 36611, Wet beëindiging salderingsregeling',
            description: 'Vote dates (Tweede Kamer November 14, 2024; Eerste Kamer December 17, 2024), entry into force January 1, 2027, "reasonable compensation" provision',
          },
          {
            url: 'https://consument.acm.nl/elektriciteit-en-gas/duurzame-energie/wat-is-salderen',
            title: 'ACM ConsuWijzer — Salderen en terugleveren',
            description: 'Regulator\'s consumer guidance: 50% floor until January 1, 2030, feed-in fees, contracts that cross the end date',
          },
          {
            url: 'https://www.acm.nl/nl/node/27579',
            title: 'ACM — news on feed-in fees and compensation',
            description: 'Regulator statement that net-negative compensation is not banned unless tariffs become unreasonable; supervision plans',
          },
          {
            url: 'https://www.milieucentraal.nl/energie-besparen/zonnepanelen/salderingsregeling-voor-zonnepanelen/',
            title: 'Milieu Centraal — Salderingsregeling voor zonnepanelen',
            description: 'Independent consumer guidance: end of netting, direct-use share',
          },
          {
            url: 'https://www.rijksoverheid.nl/onderwerpen/energie-thuis/salderingsregeling',
            title: 'Rijksoverheid — Salderingsregeling stopt in 2027',
            description: 'Government page: end of netting, 50% floor until 2030, offsetting of fees and compensation, fee transparency from 2027',
          },
          {
            url: 'https://www.milieucentraal.nl/energie-besparen/zonnepanelen/zonnestroom-als-de-saldering-stopt-dit-moet-je-weten/',
            title: 'Milieu Centraal — Zonnestroom zonder saldering',
            description: 'Net compensation per kWh, self-use share, yearly yield without netting',
          },
          {
            url: 'https://www.acm.nl/nl/publicaties/energiemonitor-acm-einde-salderingsregeling-goed-moment-om-energiecontract-te-controleren',
            title: 'ACM — Energiemonitor, 12-11-2026',
            description: 'Regulator news of November 12, 2026: differences in feed-in fees, expected fall, warning about battery sellers',
          },
          {
            url: 'https://consument.acm.nl/mooi-aanbod-om-energie-te-besparen-de-telefoon-aan-de-deur-stop-het-gesprek-start-je-eigen-check',
            title: 'ACM ConsuWijzer — Stop het gesprek. Start je eigen check',
            description: 'Regulator warning, updated November 5, 2026: sales calls and doorstep offers; the end of netting does not make a home battery necessary',
          },
          {
            url: 'https://www.rijksoverheid.nl/actueel/nieuws/2026/12/07/dubbele-belasting-thuisbatterijen-te-voorkomen-vanaf-2027',
            title: 'Rijksoverheid — Dubbele belasting thuisbatterijen, 07-12-2026',
            description: 'Government news of December 7, 2026: preventing double energy tax on home batteries from 2027',
          },
          {
            url: 'https://www.acm.nl/en/node/28627',
            title: 'ACM — Feed-in costs for solar power',
            description: 'Regulator study of December 17, 2025: feed-in costs, dynamic contracts',
          },
          {
            url: 'https://business.gov.nl/amendments/netting-scheme-solar-panels-ends/',
            title: 'Business.gov.nl — Netting scheme for solar panels ends',
            description: 'Netherlands Enterprise Agency summary for small-volume users',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'When does net metering end in the Netherlands?',
            a: 'On January 1, 2027. The Wet beëindiging salderingsregeling passed the Tweede Kamer on November 14, 2024 and the Eerste Kamer on December 17, 2024. Until the end date, the current netting continues.',
          },
          {
            q: 'How does the current Dutch net metering scheme work?',
            a: 'Electricity drawn from the grid and fed into it are netted 1:1 over the billing period, including energy tax and VAT. Until January 1, 2027, a household that feeds in 3,000 kWh and draws 4,000 kWh pays only for the 1,000 kWh difference.',
          },
          {
            q: 'What replaces net metering (the salderingsregeling) after January 1, 2027?',
            a: 'Suppliers owe households a "reasonable compensation" for the power they feed in. According to ACM, it must be at least 50% of the price paid for electricity excluding energy tax and VAT until January 1, 2030. The law sets no fixed price, so the actual rate depends on your supplier.',
          },
          {
            q: 'Can suppliers still charge feed-in fees?',
            a: 'Yes. ACM states that feed-in fees (terugleverkosten) remain possible, as a fixed amount or per kWh fed back, and that they can sometimes be higher than the compensation. Read the fee and the payment together when you compare contracts.',
          },
          {
            q: 'What happens to a contract that runs past January 1, 2027?',
            a: 'Your supplier cannot postpone the legal end date, but your contract terms may still give you a right to netting. ACM says the supplier must split your consumption and feed-in into the period up to December 31, 2026 and the period from January 1, 2027.',
          },
          {
            q: 'Does this rule apply outside the Netherlands?',
            a: 'No. It is a Dutch law. Other countries, including Germany, have their own feed-in and registration rules; see the [country-by-country legal guide](/balcony-solar/is-balcony-solar-legal-country-guide).',
          },
          {
            q: 'Should I buy a battery because of this change?',
            a: 'Not automatically. The gap between the retail price and the export payment widens, which favors self-consumption, but a battery only pays off if the saved gap outweighs its cost. Start with the one-number test in the battery decision guide.',
          },
          {
            q: 'How is power fed in by a balcony solar system paid for in the Netherlands?',
            a: 'The sources behind this page (the law, ACM and Milieu Centraal) describe compensation for fed-in power in general terms and do not set a separate rate for plug-in systems. The general rules are therefore the reference: until January 1, 2030, at least 50% of the price excluding energy tax and VAT per kWh, less any feed-in fee. Ask your supplier how it treats your connection. Small plug-in systems usually export a smaller share than rooftop systems, and power used directly is not taxed.',
          },
          {
            q: 'Can I leave my supplier for free if my contract changes because saldering ends?',
            a: 'Yes, in the case ACM describes. A supplier may change a contract that runs past 2027 only if the current terms clearly explain why, and then you can switch to another supplier free of charge. Check the wording of your contract and ask your supplier or ACM if you are unsure.',
          },
          {
            q: 'How much is fed-in power paid in the Netherlands from 2027?',
            a: 'Until January 1, 2030 the compensation must be at least 50% of the supply price without energy tax and VAT. Feed-in fees are offset against it. Milieu Centraal puts the net result at around 1.25 cents per kWh with a fixed or variable contract; a few suppliers charge a negative amount.',
          },
          {
            q: 'Do solar panels, including plug-in panels, need to be registered in the Netherlands?',
            a: 'ACM states that solar panels must be registered through Energieleveren.nl, which an installer can do for you. Its guidance does not set out a separate rule for plug-in systems, so ask your grid operator if you are unsure.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Balcony Solar Batteries in 2027: Is Storage Becoming Standard?](/balcony-solar/balcony-solar-battery-storage-standard-2027) — current rules, prices and the tariff-arbitrage evidence behind the storage question',
          '[Do You Need a Battery for Balcony Solar?](/balcony-solar/do-you-need-a-battery-balcony-solar) — the export-credit-gap decision test, directly affected by the end of saldering',
          '[Is Balcony Solar Legal? A Country-by-Country Guide](/balcony-solar/is-balcony-solar-legal-country-guide) — global legal tracker',
        ],
      },
    },
  },
  ar: {
    theme: 'Balcony Solar Legislation',
    heroImage: '/images/net-metering-rollback-balcony-solar-2027-overview-hero-ar.webp',
    title: 'هولندا: نهاية نظام Net Metering في 2027 وأثره على الطاقة الشمسية للشرفة',
    seoTitle: 'هولندا: نهاية Saldering في 2027 والطاقة الشمسية للشرفة',
    intro: 'تنهي هولندا في 1 يناير 2027 نظام saldering، أي المقاصة 1:1 بين الكهرباء المُصدَّرة إلى الشبكة والمسحوبة منها. أقرّ البرلمان الهولندي القانون في أواخر 2024. وبعد ذلك التاريخ تتلقى الأسر التي تُصدّر الكهرباء «تعويضًا معقولًا» من شركة التوريد، مع حدّ أدنى قانوني حتى عام 2030. تتناول هذه الصفحة التغيير الهولندي فقط؛ وهي ليست دليلًا عامًا لنظام Net Metering في الاتحاد الأوروبي، وليست استشارة قانونية أو مالية.',
    metaDescription: 'ينتهي saldering الهولندي في 1 يناير 2027. حتى 2030 لا يقل تعويض التصدير عن 50% من السعر دون ضرائب، قبل خصم أي رسوم. الأثر على طاقة الشرفة الشمسية.',
    publishDate: '2026-07-18',
    dateModified: '2026-12-18',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Beginner',
    audience: 'ملاك ومشترو الطاقة الشمسية للشرفة في هولندا المتأثرون بانتهاء نظام saldering',
    primaryTerm: 'نهاية نظام Saldering في هولندا 2027',
    targetKeywords: [
      'نظام Saldering 2027 هولندا',
      'صافي القياس الطاقة الشمسية للشرفة هولندا',
      'الطاقة الشمسية للشرفة هولندا 2027',
      'terugleververgoeding 2027',
    ],
    leadAnswerBlock: '**تنهي هولندا المقاصة 1:1 (saldering) في 1 يناير 2027. بعدها تنال الكهرباء المُصدَّرة «تعويضًا معقولًا» لا يقل عن 50% من السعر قبل الضرائب حتى 2030، مع إمكان خصم رسوم التصدير، فتزداد قيمة الاستهلاك الذاتي.**',
    quickAnswerTop: {
      ar: {
        question: 'هل ينتهي نظام Net Metering للطاقة الشمسية للشرفة في 2027؟',
        answer: 'نعم، في هولندا فقط. يدخل قانون Wet beëindiging salderingsregeling حيّز التنفيذ في 1 يناير 2027 (تصويت Tweede Kamer في 14 نوفمبر 2024، وتصويت Eerste Kamer في 17 ديسمبر 2024). بعد هذا التاريخ تدفع شركات التوريد «تعويضًا معقولًا» عن الكهرباء المُصدَّرة، يجب ألا يقل حتى 1 يناير 2030 عن 50% من السعر دون ضريبة الطاقة وضريبة القيمة المضافة، ويمكنها فرض رسوم تصدير. هذا قانون هولندي ولا يغيّر قواعد الدول الأوروبية الأخرى.',
        bullets: [
          'تنتهي المقاصة في 1 يناير 2027 بموجب قانون Wet beëindiging salderingsregeling (مشروع القانون 36611)',
          'تحصل الكهرباء المُصدَّرة حينها على «تعويض معقول»: لا يقل عن 50% من السعر دون ضريبة الطاقة وضريبة القيمة المضافة حتى 1 يناير 2030',
          'يمكن لشركات التوريد الاستمرار في فرض رسوم التصدير (terugleverkosten)، وتقول الجهة المنظِّمة ACM إنها قد تتجاوز أحيانًا تعويض الكهرباء المُصدَّرة',
          'لا تستطيع شركات التوريد تأجيل التاريخ؛ عليها تقسيم الاستهلاك والتصدير إلى فترتين: قبل 1 يناير 2027 ومنه فصاعدًا',
          'تزداد قيمة الاستهلاك الذاتي؛ ولا تُجدي البطارية إلا إذا كان الفرق بين سعر الشراء وتعويض التصدير كبيرًا بما يكفي',
        ],
        updatedDate: '2026-12-18',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: '#key-takeaways', },
      { label: 'النظام الذي ينتهي وما يحلّ محله', anchor: '#current-scheme', },
      { label: 'كم يدرّ الكيلوواط ساعة المُصدَّر بعد 2027', anchor: '#feed-in-payment', },
      { label: 'تفاصيل العقد والرسوم التي ينبغي مراجعتها قبل 2027', anchor: '#contract-check', },
      { label: 'لماذا تزداد قيمة الاستهلاك الذاتي والبطاريات', anchor: '#battery-connection', },
      { label: 'المصادر', anchor: '#sources', },
      { label: 'الأسئلة الشائعة', anchor: '#faq', },
      { label: 'قراءات ذات صلة', anchor: '#related-reading', },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'تنهي هولندا نظام saldering (المقاصة 1:1) في 1 يناير 2027؛ أقرّ القانون مجلس Tweede Kamer في 14 نوفمبر 2024 ومجلس Eerste Kamer في 17 ديسمبر 2024.',
          'حتى 1 يناير 2027 تُجرى مقاصة بين الكهرباء المُصدَّرة والمسحوبة: تصدير 3,000 kWh وسحب 4,000 kWh يعني دفع ثمن 1,000 kWh.',
          'ابتداءً من 2027 تدين شركات التوريد بـ«تعويض معقول» عن الكهرباء المُصدَّرة. وحتى 1 يناير 2030 يجب ألا يقل عن 50% من السعر دون ضريبة الطاقة وضريبة القيمة المضافة، وفق الجهة المنظِّمة الهولندية ACM.',
          'تبقى رسوم التصدير مسموحة وقد تتجاوز تعويض الكهرباء المُصدَّرة. وقد صرّحت ACM بأن التعويض السالب صافيًا غير محظور بحد ذاته ما لم يؤدِّ إلى تعرفة غير معقولة.',
          'هذا تغيير هولندي فقط، ولا يغيّر قواعد الطاقة الشمسية للشرفة في ألمانيا أو أي دولة أخرى.',
        ],
      },
      currentScheme: {
        id: 'current-scheme',
        title: 'النظام الذي ينتهي وما يحلّ محله',
        content: [
          '**في نظام saldering تُجرى مقاصة 1:1 بين الكهرباء المسحوبة من الشبكة والمُصدَّرة إليها، شاملةً ضريبة الطاقة وضريبة القيمة المضافة.** حتى 1 يناير 2027 تدفع الأسرة التي تُصدّر 3,000 kWh وتسحب 4,000 kWh ثمن الفرق البالغ 1,000 kWh. ينتهي النظام بموجب القانون في 1 يناير 2027. أقرّ Tweede Kamer قانون Wet beëindiging salderingsregeling (مشروع القانون 36611) في 14 نوفمبر 2024، وأقرّه Eerste Kamer في 17 ديسمبر 2024.',
          '**ابتداءً من 1 يناير 2027 يحق للأسر الحصول على «تعويض معقول» (redelijke vergoeding) من شركة التوريد عن الكهرباء التي تُصدّرها.** لا يحدد القانون سعرًا ثابتًا. ووفق موقع المستهلكين التابع للجهة المنظِّمة ACM، يجب ألا يقل التعويض حتى 1 يناير 2030 عن 50% من السعر المدفوع للكهرباء دون ضريبة الطاقة وضريبة القيمة المضافة. وتشرف ACM على مدى معقولية التعويض. ولأن الحد الأدنى منصوص عليه حتى 2030 فقط، راجع القواعد السارية عند توقيع العقد أو تجديده.',
          '**ابتداءً من 2027 ستدفع ضريبة الطاقة وضريبة القيمة المضافة على كل الكهرباء التي تسحبها من الشبكة، أما الكهرباء التي ينتجها نظامك وتستهلكها مباشرة فلا تُفرض عليها ضريبة.** كانت المقاصة في نظام saldering تشمل ضريبة الطاقة وضريبة القيمة المضافة، فلم تكن الضريبة تُفرض إلا على الفرق الصافي. وتذكر ACM ذلك في موقعها للمستهلكين.',
          'يخص التغيير التوصيلات الصغيرة: يعرّفها موقع business.gov.nl بأنها توصيلات لا تتجاوز 3x80 أمبير، وتقول الجهة المنظِّمة ACM إن للأسرة العادية توصيلة من هذا النوع.',
        ],
      },
      feedInPayment: {
        id: 'feed-in-payment',
        title: 'كم يدرّ الكيلوواط ساعة المُصدَّر بعد 2027',
        content: [
          '**بعد خصم رسوم التصدير، لا تدرّ الكهرباء المُصدَّرة عادةً إلا القليل جدًا.** يقدّر مركز معلومات المستهلك Milieu Centraal المبلغ الصافي بنحو 1.25 سنت لكل kWh في العقد الثابت أو المتغير. وتذكر الحكومة الهولندية أن التعويض والرسوم يُخصم أحدهما من الآخر، فقد لا يبقى شيء، وحين تفوق الرسوم التعويض يصبح التصدير مكلفًا. ويشير Milieu Centraal إلى أن بعض شركات التوريد الصغيرة تحتسب مبلغًا صافيًا سالبًا، وتقول ACM إن ذلك غير محظور في حالتها، ما لم تصبح التعرفة غير معقولة.',
          '**مثال بالأرقام السابقة (للتوضيح لا للتنبؤ):** حتى نهاية 2026 يعني تصدير 3,000 kWh وسحب 4,000 kWh دفع ثمن 1,000 kWh، إضافةً إلى أي رسوم تصدير تفرضها شركتك حاليًا. ومن 2027 تدفع سعر عقدك، شاملًا ضريبة الطاقة وضريبة القيمة المضافة، عن الـ 4,000 kWh كلها، وتتلقى تعويض 3,000 kWh مطروحًا منه رسوم التصدير. وعند 1.25 سنت صافيًا لكل kWh يساوي ذلك نحو 37.50 يورو سنويًا. المبلغ الفعلي يحدده عقدك. هذه أرقام بحجم منظومة سطح؛ أما نظام الشرفة فيصدّر أقل بكثير.',
          '**نوع العقد يحدد إمكان تغيّر التعويض.** وفق ACM لا يجوز لشركة التوريد تغيير التعويض في عقد ثابت السعر. وفي العقد المتغير لا يجوز ذلك إلا إذا نصّ العقد أو الشروط عليه بوضوح، مع إشعار قبل شهر على الأقل. وفي العقد الديناميكي يتبع التعويض سعر الكهرباء الحالي وقد يختلف من ساعة إلى أخرى. وقد لاحظت ACM أن شركات العقود الديناميكية تكاد لا تفرض رسوم تصدير أو لا تفرضها، لكن هذه العقود لا تناسب إلا من يستطيع تحمّل تعرفات شديدة التقلب.',
        ],
      },
      contractCheck: {
        id: 'contract-check',
        title: 'تفاصيل العقد والرسوم التي ينبغي مراجعتها قبل 2027',
        content: [
          '**راجع في عقد الطاقة ثلاثة بنود: تعويض التصدير لكل kWh، ورسم التصدير (terugleverkosten)، وكيفية تعامل العقد مع الانتقال في 1 يناير 2027.** توضح ACM أن رسوم التصدير قد تكون مبلغًا ثابتًا أو رسمًا على كل kWh مُصدَّر، وأنها قد تتجاوز أحيانًا تعويض الكهرباء المُصدَّرة.',
          '**لا تستطيع شركات التوريد تأجيل تاريخ الانتهاء القانوني، لكن شروط عقدك قد تظل مهمة.** تذكر ACM أن العقد قد يمنح حق المقاصة وفق شروطه الخاصة، وأن على شركة التوريد تقسيم استهلاكك وتصديرك إلى الفترة حتى 31 ديسمبر 2026 والفترة منذ 1 يناير 2027. وتنصح ACM بمقارنة العروض بعناية، خصوصًا العقود التي تمتد بعد 2027. لا نذكر هنا تعرفات شركات بعينها لأن العروض تتغير كثيرًا.',
          '**لا يجوز لشركة التوريد تعديل شروط عقد يمتد بعد 2027 إلا إذا كانت الشروط الحالية تشرح السبب بوضوح.** وفي هذه الحالة تذكر ACM أنه يمكنك الانتقال إلى شركة توريد أخرى دون رسوم. وإذا وصلك إشعار تعديل كهذا، فقارنه بتعويض التصدير ورسم التصدير في عقدك الحالي قبل أن توافق عليه.',
          '**ابتداءً من 1 يناير 2027 يجب على شركة التوريد أن تشرح في عرض العقد كيف تحسب رسوم التصدير، وأن تُظهر الفاتورة الرسم لكل kWh مُصدَّر.** وفق الحكومة الهولندية لا يجوز أن تغطي الرسوم إلا تكاليف تتحملها الشركة فعلًا. ويُظهر مرصد الطاقة لدى ACM فروقًا كبيرة بين الشركات والعقود، وتتوقع ACM انخفاض الرسوم بعد 1 يناير 2027.',
          '**تأكد من تسجيل نظامك.** تذكر ACM أن الألواح الشمسية يجب أن تُسجَّل عبر Energieleveren.nl، ويمكن للمركِّب أن يقوم بذلك عنك. ولا تنص هذه الإرشادات على قاعدة منفصلة للأنظمة القابلة للتوصيل بالمقبس، فاسأل مشغّل الشبكة إن لم تكن متأكدًا. أما الحدود الكهربائية وشروط التأمين لنظام المقبس فتُراجَع على حدة مع كهربائي ومع شركة التأمين.',
        ],
        callouts: [
          { type: 'info', text: 'هذه الصفحة معلومات عامة وليست استشارة قانونية أو مالية. راجع عقدك الخاص واسأل شركة التوريد أو مستشارًا مؤهلًا قبل اتخاذ القرار.' },
        ],
      },
      batteryConnection: {
        id: 'battery-connection',
        title: 'لماذا تزداد قيمة الاستهلاك الذاتي والبطاريات',
        content: [
          '**من دون المقاصة، يوفّر الـ kWh الذي تستهلكه بنفسك سعر التجزئة كاملًا، بينما لا يدرّ الـ kWh المُصدَّر سوى تعويض شركة التوريد.** عند الحد الأدنى القانوني يساوي هذا التعويض نصف السعر قبل ضريبة الطاقة وضريبة القيمة المضافة، أي أقل بكثير من نصف ما يكلفه الـ kWh عند العدّاد. يمكن للبطارية أو لنقل الاستهلاك إلى ساعات النهار، كتشغيل الغسالة عند الظهر، أن تلتقط جزءًا من هذا الفرق.',
          'تفترض منظمة المستهلكين Milieu Centraal أن نحو 30% من إنتاج منظومة سطح نموذجية يُستهلك مباشرة ونحو 70% يُصدَّر، وتذكر عائدًا سنويًا بدون مقاصة يبلغ نحو 170 يورو لست ألواح (أرقام استرشادية). المنظومات القابلة للتوصيل بالمقبس صغيرة مقارنةً بالحمل الأساسي الدائم للأسرة، لذا تُصدّر عادةً نسبة أقل؛ وبالنسبة إلى كثير منها يكون نقل الاستهلاك أرخص خطوة أولى وتبقى البطارية اختيارية. اختبار القرار في [هل تحتاج إلى بطارية للطاقة الشمسية للشرفة؟](/ar/balcony-solar/do-you-need-a-battery-balcony-solar)، والقواعد والأسعار الحالية في [بطاريات الطاقة الشمسية للشرفة في 2027](/ar/balcony-solar/balcony-solar-battery-storage-standard-2027).',
          '**مسألة ضريبية جديدة لأصحاب البطاريات:** ابتداءً من 1 يناير 2027 يمكن لشركات التوريد تجنّب فرض ضريبة الطاقة مرتين على الكهرباء التي تكتفي البطارية المنزلية بتخزينها ثم إعادتها إلى الشبكة، إذا أثبتت ذلك ببيانات العدّاد الذكي ومنعت الاحتيال. وتقول الحكومة إنه يمكن اعتماد الطريقة لاحقًا أيضًا، فاسأل شركتك. كما تحذّر ACM من بائعين يقصدون الناس عند الباب أو بالهاتف ويضغطون لشراء سريع، وتؤكد أنه ليس صحيحًا أن انتهاء المقاصة يجعل البطارية ضرورية.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        links: [
          {
            url: 'https://www.eerstekamer.nl/wetsvoorstel/36611_wet_beeindiging',
            title: 'Eerste Kamer — مشروع القانون 36611 (Wet beëindiging salderingsregeling)',
            description: 'تواريخ التصويت (Tweede Kamer في 14 نوفمبر 2024؛ Eerste Kamer في 17 ديسمبر 2024)، والنفاذ في 1 يناير 2027، وحكم «التعويض المعقول»',
          },
          {
            url: 'https://consument.acm.nl/elektriciteit-en-gas/duurzame-energie/wat-is-salderen',
            title: 'ACM ConsuWijzer — Salderen en terugleveren',
            description: 'إرشادات الجهة المنظِّمة للمستهلكين: حدّ أدنى 50% حتى 1 يناير 2030، ورسوم التصدير، والعقود التي تتجاوز تاريخ الانتهاء',
          },
          {
            url: 'https://www.acm.nl/nl/node/27579',
            title: 'ACM — خبر عن رسوم التصدير والتعويض',
            description: 'موقف الجهة المنظِّمة: التعويض السالب صافيًا غير محظور ما لم تصبح التعرفة غير معقولة؛ وخطط الرقابة',
          },
          {
            url: 'https://www.milieucentraal.nl/energie-besparen/zonnepanelen/salderingsregeling-voor-zonnepanelen/',
            title: 'Milieu Centraal — Salderingsregeling voor zonnepanelen',
            description: 'معلومات مستقلة للمستهلكين: انتهاء المقاصة، ونسبة الاستخدام المباشر',
          },
          {
            url: 'https://www.rijksoverheid.nl/onderwerpen/energie-thuis/salderingsregeling',
            title: 'Rijksoverheid — Salderingsregeling stopt in 2027',
            description: 'صفحة حكومية: انتهاء المقاصة، حدّ 50% حتى 2030، خصم الرسوم من التعويض، شفافية الرسوم من 2027',
          },
          {
            url: 'https://www.milieucentraal.nl/energie-besparen/zonnepanelen/zonnestroom-als-de-saldering-stopt-dit-moet-je-weten/',
            title: 'Milieu Centraal — Zonnestroom zonder saldering',
            description: 'صافي التعويض لكل kWh، ونسبة الاستهلاك الذاتي، والعائد السنوي بدون مقاصة',
          },
          {
            url: 'https://www.acm.nl/nl/publicaties/energiemonitor-acm-einde-salderingsregeling-goed-moment-om-energiecontract-te-controleren',
            title: 'ACM — Energiemonitor, 12-11-2026',
            description: 'خبر الجهة المنظِّمة في 12 نوفمبر 2026: فروق الرسوم وتوقع انخفاضها والتحذير من بائعي البطاريات',
          },
          {
            url: 'https://consument.acm.nl/mooi-aanbod-om-energie-te-besparen-de-telefoon-aan-de-deur-stop-het-gesprek-start-je-eigen-check',
            title: 'ACM ConsuWijzer — Stop het gesprek. Start je eigen check',
            description: 'تحذير الجهة المنظِّمة، مُحدَّث في 5 نوفمبر 2026: عروض البيع بالهاتف وعند الباب؛ انتهاء المقاصة لا يجعل البطارية المنزلية ضرورية',
          },
          {
            url: 'https://www.rijksoverheid.nl/actueel/nieuws/2026/12/07/dubbele-belasting-thuisbatterijen-te-voorkomen-vanaf-2027',
            title: 'Rijksoverheid — Dubbele belasting thuisbatterijen, 07-12-2026',
            description: 'خبر حكومي في 7 ديسمبر 2026: تجنب ازدواج ضريبة الطاقة على البطاريات المنزلية من 2027',
          },
          {
            url: 'https://www.acm.nl/en/node/28627',
            title: 'ACM — Feed-in costs for solar power',
            description: 'دراسة الجهة المنظِّمة في 17 ديسمبر 2025: رسوم التصدير والعقود الديناميكية',
          },
          {
            url: 'https://business.gov.nl/amendments/netting-scheme-solar-panels-ends/',
            title: 'Business.gov.nl — Netting scheme for solar panels ends',
            description: 'ملخص وكالة المشاريع الهولندية لصغار المستهلكين',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'متى ينتهي نظام Net Metering في هولندا؟',
            a: 'في 1 يناير 2027. أقرّ Tweede Kamer قانون Wet beëindiging salderingsregeling في 14 نوفمبر 2024، وأقرّه Eerste Kamer في 17 ديسمبر 2024. وحتى ذلك التاريخ تستمر المقاصة الحالية.',
          },
          {
            q: 'كيف يعمل النظام الهولندي الحالي؟',
            a: 'تُجرى مقاصة 1:1 بين الكهرباء المسحوبة من الشبكة والمُصدَّرة إليها خلال فترة الفوترة، شاملةً ضريبة الطاقة وضريبة القيمة المضافة. حتى 1 يناير 2027 تدفع الأسرة التي تُصدّر 3,000 kWh وتسحب 4,000 kWh ثمن الفرق فقط، أي 1,000 kWh.',
          },
          {
            q: 'ما الذي يحلّ محل Net Metering بعد 1 يناير 2027؟',
            a: 'تدين شركات التوريد للأسر بـ«تعويض معقول» عن الكهرباء التي تُصدّرها. ووفق ACM يجب ألا يقل حتى 1 يناير 2030 عن 50% من السعر المدفوع للكهرباء دون ضريبة الطاقة وضريبة القيمة المضافة. لا يحدد القانون سعرًا ثابتًا، لذا يعتمد السعر الفعلي على شركة التوريد.',
          },
          {
            q: 'هل يمكن لشركات التوريد الاستمرار في فرض رسوم التصدير؟',
            a: 'نعم. وفق ACM تبقى رسوم التصدير (terugleverkosten) ممكنة، كمبلغ ثابت أو لكل kWh مُصدَّر، وقد تتجاوز أحيانًا التعويض. انظر إلى الرسم والتعويض معًا عند مقارنة العقود.',
          },
          {
            q: 'ماذا يحدث لعقد يمتد بعد 1 يناير 2027؟',
            a: 'لا تستطيع شركة التوريد تأجيل التاريخ القانوني، لكن شروط عقدك قد تمنحك حق المقاصة. ووفق ACM على الشركة تقسيم استهلاكك وتصديرك إلى الفترة حتى 31 ديسمبر 2026 والفترة منذ 1 يناير 2027.',
          },
          {
            q: 'هل تنطبق هذه القاعدة خارج هولندا؟',
            a: 'لا. إنه قانون هولندي. لدى الدول الأخرى، ومنها ألمانيا، قواعدها الخاصة للتصدير والتسجيل؛ راجع [دليل الوضع القانوني دولة بدولة](/ar/balcony-solar/is-balcony-solar-legal-country-guide).',
          },
          {
            q: 'هل ينبغي أن أشتري بطارية بسبب هذا التغيير؟',
            a: 'ليس تلقائيًا. يتسع الفرق بين سعر التجزئة وتعويض التصدير، مما يصبّ في مصلحة الاستهلاك الذاتي، لكن البطارية لا تُجدي إلا إذا تجاوز الفرق الموفَّر تكلفتها. ابدأ باختبار «الرقم الواحد» في دليل قرار البطارية.',
          },
          {
            q: 'كيف يُعوَّض في هولندا عن الكهرباء التي يصدّرها نظام الطاقة الشمسية للشرفة؟',
            a: 'تصف مصادر هذه الصفحة (القانون وACM وMilieu Centraal) التعويض عن الكهرباء المُصدَّرة بصورة عامة ولا تحدد سعرًا منفصلًا للأنظمة القابلة للتوصيل بالمقبس. لذلك تبقى القواعد العامة هي المرجع: حتى 1 يناير 2030 يجب ألا يقل التعويض عن 50% من السعر دون ضريبة الطاقة وضريبة القيمة المضافة لكل kWh، مع خصم أي رسم تصدير. اسأل شركة التوريد كيف تتعامل مع توصيلتك. تصدّر أنظمة المقبس الصغيرة عادةً نسبة أقل من منظومات السطح، والكهرباء المستهلكة مباشرة لا تخضع للضريبة.',
          },
          {
            q: 'هل يمكنني ترك شركة التوريد دون رسوم إذا تغيّر عقدي بسبب نهاية saldering؟',
            a: 'نعم، في الحالة التي تصفها ACM. لا يجوز لشركة التوريد تعديل عقد يمتد بعد 2027 إلا إذا كانت الشروط الحالية تشرح السبب بوضوح، وعندها يمكنك الانتقال إلى شركة توريد أخرى دون رسوم. راجع صياغة عقدك، واسأل شركة التوريد أو ACM إذا لم تكن متأكدًا.',
          },
          {
            q: 'كم يُدفع مقابل الكهرباء المُصدَّرة في هولندا من 2027؟',
            a: 'حتى 1 يناير 2030 يجب ألا يقل التعويض عن 50% من سعر التوريد دون ضريبة الطاقة وضريبة القيمة المضافة، وتُخصم منه رسوم التصدير. ويقدّر Milieu Centraal الصافي بنحو 1.25 سنت لكل kWh في العقود الثابتة أو المتغيرة، وتحتسب بعض الشركات مبلغًا سالبًا.',
          },
          {
            q: 'هل يجب تسجيل الألواح الشمسية في هولندا، بما فيها ألواح المقبس؟',
            a: 'تذكر ACM أن الألواح الشمسية يجب أن تُسجَّل عبر Energieleveren.nl، ويمكن للمركِّب القيام بذلك. ولا تنص إرشاداتها على قاعدة منفصلة لأنظمة المقبس، فاسأل مشغّل الشبكة إن لم تكن متأكدًا.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[بطاريات الطاقة الشمسية للشرفة في 2027: هل تصبح معيارًا؟](/ar/balcony-solar/balcony-solar-battery-storage-standard-2027) — القواعد والأسعار الحالية والأدلة على المراجحة السعرية وراء سؤال التخزين',
          '[هل تحتاج إلى بطارية للطاقة الشمسية للشرفة؟](/ar/balcony-solar/do-you-need-a-battery-balcony-solar) — اختبار فجوة تعويض التصدير، المتأثر مباشرة بانتهاء saldering',
          '[هل الطاقة الشمسية للشرفة قانونية؟ دليل دولة بدولة](/ar/balcony-solar/is-balcony-solar-legal-country-guide) — متتبع قانوني عالمي',
        ],
      },
    },
  },
  de: {
    theme: 'Balcony Solar Legislation',
    heroImage: '/images/net-metering-rollback-balcony-solar-2027-overview-hero-de.webp',
    title: 'Niederlande: Net Metering endet 2027 – Folgen für Balkonkraftwerke',
    seoTitle: 'Einspeisevergütung Niederlande 2027: Balkonkraftwerk',
    intro: 'Die Niederlande beenden zum 1. Januar 2027 die Saldering, also die 1:1-Verrechnung von eingespeistem und bezogenem Strom. Das Gesetz hat das niederländische Parlament Ende 2024 passiert. Danach erhalten Haushalte, die Strom einspeisen, von ihrem Versorger eine „angemessene Vergütung“, für die bis 2030 eine gesetzliche Untergrenze gilt. Diese Seite behandelt nur die niederländische Änderung; sie ist kein allgemeiner EU-Ratgeber zum Net Metering und keine Rechts- oder Finanzberatung.',
    metaDescription: 'Einspeisevergütung Niederlande ab 2027: Saldering endet, bis 2030 mindestens 50 % des Preises ohne Steuern, Gebühren möglich. Mit Rechenbeispiel.',
    publishDate: '2026-07-18',
    dateModified: '2026-12-18',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Beginner',
    audience: 'Niederländische Balkonkraftwerk-Besitzer und -Käufer, die vom Ende der Saldering betroffen sind',
    primaryTerm: 'Saldering Niederlande endet 2027',
    targetKeywords: [
      'saldering 2027 niederlande',
      'netzeinspeisung balkonkraftwerk niederlande',
      'balkonkraftwerk niederlande 2027',
      'terugleververgoeding 2027', 'einspeisevergütung niederlande',
    ],
    leadAnswerBlock: '**Die Niederlande beenden die 1:1-Verrechnung (Saldering) am 1. Januar 2027. Die Einspeisevergütung muss danach „angemessen“ sein, bis 2030 mindestens 50 % des Preises ohne Steuern; Einspeisegebühren sind möglich, Eigenverbrauch wird wertvoller.**',
    quickAnswerTop: {
      de: {
        question: 'Endet das Net Metering für Balkonkraftwerke 2027?',
        answer: 'Ja, aber nur in den Niederlanden. Das Wet beëindiging salderingsregeling tritt am 1. Januar 2027 in Kraft (Abstimmung in der Tweede Kamer am 14. November 2024, in der Eerste Kamer am 17. Dezember 2024). Danach zahlen Versorger eine „angemessene Vergütung“ für eingespeisten Strom, die bis zum 1. Januar 2030 mindestens 50 % des Preises ohne Energiesteuer und Mehrwertsteuer betragen muss; Einspeisegebühren sind weiterhin erlaubt. Es handelt sich um ein niederländisches Gesetz; die Regeln anderer EU-Länder ändern sich dadurch nicht.',
        bullets: [
          'Die Verrechnung endet am 1. Januar 2027 durch das Wet beëindiging salderingsregeling (Gesetzentwurf 36611)',
          'Eingespeister Strom wird dann „angemessen“ vergütet: mindestens 50 % des Preises ohne Energiesteuer und Mehrwertsteuer bis zum 1. Januar 2030',
          'Versorger dürfen weiterhin Einspeisegebühren (terugleverkosten) erheben, die laut Regulierer ACM mitunter höher ausfallen als die Vergütung für den eingespeisten Strom',
          'Versorger können den Stichtag nicht verschieben; sie müssen Bezug und Einspeisung in die Zeiträume vor und ab dem 1. Januar 2027 aufteilen',
          'Eigenverbrauch gewinnt an Wert; ein Speicher lohnt sich nur, wenn die Lücke zwischen Bezugspreis und Einspeisevergütung groß genug ist',
        ],
        updatedDate: '2026-12-18',
      },
    },
    toc: [
      { label: 'Das Wichtigste auf einen Blick', anchor: '#key-takeaways', },
      { label: 'Die Regelung, die endet, und was sie ersetzt', anchor: '#current-scheme', },
      { label: 'Einspeisevergütung Niederlande: was die kWh nach 2027 bringt', anchor: '#feed-in-payment', },
      { label: 'Vertrags- und Gebührendetails, die Sie vor 2027 prüfen sollten', anchor: '#contract-check', },
      { label: 'Warum Eigenverbrauch und Batteriespeicher an Wert gewinnen', anchor: '#battery-connection', },
      { label: 'Quellen', anchor: '#sources', },
      { label: 'Häufig gestellte Fragen', anchor: '#faq', },
      { label: 'Weiterführende Artikel', anchor: '#related-reading', },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Die Niederlande beenden die Saldering (1:1-Verrechnung) am 1. Januar 2027; das Gesetz wurde am 14. November 2024 von der Tweede Kamer und am 17. Dezember 2024 von der Eerste Kamer angenommen.',
          'Bis zum 1. Januar 2027 werden eingespeister und bezogener Strom verrechnet: Wer 3.000 kWh einspeist und 4.000 kWh bezieht, zahlt für 1.000 kWh.',
          'Ab 2027 schulden Versorger eine „angemessene Vergütung“ für eingespeisten Strom. Bis zum 1. Januar 2030 muss sie laut der niederländischen Regulierungsbehörde ACM mindestens 50 % des Preises ohne Energiesteuer und Mehrwertsteuer betragen.',
          'Einspeisegebühren bleiben erlaubt und können höher sein als die Vergütung für den eingespeisten Strom. Die ACM hat erklärt, dass eine netto negative Vergütung als solche nicht verboten ist, sofern sie nicht zu unangemessenen Tarifen führt.',
          'Das ist eine rein niederländische Änderung. Sie berührt die Regeln für Balkonkraftwerke in Deutschland oder anderen Ländern nicht.',
        ],
      },
      currentScheme: {
        id: 'current-scheme',
        title: 'Die Regelung, die endet, und was sie ersetzt',
        content: [
          '**Bei der Saldering werden aus dem Netz bezogener und ins Netz eingespeister Strom 1:1 verrechnet, einschließlich Energiesteuer und Mehrwertsteuer.** Bis zum 1. Januar 2027 zahlt ein Haushalt, der 3.000 kWh einspeist und 4.000 kWh bezieht, für die Differenz von 1.000 kWh. Die Regelung endet gesetzlich am 1. Januar 2027. Das Wet beëindiging salderingsregeling (Gesetzentwurf 36611) wurde am 14. November 2024 von der Tweede Kamer und am 17. Dezember 2024 von der Eerste Kamer angenommen.',
          '**Ab dem 1. Januar 2027 haben Haushalte für den eingespeisten Strom Anspruch auf eine „angemessene Vergütung“ (redelijke vergoeding) ihres Versorgers.** Das Gesetz legt keinen festen Preis fest. Laut der Verbraucherseite der Regulierungsbehörde ACM muss die Vergütung bis zum 1. Januar 2030 mindestens 50 % des gezahlten Strompreises ohne Energiesteuer und Mehrwertsteuer betragen. Die ACM überwacht, ob die Vergütung angemessen ist. Da die Untergrenze nur bis 2030 vorgesehen ist, sollten Sie bei Vertragsabschluss oder -verlängerung die dann geltenden Regeln prüfen.',
          '**Ab 2027 zahlen Sie Energiesteuer und Mehrwertsteuer auf den gesamten Strom, den Sie aus dem Netz beziehen; direkt verbrauchter Strom aus Ihrer eigenen Anlage bleibt steuerfrei.** Bei der Saldering schloss die Verrechnung Energiesteuer und Mehrwertsteuer ein, sodass nur die Differenz besteuert wurde. Das erklärt die ACM auf ihrer Verbraucherseite.',
          'Die Änderung betrifft kleine Anschlüsse: business.gov.nl definiert diese als Anschlüsse mit höchstens 3x80 Ampere, und laut der Regulierungsbehörde ACM hat ein normaler Haushalt einen solchen.',
        ],
      },
      feedInPayment: {
        id: 'feed-in-payment',
        title: 'Einspeisevergütung Niederlande: was die kWh nach 2027 bringt',
        content: [
          '**Nach Abzug der Einspeisegebühren bringt eingespeister Strom typischerweise sehr wenig ein.** Die Verbraucherinformationsstelle Milieu Centraal beziffert den Nettobetrag bei einem Fest- oder variablen Vertrag auf rund 1,25 Cent pro kWh. Laut niederländischer Regierung werden Vergütung und Gebühren miteinander verrechnet, sodass am Ende nichts übrig bleiben kann; sind die Gebühren höher als die Vergütung, kostet das Einspeisen Geld. Milieu Centraal weist darauf hin, dass einige kleine Versorger netto einen negativen Betrag berechnen, was laut ACM in ihrem Fall nicht verboten ist, sofern die Tarife nicht unangemessen werden.',
          '**Rechenbeispiel mit den obigen Zahlen (Veranschaulichung, keine Prognose):** Bis Ende 2026 bedeutet 3.000 kWh Einspeisung bei 4.000 kWh Bezug, dass Sie 1.000 kWh bezahlen, zuzüglich etwaiger Einspeisegebühren, die Ihr Versorger schon heute erhebt. Ab 2027 zahlen Sie für alle 4.000 kWh Ihren Vertragspreis einschließlich Energiesteuer und Mehrwertsteuer und erhalten die Vergütung für 3.000 kWh abzüglich der Einspeisegebühren. Bei netto 1,25 Cent pro kWh sind das etwa 37,50 € im Jahr. Den tatsächlichen Betrag bestimmt Ihr Vertrag. Das sind Werte einer Dachanlage; ein Balkonkraftwerk speist weit weniger ein.',
          '**Die Vertragsart bestimmt, ob sich die Vergütung ändern kann.** Laut ACM darf ein Versorger die Vergütung in einem Festpreisvertrag nicht ändern. In einem variablen Vertrag darf er das nur, wenn Vertrag oder Bedingungen dies klar vorsehen, mit mindestens einem Monat Vorankündigung. Bei einem dynamischen Vertrag folgt sie dem aktuellen Strompreis und kann sich von Stunde zu Stunde unterscheiden. Die ACM hat festgestellt, dass dynamische Versorger kaum oder gar keine Einspeisekosten berechnen, solche Verträge aber nur für Menschen geeignet sind, die stark schwankende Tarife verkraften können.',
        ],
      },
      contractCheck: {
        id: 'contract-check',
        title: 'Vertrags- und Gebührendetails, die Sie vor 2027 prüfen sollten',
        content: [
          '**Prüfen Sie in Ihrem Stromvertrag drei Punkte: die Einspeisevergütung pro kWh, die Einspeisegebühr (terugleverkosten) und den Umgang des Vertrags mit dem Wechsel am 1. Januar 2027.** Die ACM erläutert, dass Einspeisegebühren ein Festbetrag oder ein Preis pro eingespeister kWh sein können und mitunter höher ausfallen als die Vergütung für den eingespeisten Strom.',
          '**Versorger können den gesetzlichen Stichtag nicht verschieben, die Vertragsbedingungen können aber weiterhin eine Rolle spielen.** Die ACM führt aus, dass ein Vertrag nach seinen eigenen Bedingungen weiterhin ein Recht auf Verrechnung gewähren kann und dass der Versorger Bezug und Einspeisung in den Zeitraum bis zum 31. Dezember 2026 und den Zeitraum ab dem 1. Januar 2027 aufteilen muss. Die ACM rät, Angebote sorgfältig zu vergleichen, besonders Verträge mit Laufzeit über 2027 hinaus. Konkrete Versorgertarife nennen wir hier nicht, da sich Angebote häufig ändern.',
          '**Ein Versorger darf die Bedingungen eines Vertrags, der über 2027 hinausläuft, nur ändern, wenn die bisherigen Vertragsbedingungen klar erklären, warum.** In diesem Fall können Sie laut ACM kostenlos zu einem anderen Versorger wechseln. Erhalten Sie eine solche Änderungsmitteilung, vergleichen Sie sie vor der Zustimmung mit der Einspeisevergütung und der Einspeisegebühr Ihres bisherigen Vertrags.',
          '**Ab dem 1. Januar 2027 muss ein Versorger im Vertragsangebot erklären, wie seine Einspeisegebühren berechnet werden, und die Rechnung muss die Gebühr pro eingespeister kWh ausweisen.** Laut niederländischer Regierung dürfen die Gebühren nur Kosten decken, die dem Versorger tatsächlich entstehen. Der Energiemonitor der ACM zeigt große Unterschiede zwischen Versorgern und Verträgen; die ACM erwartet, dass die Einspeisegebühren nach dem 1. Januar 2027 sinken.',
          '**Prüfen Sie, ob Ihre Anlage angemeldet ist.** Laut ACM müssen Solarmodule über Energieleveren.nl angemeldet werden; das kann auch Ihr Installateur übernehmen. Diese Hinweise enthalten keine eigene Regel für Steckersolargeräte, fragen Sie im Zweifel Ihren Netzbetreiber. Elektrische Grenzen und Versicherungsbedingungen für ein Steckersolargerät klären Sie gesondert mit einer Elektrofachkraft und Ihrem Versicherer.',
        ],
        callouts: [
          { type: 'info', text: 'Diese Seite bietet allgemeine Informationen, keine Rechts- oder Finanzberatung. Prüfen Sie Ihren eigenen Vertrag und fragen Sie Ihren Versorger oder eine qualifizierte Beratung, bevor Sie entscheiden.' },
        ],
      },
      batteryConnection: {
        id: 'battery-connection',
        title: 'Warum Eigenverbrauch und Batteriespeicher an Wert gewinnen',
        content: [
          '**Ohne Verrechnung spart eine selbst verbrauchte kWh den vollen Endkundenpreis, während eine eingespeiste kWh nur die Vergütung des Versorgers einbringt.** An der gesetzlichen Untergrenze beträgt diese Vergütung die Hälfte des Preises vor Energiesteuer und Mehrwertsteuer – deutlich weniger als die Hälfte dessen, was eine kWh am Zähler kostet. Ein Speicher oder verlagerter Verbrauch, etwa eine Waschmaschine am Mittag, kann einen Teil dieser Lücke abschöpfen.',
          'Die Verbraucherorganisation Milieu Centraal geht davon aus, dass bei einer typischen Dachanlage etwa 30 % des Ertrags direkt genutzt und rund 70 % eingespeist werden, und nennt einen Jahresertrag ohne Verrechnung von etwa 170 € für sechs Module (Richtwerte). Steckersolargeräte sind im Verhältnis zur dauerhaften Grundlast eines Haushalts klein und speisen daher typischerweise einen geringeren Anteil ein; für viele ist das Verlagern des Verbrauchs der günstigere erste Schritt, und ein Speicher ist optional. Den Entscheidungstest finden Sie unter [Brauchen Sie einen Batteriespeicher für Ihr Balkonkraftwerk?](/de/balcony-solar/do-you-need-a-battery-balcony-solar), aktuelle Regeln und Preise unter [Batteriespeicher für Balkonkraftwerke 2027](/de/balcony-solar/balcony-solar-battery-storage-standard-2027).',
          '**Neuer Steuerpunkt für Speicherbesitzer:** Ab dem 1. Januar 2027 können Versorger vermeiden, Energiesteuer doppelt auf Strom zu berechnen, den ein Heimspeicher nur zwischenspeichert und wieder ins Netz einspeist, wenn sie das mit Smart-Meter-Daten nachweisen und Missbrauch vorbeugen. Laut Regierung können Versorger das Verfahren auch später einführen, fragen Sie also Ihren. Die ACM warnt außerdem vor Verkäufern, die an der Haustür oder am Telefon zu einem schnellen Kauf drängen, und stellt klar, dass das Ende der Verrechnung keinen Speicher erforderlich macht.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        links: [
          {
            url: 'https://www.eerstekamer.nl/wetsvoorstel/36611_wet_beeindiging',
            title: 'Eerste Kamer – Gesetzentwurf 36611, Wet beëindiging salderingsregeling',
            description: 'Abstimmungsdaten (Tweede Kamer 14. November 2024; Eerste Kamer 17. Dezember 2024), Inkrafttreten 1. Januar 2027, Regelung zur „angemessenen Vergütung“',
          },
          {
            url: 'https://consument.acm.nl/elektriciteit-en-gas/duurzame-energie/wat-is-salderen',
            title: 'ACM ConsuWijzer – Salderen en terugleveren',
            description: 'Verbraucherinformation des Regulierers: Untergrenze von 50 % bis 1. Januar 2030, Einspeisegebühren, Verträge über den Stichtag hinaus',
          },
          {
            url: 'https://www.acm.nl/nl/node/27579',
            title: 'ACM – Meldung zu Einspeisegebühren und Vergütung',
            description: 'Aussage des Regulierers, dass netto negative Vergütungen nicht verboten sind, solange die Tarife nicht unangemessen werden; Aufsichtspläne',
          },
          {
            url: 'https://www.milieucentraal.nl/energie-besparen/zonnepanelen/salderingsregeling-voor-zonnepanelen/',
            title: 'Milieu Centraal – Salderingsregeling voor zonnepanelen',
            description: 'Unabhängige Verbraucherinformation: Ende der Verrechnung, Direktnutzungsanteil',
          },
          {
            url: 'https://www.rijksoverheid.nl/onderwerpen/energie-thuis/salderingsregeling',
            title: 'Rijksoverheid — Salderingsregeling stopt in 2027',
            description: 'Regierungsseite: Ende der Verrechnung, 50-%-Untergrenze bis 2030, Verrechnung von Gebühren und Vergütung, Gebührentransparenz ab 2027',
          },
          {
            url: 'https://www.milieucentraal.nl/energie-besparen/zonnepanelen/zonnestroom-als-de-saldering-stopt-dit-moet-je-weten/',
            title: 'Milieu Centraal — Zonnestroom zonder saldering',
            description: 'Nettovergütung pro kWh, Eigenverbrauchsanteil, Jahresertrag ohne Verrechnung',
          },
          {
            url: 'https://www.acm.nl/nl/publicaties/energiemonitor-acm-einde-salderingsregeling-goed-moment-om-energiecontract-te-controleren',
            title: 'ACM — Energiemonitor, 12-11-2026',
            description: 'Meldung des Regulierers vom 12. November 2026: Unterschiede bei Einspeisegebühren, erwarteter Rückgang, Warnung vor Speicherverkäufern',
          },
          {
            url: 'https://consument.acm.nl/mooi-aanbod-om-energie-te-besparen-de-telefoon-aan-de-deur-stop-het-gesprek-start-je-eigen-check',
            title: 'ACM ConsuWijzer — Stop het gesprek. Start je eigen check',
            description: 'Warnung des Regulierers, aktualisiert am 5. November 2026: Verkaufsangebote am Telefon und an der Haustür; das Ende der Verrechnung macht keinen Heimspeicher erforderlich',
          },
          {
            url: 'https://www.rijksoverheid.nl/actueel/nieuws/2026/12/07/dubbele-belasting-thuisbatterijen-te-voorkomen-vanaf-2027',
            title: 'Rijksoverheid — Dubbele belasting thuisbatterijen, 07-12-2026',
            description: 'Regierungsmeldung vom 7. Dezember 2026: Vermeidung doppelter Energiesteuer bei Heimspeichern ab 2027',
          },
          {
            url: 'https://www.acm.nl/en/node/28627',
            title: 'ACM — Feed-in costs for solar power',
            description: 'Studie des Regulierers vom 17. Dezember 2025: Einspeisekosten, dynamische Verträge',
          },
          {
            url: 'https://business.gov.nl/amendments/netting-scheme-solar-panels-ends/',
            title: 'Business.gov.nl — Netting scheme for solar panels ends',
            description: 'Zusammenfassung der niederländischen Unternehmensagentur für Kleinverbraucher',
          },
          {
            url: 'https://consument.acm.nl/elektriciteit-en-gas/duurzame-energie/teruglevering-van-elektriciteit',
            title: 'ACM ConsuWijzer — Energie opwekken en terugleveren',
            description: 'Verbraucherinformation des Regulierers zur Anmeldung der Einspeisung und zum Zähler (geprüft am 18. Dezember 2026)',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wann endet das Net Metering in den Niederlanden?',
            a: 'Am 1. Januar 2027. Das Wet beëindiging salderingsregeling wurde am 14. November 2024 von der Tweede Kamer und am 17. Dezember 2024 von der Eerste Kamer angenommen. Bis zum Stichtag gilt die bisherige Verrechnung weiter.',
          },
          {
            q: 'Wie funktioniert die aktuelle niederländische Regelung?',
            a: 'Aus dem Netz bezogener und eingespeister Strom werden über den Abrechnungszeitraum 1:1 verrechnet, einschließlich Energiesteuer und Mehrwertsteuer. Bis zum 1. Januar 2027 zahlt ein Haushalt, der 3.000 kWh einspeist und 4.000 kWh bezieht, nur für die Differenz von 1.000 kWh.',
          },
          {
            q: 'Was ersetzt das Net Metering nach dem 1. Januar 2027?',
            a: 'Versorger schulden Haushalten eine „angemessene Vergütung“ für den eingespeisten Strom. Laut ACM muss sie bis zum 1. Januar 2030 mindestens 50 % des gezahlten Strompreises ohne Energiesteuer und Mehrwertsteuer betragen. Das Gesetz legt keinen festen Preis fest, der tatsächliche Satz hängt also von Ihrem Versorger ab.',
          },
          {
            q: 'Dürfen Versorger weiterhin Einspeisegebühren erheben?',
            a: 'Ja. Laut ACM bleiben Einspeisegebühren (terugleverkosten) möglich, als Festbetrag oder pro eingespeister kWh, und sie können mitunter höher sein als die Vergütung. Betrachten Sie Gebühr und Vergütung beim Vertragsvergleich gemeinsam.',
          },
          {
            q: 'Was passiert mit einem Vertrag, der über den 1. Januar 2027 hinausläuft?',
            a: 'Ihr Versorger kann den gesetzlichen Stichtag nicht verschieben, die Vertragsbedingungen können Ihnen aber weiterhin ein Recht auf Verrechnung geben. Laut ACM muss der Versorger Bezug und Einspeisung in den Zeitraum bis zum 31. Dezember 2026 und den Zeitraum ab dem 1. Januar 2027 aufteilen.',
          },
          {
            q: 'Gilt diese Regel auch außerhalb der Niederlande?',
            a: 'Nein, es ist ein niederländisches Gesetz. Andere Länder, auch Deutschland, haben eigene Einspeise- und Anmelderegeln; siehe den [Länderüberblick zur Rechtslage](/de/balcony-solar/is-balcony-solar-legal-country-guide).',
          },
          {
            q: 'Sollte ich mir wegen dieser Änderung einen Batteriespeicher zulegen?',
            a: 'Nicht automatisch. Die Lücke zwischen Endkundenpreis und Einspeisevergütung wächst, was den Eigenverbrauch begünstigt, aber ein Speicher lohnt sich nur, wenn die eingesparte Lücke seine Kosten übersteigt. Beginnen Sie mit dem Ein-Zahlen-Test im Entscheidungsratgeber zum Batteriespeicher.',
          },
          {
            q: 'Wie wird in den Niederlanden der PV-Strom vom BKW (Balkonkraftwerk) vergütet?',
            a: 'Die Quellen dieser Seite (Gesetz, ACM und Milieu Centraal) beschreiben die Vergütung für eingespeisten Strom allgemein und legen keinen eigenen Satz für Steckersolargeräte fest. Maßgeblich sind daher die allgemeinen Regeln: bis zum 1. Januar 2030 mindestens 50 % des Preises ohne Energiesteuer und Mehrwertsteuer pro kWh, abzüglich einer möglichen Einspeisegebühr. Fragen Sie Ihren Versorger, wie er Ihren Anschluss behandelt. Kleine Steckersolargeräte speisen meist einen geringeren Anteil ein als Dachanlagen, und direkt verbrauchter Strom wird nicht besteuert.',
          },
          {
            q: 'Kann ich meinen Versorger kostenlos verlassen, wenn sich mein Vertrag wegen des Endes der Saldering ändert?',
            a: 'Ja, in dem Fall, den die ACM beschreibt. Ein Versorger darf einen Vertrag, der über 2027 hinausläuft, nur ändern, wenn die bisherigen Bedingungen klar erklären, warum; dann können Sie kostenlos zu einem anderen Versorger wechseln. Prüfen Sie den Wortlaut Ihres Vertrags und fragen Sie im Zweifel Ihren Versorger oder die ACM.',
          },
          {
            q: 'Wie hoch ist die Einspeisevergütung in den Niederlanden ab 2027?',
            a: 'Bis zum 1. Januar 2030 muss die Vergütung mindestens 50 % des Lieferpreises ohne Energiesteuer und Mehrwertsteuer betragen. Einspeisegebühren werden damit verrechnet. Milieu Centraal beziffert das Nettoergebnis bei Fest- oder variablen Verträgen auf rund 1,25 Cent pro kWh; einige Versorger berechnen einen negativen Betrag.',
          },
          {
            q: 'Müssen Solarmodule, auch Steckersolargeräte, in den Niederlanden angemeldet werden?',
            a: 'Laut ACM müssen Solarmodule über Energieleveren.nl angemeldet werden, was auch ein Installateur übernehmen kann. Eine eigene Regel für Steckersolargeräte nennt die Behörde dort nicht; fragen Sie im Zweifel Ihren Netzbetreiber.',
          },
          {
            q: 'Wen muss ich vor dem Einspeisen informieren, und welchen Stromzähler brauche ich?',
            a: 'Laut der Verbraucherseite der ACM informieren Sie zuerst Ihren Stromversorger: Möglicherweise erhalten Sie einen anderen Vertrag, und Sie können eine Anpassung Ihres Abschlags verlangen. Danach melden Sie die Einspeisung über Energieleveren.nl beim Netzbetreiber an, was auch Ihr Installateur übernehmen kann. Seit 2026 ist zum Einspeisen ein intelligenter oder digitaler Zähler nötig; bei einem digitalen Zähler übermitteln Sie die Stände selbst (geprüft am 18. Dezember 2026). Die Hinweise gelten für eigene Stromerzeugung allgemein und unterscheiden Steckersolargeräte nicht.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Batteriespeicher für Balkonkraftwerke 2027: Wird er zum Standard?](/de/balcony-solar/balcony-solar-battery-storage-standard-2027) — aktuelle Regeln, Preise und die Belege zur Tarifarbitrage hinter der Speicherfrage',
          '[Brauchen Sie einen Batteriespeicher für Ihr Balkonkraftwerk?](/de/balcony-solar/do-you-need-a-battery-balcony-solar) — der Entscheidungstest zur Einspeisevergütungslücke, die vom Ende der Saldering direkt betroffen ist',
          '[Ist Balkonkraftwerk-Solar legal? Ein Länder-Überblick](/de/balcony-solar/is-balcony-solar-legal-country-guide) — globaler Rechtstracker',
        ],
      },
    },
  },
  es: {
    theme: 'Balcony Solar Legislation',
    heroImage: '/images/net-metering-rollback-balcony-solar-2027-overview-hero-es.webp',
    title: 'Países Bajos: el fin del net metering en 2027 y la energía solar de balcón',
    seoTitle: 'Países Bajos: fin del saldering en 2027 y solar de balcón',
    intro: 'Los Países Bajos ponen fin el 1 de enero de 2027 al saldering, la compensación 1:1 entre la electricidad inyectada y la consumida. La ley fue aprobada por el Parlamento neerlandés a finales de 2024. A partir de entonces, los hogares que inyectan electricidad reciben de su comercializadora una «compensación razonable», con un mínimo legal hasta 2030. Esta página trata solo el cambio neerlandés; no es una guía general de net metering en la UE ni asesoramiento jurídico o financiero.',
    metaDescription: 'Fin del saldering neerlandés el 1 de enero de 2027. Hasta 2030, mínimo del 50 % del precio sin impuestos, antes de posibles cargos. Solar de balcón.',
    publishDate: '2026-07-18',
    dateModified: '2026-12-18',
    readTime: '7 min de lectura',
    educationalLevel: 'Beginner',
    audience: 'Propietarios y compradores neerlandeses de energía solar de balcón afectados por el fin del saldering',
    primaryTerm: 'fin del saldering países bajos 2027',
    targetKeywords: [
      'saldering 2027 países bajos',
      'balance neto energía solar balcón países bajos',
      'energía solar de balcón países bajos 2027',
      'terugleververgoeding 2027',
    ],
    leadAnswerBlock: '**Los Países Bajos ponen fin a la compensación 1:1 (saldering) el 1 de enero de 2027. La electricidad inyectada recibe entonces una «compensación razonable», al menos el 50 % del precio sin impuestos hasta 2030; con posibles cargos por inyección, el autoconsumo gana valor.**',
    quickAnswerTop: {
      es: {
        question: '¿Termina el net metering para la energía solar de balcón en 2027?',
        answer: 'Sí, solo en los Países Bajos. La Wet beëindiging salderingsregeling entra en vigor el 1 de enero de 2027 (votación de la Tweede Kamer el 14 de noviembre de 2024 y de la Eerste Kamer el 17 de diciembre de 2024). Después de esa fecha, las comercializadoras pagan una «compensación razonable» por la electricidad inyectada, que hasta el 1 de enero de 2030 debe ser al menos el 50 % del precio sin impuesto energético ni IVA, y pueden cobrar cargos por inyección. Es una ley neerlandesa; no cambia las reglas de otros países de la UE.',
        bullets: [
          'La compensación termina el 1 de enero de 2027 según la Wet beëindiging salderingsregeling (proyecto de ley 36611)',
          'La electricidad inyectada recibe entonces una «compensación razonable»: al menos el 50 % del precio sin impuesto energético ni IVA hasta el 1 de enero de 2030',
          'Las comercializadoras pueden seguir cobrando cargos por inyección (terugleverkosten), que según el regulador ACM a veces superan el pago por la electricidad inyectada',
          'Las comercializadoras no pueden aplazar la fecha; deben dividir consumo e inyección en los periodos anterior y posterior al 1 de enero de 2027',
          'El autoconsumo gana valor; una batería solo compensa si la diferencia entre tu precio de compra y tu pago por inyección es suficientemente grande',
        ],
        updatedDate: '2026-12-18',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways', },
      { label: 'El esquema que termina y lo que lo sustituye', anchor: '#current-scheme', },
      { label: 'Cuánto rinde un kilovatio hora inyectado a partir de 2027', anchor: '#feed-in-payment', },
      { label: 'Detalles de contrato y cargos que conviene revisar antes de 2027', anchor: '#contract-check', },
      { label: 'Por qué ganan valor el autoconsumo y las baterías', anchor: '#battery-connection', },
      { label: 'Fuentes', anchor: '#sources', },
      { label: 'Preguntas frecuentes', anchor: '#faq', },
      { label: 'Lecturas relacionadas', anchor: '#related-reading', },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Los Países Bajos terminan el saldering (compensación 1:1) el 1 de enero de 2027; la ley fue aprobada por la Tweede Kamer el 14 de noviembre de 2024 y por la Eerste Kamer el 17 de diciembre de 2024.',
          'Hasta el 1 de enero de 2027, la electricidad inyectada y la consumida se compensan: inyectar 3.000 kWh y consumir 4.000 kWh significa pagar 1.000 kWh.',
          'Desde 2027 las comercializadoras deben una «compensación razonable» por la electricidad inyectada. Hasta el 1 de enero de 2030 debe ser al menos el 50 % del precio sin impuesto energético ni IVA, según el regulador neerlandés ACM.',
          'Los cargos por inyección siguen permitidos y pueden superar el pago por la electricidad inyectada. La ACM ha indicado que una compensación neta negativa no está prohibida en sí misma, salvo que genere tarifas poco razonables.',
          'Es un cambio exclusivamente neerlandés. No modifica las reglas de la energía solar de balcón en Alemania ni en otros países.',
        ],
      },
      currentScheme: {
        id: 'current-scheme',
        title: 'El esquema que termina y lo que lo sustituye',
        content: [
          '**Con el saldering, la electricidad tomada de la red y la inyectada en ella se compensan 1:1, incluidos el impuesto energético y el IVA.** Hasta el 1 de enero de 2027, un hogar que inyecta 3.000 kWh y consume 4.000 kWh paga la diferencia de 1.000 kWh. El esquema termina por ley el 1 de enero de 2027. La Wet beëindiging salderingsregeling (proyecto de ley 36611) fue aprobada por la Tweede Kamer el 14 de noviembre de 2024 y por la Eerste Kamer el 17 de diciembre de 2024.',
          '**Desde el 1 de enero de 2027, los hogares tienen derecho a una «compensación razonable» (redelijke vergoeding) de su comercializadora por la electricidad que inyectan.** La ley no fija un precio. Según el sitio para consumidores del regulador ACM, la compensación debe ser al menos el 50 % del precio pagado por la electricidad sin impuesto energético ni IVA hasta el 1 de enero de 2030. La ACM supervisa que la compensación sea razonable. Como el mínimo está previsto solo hasta 2030, revisa las reglas vigentes cuando firmes o renueves un contrato.',
          '**Desde 2027 pagas el impuesto energético y el IVA por toda la electricidad que tomas de la red; la electricidad de tu propia instalación que consumes directamente no tributa.** Con el saldering, la compensación incluía el impuesto energético y el IVA, así que solo se gravaba la diferencia neta. Lo indica la ACM en su web para consumidores.',
          'El cambio afecta a las conexiones pequeñas: business.gov.nl las define como conexiones de un máximo de 3x80 amperios y, según el regulador ACM, un hogar normal tiene una de ellas.',
        ],
      },
      feedInPayment: {
        id: 'feed-in-payment',
        title: 'Cuánto rinde un kilovatio hora inyectado a partir de 2027',
        content: [
          '**Una vez descontados los cargos por inyección, la electricidad inyectada suele rendir muy poco.** El centro de información al consumidor Milieu Centraal sitúa la cifra neta en torno a 1,25 céntimos por kWh con un contrato fijo o variable. El Gobierno neerlandés indica que la compensación y los cargos se restan entre sí, de modo que puede no quedar nada, y que cuando los cargos superan la compensación, inyectar cuesta dinero. Milieu Centraal señala que unas pocas comercializadoras pequeñas cobran un importe neto negativo, lo que según la ACM no está prohibido en su caso, siempre que las tarifas no sean poco razonables.',
          '**Ejemplo con las cifras anteriores (ilustrativo, no una previsión):** hasta finales de 2026, inyectar 3.000 kWh y consumir 4.000 kWh significa pagar 1.000 kWh, más los cargos por inyección que tu comercializadora ya cobre. A partir de 2027 pagas el precio de tu contrato, con impuesto energético e IVA, por los 4.000 kWh, y recibes la compensación por 3.000 kWh menos los cargos por inyección. Con 1,25 céntimos netos por kWh son unos 37,50 € al año. La cifra real depende de tu contrato. Son cifras de una instalación de tejado; un sistema de balcón inyecta mucho menos.',
          '**El tipo de contrato determina si el pago puede cambiar.** Según la ACM, una comercializadora no puede modificar la compensación en un contrato de tarifa fija. En un contrato variable solo puede hacerlo si el contrato o las condiciones lo dicen claramente, con al menos un mes de preaviso. Con un contrato dinámico sigue el precio actual de la electricidad y puede variar de una hora a otra. La ACM ha señalado que las comercializadoras dinámicas cobran pocos o ningún cargo por inyección, pero que esos contratos solo convienen a quien puede asumir tarifas muy fluctuantes.',
        ],
      },
      contractCheck: {
        id: 'contract-check',
        title: 'Detalles de contrato y cargos que conviene revisar antes de 2027',
        content: [
          '**Revisa tres puntos de tu contrato de energía: el pago por kWh inyectado, el cargo por inyección (terugleverkosten) y cómo trata el contrato el cambio del 1 de enero de 2027.** La ACM explica que los cargos por inyección pueden ser un importe fijo o un cargo por kWh inyectado, y que a veces son mayores que la compensación por la electricidad inyectada.',
          '**Las comercializadoras no pueden aplazar la fecha legal de fin, pero las condiciones de tu contrato pueden seguir importando.** La ACM indica que un contrato puede seguir otorgando un derecho a compensación según sus propios términos, y que la comercializadora debe dividir tu consumo e inyección en el periodo hasta el 31 de diciembre de 2026 y el periodo desde el 1 de enero de 2027. La ACM aconseja comparar las ofertas con cuidado, sobre todo los contratos que superan 2027. Aquí no citamos tarifas de comercializadoras porque las ofertas cambian a menudo.',
          '**Una comercializadora solo puede modificar las condiciones de un contrato que se prolonga más allá de 2027 si las condiciones actuales explican claramente el motivo.** En ese caso, según la ACM, puedes cambiar de comercializadora sin coste. Si recibes un aviso de cambio así, compáralo con el pago por inyección y el cargo por inyección de tu contrato actual antes de aceptarlo.',
          '**Desde el 1 de enero de 2027, una comercializadora debe explicar en su oferta de contrato cómo calcula los cargos por inyección, y la factura debe mostrar el cargo por cada kWh inyectado.** Según el Gobierno neerlandés, los cargos solo pueden cubrir costes que la comercializadora realmente asume. El monitor energético de la ACM muestra grandes diferencias entre comercializadoras y contratos, y la ACM prevé que los cargos bajen después del 1 de enero de 2027.',
          '**Comprueba que tu instalación esté registrada.** La ACM indica que los paneles solares deben registrarse en Energieleveren.nl y que un instalador puede hacerlo por ti. Esa guía no fija una norma aparte para los sistemas enchufables; si tienes dudas, pregunta a tu gestor de red. Los límites eléctricos y las condiciones del seguro de un sistema enchufable se comprueban por separado con un electricista y tu aseguradora.',
        ],
        callouts: [
          { type: 'info', text: 'Esta página ofrece información general, no asesoramiento jurídico ni financiero. Revisa tu propio contrato y consulta con tu comercializadora o con un asesor cualificado antes de decidir.' },
        ],
      },
      batteryConnection: {
        id: 'battery-connection',
        title: 'Por qué ganan valor el autoconsumo y las baterías',
        content: [
          '**Sin compensación, un kWh que usas tú mismo ahorra el precio minorista completo, mientras que un kWh exportado solo rinde la compensación de la comercializadora.** En el mínimo legal, ese pago es la mitad del precio antes del impuesto energético y el IVA, es decir, bastante menos de la mitad de lo que cuesta un kWh en el contador. Una batería o el desplazamiento del consumo, por ejemplo poner la lavadora a mediodía, puede aprovechar parte de esa diferencia.',
          'La organización de consumidores Milieu Centraal supone que alrededor del 30 % de la producción de una instalación de tejado típica se usa directamente y cerca del 70 % se inyecta, y da un rendimiento anual sin compensación de unos 170 € para seis paneles (cifras orientativas). Los sistemas plug-in son pequeños frente al consumo base permanente de un hogar, por lo que normalmente inyectan una parte menor; para muchos, desplazar el consumo es el primer paso más barato y la batería es opcional. La prueba de decisión está en [¿Necesitas una batería para la energía solar de balcón?](/es/balcony-solar/do-you-need-a-battery-balcony-solar) y las reglas y precios actuales en [Baterías para energía solar de balcón en 2027](/es/balcony-solar/balcony-solar-battery-storage-standard-2027).',
          '**Una novedad fiscal para quien tiene batería:** desde el 1 de enero de 2027, las comercializadoras pueden evitar cobrar dos veces el impuesto energético por la electricidad que una batería doméstica solo almacena y devuelve a la red, si lo demuestran con datos del contador inteligente y previenen el fraude. El Gobierno indica que también pueden aplicar el método más adelante, así que pregunta a la tuya. La ACM advierte además de vendedores que abordan a la gente en la puerta o por teléfono y presionan para comprar rápido, y afirma que no es cierto que el fin de la compensación haga necesaria una batería.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        links: [
          {
            url: 'https://www.eerstekamer.nl/wetsvoorstel/36611_wet_beeindiging',
            title: 'Eerste Kamer – proyecto de ley 36611, Wet beëindiging salderingsregeling',
            description: 'Fechas de votación (Tweede Kamer 14 de noviembre de 2024; Eerste Kamer 17 de diciembre de 2024), entrada en vigor el 1 de enero de 2027, disposición sobre la «compensación razonable»',
          },
          {
            url: 'https://consument.acm.nl/elektriciteit-en-gas/duurzame-energie/wat-is-salderen',
            title: 'ACM ConsuWijzer – Salderen en terugleveren',
            description: 'Información del regulador para consumidores: mínimo del 50 % hasta el 1 de enero de 2030, cargos por inyección, contratos que cruzan la fecha de fin',
          },
          {
            url: 'https://www.acm.nl/nl/node/27579',
            title: 'ACM – noticia sobre cargos por inyección y compensación',
            description: 'Declaración del regulador: la compensación neta negativa no está prohibida mientras las tarifas no sean poco razonables; planes de supervisión',
          },
          {
            url: 'https://www.milieucentraal.nl/energie-besparen/zonnepanelen/salderingsregeling-voor-zonnepanelen/',
            title: 'Milieu Centraal – Salderingsregeling voor zonnepanelen',
            description: 'Información independiente para consumidores: fin de la compensación, proporción de uso directo',
          },
          {
            url: 'https://www.rijksoverheid.nl/onderwerpen/energie-thuis/salderingsregeling',
            title: 'Rijksoverheid — Salderingsregeling stopt in 2027',
            description: 'Página del Gobierno: fin de la compensación, mínimo del 50 % hasta 2030, resta entre cargos y compensación, transparencia de cargos desde 2027',
          },
          {
            url: 'https://www.milieucentraal.nl/energie-besparen/zonnepanelen/zonnestroom-als-de-saldering-stopt-dit-moet-je-weten/',
            title: 'Milieu Centraal — Zonnestroom zonder saldering',
            description: 'Compensación neta por kWh, proporción de autoconsumo, rendimiento anual sin compensación',
          },
          {
            url: 'https://www.acm.nl/nl/publicaties/energiemonitor-acm-einde-salderingsregeling-goed-moment-om-energiecontract-te-controleren',
            title: 'ACM — Energiemonitor, 12-11-2026',
            description: 'Noticia del regulador del 12 de noviembre de 2026: diferencias en los cargos, bajada prevista, advertencia sobre vendedores de baterías',
          },
          {
            url: 'https://consument.acm.nl/mooi-aanbod-om-energie-te-besparen-de-telefoon-aan-de-deur-stop-het-gesprek-start-je-eigen-check',
            title: 'ACM ConsuWijzer — Stop het gesprek. Start je eigen check',
            description: 'Advertencia del regulador, actualizada el 5 de noviembre de 2026: ofertas por teléfono y a domicilio; el fin de la compensación no hace necesaria una batería doméstica',
          },
          {
            url: 'https://www.rijksoverheid.nl/actueel/nieuws/2026/12/07/dubbele-belasting-thuisbatterijen-te-voorkomen-vanaf-2027',
            title: 'Rijksoverheid — Dubbele belasting thuisbatterijen, 07-12-2026',
            description: 'Noticia del Gobierno del 7 de diciembre de 2026: evitar el doble impuesto energético en baterías domésticas desde 2027',
          },
          {
            url: 'https://www.acm.nl/en/node/28627',
            title: 'ACM — Feed-in costs for solar power',
            description: 'Estudio del regulador del 17 de diciembre de 2025: cargos por inyección, contratos dinámicos',
          },
          {
            url: 'https://business.gov.nl/amendments/netting-scheme-solar-panels-ends/',
            title: 'Business.gov.nl — Netting scheme for solar panels ends',
            description: 'Resumen de la agencia neerlandesa de empresas para pequeños consumidores',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuándo termina el net metering en los Países Bajos?',
            a: 'El 1 de enero de 2027. La Wet beëindiging salderingsregeling fue aprobada por la Tweede Kamer el 14 de noviembre de 2024 y por la Eerste Kamer el 17 de diciembre de 2024. Hasta esa fecha sigue vigente la compensación actual.',
          },
          {
            q: '¿Cómo funciona el esquema neerlandés actual?',
            a: 'La electricidad tomada de la red y la inyectada se compensan 1:1 durante el periodo de facturación, incluidos el impuesto energético y el IVA. Hasta el 1 de enero de 2027, un hogar que inyecta 3.000 kWh y consume 4.000 kWh paga solo la diferencia de 1.000 kWh.',
          },
          {
            q: '¿Qué sustituye al net metering después del 1 de enero de 2027?',
            a: 'Las comercializadoras deben a los hogares una «compensación razonable» por la electricidad que inyectan. Según la ACM, hasta el 1 de enero de 2030 debe ser al menos el 50 % del precio pagado por la electricidad sin impuesto energético ni IVA. La ley no fija un precio, así que la tarifa real depende de tu comercializadora.',
          },
          {
            q: '¿Pueden las comercializadoras seguir cobrando cargos por inyección?',
            a: 'Sí. Según la ACM, los cargos por inyección (terugleverkosten) siguen siendo posibles, como importe fijo o por kWh inyectado, y a veces pueden ser mayores que la compensación. Mira el cargo y el pago juntos al comparar contratos.',
          },
          {
            q: '¿Qué pasa con un contrato que dura más allá del 1 de enero de 2027?',
            a: 'Tu comercializadora no puede aplazar la fecha legal, pero las condiciones de tu contrato pueden seguir dándote derecho a compensación. Según la ACM, la comercializadora debe dividir tu consumo e inyección en el periodo hasta el 31 de diciembre de 2026 y el periodo desde el 1 de enero de 2027.',
          },
          {
            q: '¿Se aplica esta regla fuera de los Países Bajos?',
            a: 'No. Es una ley neerlandesa. Otros países, incluida Alemania, tienen sus propias reglas de inyección y registro; consulta la [guía legal país por país](/es/balcony-solar/is-balcony-solar-legal-country-guide).',
          },
          {
            q: '¿Debería comprar una batería por este cambio?',
            a: 'No automáticamente. La diferencia entre el precio minorista y el pago por inyección aumenta, lo que favorece el autoconsumo, pero una batería solo compensa si la diferencia ahorrada supera su coste. Empieza por la prueba de un solo número de la guía de decisión sobre baterías.',
          },
          {
            q: '¿Cómo se paga en los Países Bajos la electricidad inyectada por un sistema solar de balcón?',
            a: 'Las fuentes de esta página (la ley, la ACM y Milieu Centraal) describen la compensación por la electricidad inyectada de forma general y no fijan una tarifa aparte para los sistemas enchufables. Por eso la referencia son las reglas generales: hasta el 1 de enero de 2030, al menos el 50 % del precio sin impuesto energético ni IVA por kWh, menos cualquier cargo por inyección. Pregunta a tu comercializadora cómo trata tu conexión. Los sistemas enchufables pequeños suelen inyectar una parte menor que los de tejado, y la electricidad consumida directamente no tributa.',
          },
          {
            q: '¿Puedo cambiar de comercializadora sin coste si mi contrato cambia por el fin del saldering?',
            a: 'Sí, en el caso que describe la ACM. Una comercializadora solo puede modificar un contrato que se prolonga más allá de 2027 si las condiciones actuales explican claramente el motivo; entonces puedes cambiar de comercializadora sin coste. Revisa la redacción de tu contrato y, si tienes dudas, consulta a tu comercializadora o a la ACM.',
          },
          {
            q: '¿Cuánto se paga por la electricidad inyectada en los Países Bajos a partir de 2027?',
            a: 'Hasta el 1 de enero de 2030 la compensación debe ser al menos el 50 % del precio de suministro sin impuesto energético ni IVA. Los cargos por inyección se restan de ella. Milieu Centraal sitúa el resultado neto en torno a 1,25 céntimos por kWh con un contrato fijo o variable; algunas comercializadoras cobran un importe negativo.',
          },
          {
            q: '¿Hay que registrar en los Países Bajos los paneles solares, también los enchufables?',
            a: 'La ACM indica que los paneles solares deben registrarse en Energieleveren.nl, algo que puede hacer un instalador. Su guía no fija una norma aparte para los sistemas enchufables; si tienes dudas, pregunta a tu gestor de red.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Baterías para energía solar de balcón en 2027: ¿se vuelven estándar?](/es/balcony-solar/balcony-solar-battery-storage-standard-2027) — reglas y precios actuales y la evidencia sobre arbitraje tarifario detrás de la pregunta del almacenamiento',
          '[¿Necesitas una batería para la energía solar de balcón?](/es/balcony-solar/do-you-need-a-battery-balcony-solar) — la prueba de la brecha de pago por inyección, afectada directamente por el fin del saldering',
          '[¿Es legal la energía solar de balcón? Guía por países](/es/balcony-solar/is-balcony-solar-legal-country-guide) — seguimiento legal global',
        ],
      },
    },
  },
  fr: {
    theme: 'Balcony Solar Legislation',
    heroImage: '/images/net-metering-rollback-balcony-solar-2027-overview-hero-fr.webp',
    title: 'Pays-Bas : la fin du net metering en 2027 et le solaire de balcon',
    seoTitle: 'Pays-Bas : fin du saldering en 2027 et solaire de balcon',
    intro: 'Les Pays-Bas mettent fin au 1er janvier 2027 au saldering, la compensation 1:1 entre l\'électricité injectée et l\'électricité soutirée. La loi a été adoptée par le Parlement néerlandais fin 2024. Ensuite, les ménages qui injectent de l\'électricité reçoivent de leur fournisseur une « rémunération raisonnable », assortie d\'un plancher légal jusqu\'en 2030. Cette page ne traite que de ce changement néerlandais ; ce n\'est ni un guide général du net metering dans l\'UE ni un conseil juridique ou financier.',
    metaDescription: 'Fin du saldering néerlandais le 1er janvier 2027. Jusqu\'en 2030, au moins 50 % du prix hors taxes, avant frais éventuels. Effets sur le solaire de balcon.',
    publishDate: '2026-07-18',
    dateModified: '2026-12-18',
    readTime: '7 min de lecture',
    educationalLevel: 'Beginner',
    audience: 'Propriétaires et acheteurs néerlandais de solaire de balcon concernés par la fin du saldering',
    primaryTerm: 'fin du saldering pays-bas 2027',
    targetKeywords: [
      'saldering 2027 pays-bas',
      'compensation solaire balcon pays-bas',
      'solaire de balcon pays-bas 2027',
      'terugleververgoeding 2027',
    ],
    leadAnswerBlock: '**Les Pays-Bas mettent fin à la compensation 1:1 (saldering) le 1er janvier 2027. L’électricité injectée reçoit ensuite une « rémunération raisonnable », au moins 50 % du prix hors taxes jusqu’en 2030 ; avec d’éventuels frais d’injection, l’autoconsommation gagne en valeur.**',
    quickAnswerTop: {
      fr: {
        question: 'Le net metering prend-il fin pour le solaire de balcon en 2027 ?',
        answer: 'Oui, aux Pays-Bas uniquement. La Wet beëindiging salderingsregeling entre en vigueur le 1er janvier 2027 (vote de la Tweede Kamer le 14 novembre 2024, vote de la Eerste Kamer le 17 décembre 2024). Après cette date, les fournisseurs paient une « rémunération raisonnable » pour l\'électricité injectée, d\'au moins 50 % du prix hors taxe énergétique et TVA jusqu\'au 1er janvier 2030, et ils peuvent facturer des frais d\'injection. Il s\'agit d\'une loi néerlandaise ; elle ne modifie pas les règles des autres pays de l\'UE.',
        bullets: [
          'La compensation prend fin le 1er janvier 2027 en vertu de la Wet beëindiging salderingsregeling (projet de loi 36611)',
          'L\'électricité injectée reçoit alors une « rémunération raisonnable » : au moins 50 % du prix hors taxe énergétique et TVA jusqu\'au 1er janvier 2030',
          'Les fournisseurs peuvent toujours facturer des frais d\'injection (terugleverkosten), qui, selon le régulateur ACM, dépassent parfois la rémunération de l\'électricité injectée',
          'Les fournisseurs ne peuvent pas reporter la date ; ils doivent répartir consommation et injection entre les périodes avant et à partir du 1er janvier 2027',
          'L\'autoconsommation gagne en valeur ; une batterie n\'est rentable que si l\'écart entre votre prix d\'achat et votre rémunération d\'injection est assez grand',
        ],
        updatedDate: '2026-12-18',
      },
    },
    toc: [
      { label: 'Points clés', anchor: '#key-takeaways', },
      { label: 'Le dispositif qui prend fin et ce qui le remplace', anchor: '#current-scheme', },
      { label: 'Ce que rapporte un kilowattheure injecté après 2027', anchor: '#feed-in-payment', },
      { label: 'Les points de contrat et de frais à vérifier avant 2027', anchor: '#contract-check', },
      { label: 'Pourquoi l\'autoconsommation et les batteries gagnent en valeur', anchor: '#battery-connection', },
      { label: 'Sources', anchor: '#sources', },
      { label: 'Questions fréquemment posées', anchor: '#faq', },
      { label: 'Lectures connexes', anchor: '#related-reading', },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Les Pays-Bas mettent fin au saldering (compensation 1:1) le 1er janvier 2027 ; la loi a été adoptée par la Tweede Kamer le 14 novembre 2024 et par la Eerste Kamer le 17 décembre 2024.',
          'Jusqu\'au 1er janvier 2027, l\'électricité injectée et soutirée est compensée : injecter 3 000 kWh et en soutirer 4 000 revient à payer 1 000 kWh.',
          'À partir de 2027, les fournisseurs doivent une « rémunération raisonnable » pour l\'électricité injectée. Jusqu\'au 1er janvier 2030, elle doit atteindre au moins 50 % du prix hors taxe énergétique et TVA, selon le régulateur néerlandais ACM.',
          'Les frais d\'injection restent autorisés et peuvent dépasser la rémunération de l\'électricité injectée. L\'ACM a indiqué qu\'une rémunération nette négative n\'est pas interdite en soi, tant qu\'elle n\'aboutit pas à des tarifs déraisonnables.',
          'Il s\'agit d\'un changement purement néerlandais. Il ne modifie pas les règles du solaire de balcon en Allemagne ni ailleurs.',
        ],
      },
      currentScheme: {
        id: 'current-scheme',
        title: 'Le dispositif qui prend fin et ce qui le remplace',
        content: [
          '**Avec le saldering, l\'électricité soutirée du réseau et celle qui y est injectée sont compensées 1:1, taxe énergétique et TVA comprises.** Jusqu\'au 1er janvier 2027, un ménage qui injecte 3 000 kWh et soutire 4 000 kWh paie la différence de 1 000 kWh. Le dispositif prend fin par la loi le 1er janvier 2027. La Wet beëindiging salderingsregeling (projet de loi 36611) a été adoptée par la Tweede Kamer le 14 novembre 2024 et par la Eerste Kamer le 17 décembre 2024.',
          '**À partir du 1er janvier 2027, les ménages ont droit à une « rémunération raisonnable » (redelijke vergoeding) de leur fournisseur pour l’électricité injectée.** La loi ne fixe pas de prix. Selon le site grand public du régulateur ACM, la rémunération doit représenter au moins 50 % du prix payé pour l\'électricité hors taxe énergétique et TVA jusqu\'au 1er janvier 2030. L\'ACM contrôle le caractère raisonnable de la rémunération. Comme le plancher n\'est prévu que jusqu\'en 2030, vérifiez les règles en vigueur lorsque vous signez ou renouvelez un contrat.',
          '**À partir de 2027, vous payez la taxe énergétique et la TVA sur toute l\'électricité que vous soutirez du réseau ; l\'électricité de votre propre installation que vous consommez directement n\'est pas taxée.** Avec le saldering, la compensation incluait la taxe énergétique et la TVA, si bien que seule la différence nette était taxée. C\'est ce qu\'indique l\'ACM sur son site pour les consommateurs.',
          'Le changement concerne les petits raccordements : business.gov.nl les définit comme des raccordements de 3x80 ampères au maximum, et selon le régulateur ACM un ménage ordinaire en dispose.',
        ],
      },
      feedInPayment: {
        id: 'feed-in-payment',
        title: 'Ce que rapporte un kilowattheure injecté après 2027',
        content: [
          '**Après déduction des frais d’injection, l’électricité injectée rapporte généralement très peu.** Le centre d’information des consommateurs Milieu Centraal situe le montant net à environ 1,25 centime par kWh avec un contrat fixe ou variable. Le gouvernement néerlandais indique que la rémunération et les frais se compensent, de sorte qu’il peut ne rien rester, et que lorsque les frais dépassent la rémunération, injecter coûte de l’argent. Milieu Centraal signale que quelques petits fournisseurs facturent un montant net négatif, ce qui, selon l’ACM, n’est pas interdit dans leur cas, tant que les tarifs restent raisonnables.',
          '**Exemple avec les chiffres ci-dessus (illustration, pas une prévision) :** jusqu’à fin 2026, injecter 3 000 kWh et soutirer 4 000 kWh revient à payer 1 000 kWh, plus les frais d’injection éventuellement déjà facturés. À partir de 2027, vous payez le prix de votre contrat, taxe énergétique et TVA comprises, pour les 4 000 kWh, et vous recevez la rémunération de 3 000 kWh moins les frais d’injection. À 1,25 centime net par kWh, cela fait environ 37,50 € par an. Le montant réel dépend de votre contrat. Ce sont des volumes d’installation en toiture ; un kit de balcon injecte bien moins.',
          '**Le type de contrat détermine si le paiement peut changer.** Selon l’ACM, un fournisseur ne peut pas modifier la rémunération dans un contrat à tarif fixe. Dans un contrat variable, il ne peut le faire que si le contrat ou les conditions le prévoient clairement, avec au moins un mois de préavis. Avec un contrat dynamique, elle suit le prix actuel de l’électricité et peut varier d’une heure à l’autre. L’ACM a relevé que les fournisseurs dynamiques facturent peu ou pas de frais d’injection, mais que ces contrats ne conviennent qu’à ceux qui peuvent supporter des tarifs très fluctuants.',
        ],
      },
      contractCheck: {
        id: 'contract-check',
        title: 'Les points de contrat et de frais à vérifier avant 2027',
        content: [
          '**Vérifiez trois éléments dans votre contrat d\'énergie : la rémunération d\'injection par kWh, les frais d\'injection (terugleverkosten) et la façon dont le contrat gère le passage du 1er janvier 2027.** L\'ACM explique que les frais d\'injection peuvent être un montant fixe ou un tarif par kWh injecté, et qu\'ils peuvent parfois dépasser la rémunération de l\'électricité injectée.',
          '**Les fournisseurs ne peuvent pas reporter la date légale, mais les conditions de votre contrat peuvent rester importantes.** L\'ACM précise qu\'un contrat peut encore ouvrir un droit à la compensation selon ses propres termes, et que le fournisseur doit répartir votre consommation et votre injection entre la période jusqu\'au 31 décembre 2026 et celle à partir du 1er janvier 2027. L\'ACM conseille de comparer attentivement les offres, surtout les contrats qui dépassent 2027. Nous ne citons pas de tarifs de fournisseurs, car les offres changent souvent.',
          '**Un fournisseur ne peut modifier les conditions d\'un contrat qui se prolonge au-delà de 2027 que si les conditions actuelles en expliquent clairement la raison.** Dans ce cas, selon l\'ACM, vous pouvez changer de fournisseur sans frais. Si vous recevez un tel avis de modification, comparez-le avec la rémunération d\'injection et les frais d\'injection de votre contrat actuel avant de l\'accepter.',
          '**À partir du 1er janvier 2027, un fournisseur doit expliquer dans son offre de contrat comment il calcule ses frais d’injection, et la facture doit indiquer les frais par kWh injecté.** Selon le gouvernement néerlandais, les frais ne peuvent couvrir que des coûts réellement supportés par le fournisseur. Le moniteur de l’énergie de l’ACM montre de grands écarts entre fournisseurs et contrats, et l’ACM s’attend à une baisse des frais après le 1er janvier 2027.',
          '**Vérifiez que votre installation est enregistrée.** L’ACM indique que les panneaux solaires doivent être enregistrés sur Energieleveren.nl, ce qu’un installateur peut faire pour vous. Ces indications ne prévoient pas de règle distincte pour les systèmes à brancher ; en cas de doute, interrogez votre gestionnaire de réseau. Les limites électriques et les conditions d’assurance d’un système à brancher se vérifient à part avec un électricien et votre assureur.',
        ],
        callouts: [
          { type: 'info', text: 'Cette page donne des informations générales, pas un conseil juridique ou financier. Vérifiez votre propre contrat et interrogez votre fournisseur ou un conseiller qualifié avant de décider.' },
        ],
      },
      batteryConnection: {
        id: 'battery-connection',
        title: 'Pourquoi l\'autoconsommation et les batteries gagnent en valeur',
        content: [
          '**Sans compensation, un kWh consommé vous-même économise le prix de détail complet, alors qu\'un kWh exporté ne rapporte que la rémunération du fournisseur.** Au plancher légal, cette rémunération vaut la moitié du prix avant taxe énergétique et TVA, soit bien moins de la moitié de ce que coûte un kWh au compteur. Une batterie ou un décalage de la consommation, par exemple un lave-linge lancé à midi, peut capter une partie de cet écart.',
          'L\'association de consommateurs Milieu Centraal part du principe qu\'environ 30 % de la production d\'une installation de toit typique est utilisée directement et environ 70 % injectée, et indique un rendement annuel sans compensation d\'environ 170 € pour six panneaux (valeurs indicatives). Les kits plug-in sont petits par rapport à la consommation de base permanente d\'un foyer ; ils injectent donc généralement une part plus faible, et pour beaucoup d\'entre eux, décaler la consommation est la première étape la moins chère, la batterie restant facultative. Le test de décision se trouve dans [Faut-il une batterie pour le solaire de balcon ?](/fr/balcony-solar/do-you-need-a-battery-balcony-solar), les règles et prix actuels dans [Les batteries pour le solaire de balcon en 2027](/fr/balcony-solar/balcony-solar-battery-storage-standard-2027).',
          '**Un nouveau point fiscal pour les propriétaires de batterie :** à partir du 1er janvier 2027, les fournisseurs peuvent éviter de faire payer deux fois la taxe énergétique sur l’électricité qu’une batterie domestique ne fait que stocker puis réinjecter, s’ils le démontrent avec les données du compteur intelligent et préviennent la fraude. Le gouvernement précise que la méthode peut aussi être introduite plus tard, demandez donc au vôtre. L’ACM met aussi en garde contre les vendeurs qui démarchent à domicile ou par téléphone et poussent à un achat rapide, et indique qu’il est faux que la fin de la compensation rende une batterie nécessaire.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        links: [
          {
            url: 'https://www.eerstekamer.nl/wetsvoorstel/36611_wet_beeindiging',
            title: 'Eerste Kamer – projet de loi 36611, Wet beëindiging salderingsregeling',
            description: 'Dates de vote (Tweede Kamer 14 novembre 2024 ; Eerste Kamer 17 décembre 2024), entrée en vigueur le 1er janvier 2027, disposition sur la « rémunération raisonnable »',
          },
          {
            url: 'https://consument.acm.nl/elektriciteit-en-gas/duurzame-energie/wat-is-salderen',
            title: 'ACM ConsuWijzer – Salderen en terugleveren',
            description: 'Information du régulateur pour les consommateurs : plancher de 50 % jusqu\'au 1er janvier 2030, frais d\'injection, contrats chevauchant la date de fin',
          },
          {
            url: 'https://www.acm.nl/nl/node/27579',
            title: 'ACM – actualité sur les frais d\'injection et la rémunération',
            description: 'Déclaration du régulateur : une rémunération nette négative n\'est pas interdite tant que les tarifs ne deviennent pas déraisonnables ; projets de contrôle',
          },
          {
            url: 'https://www.milieucentraal.nl/energie-besparen/zonnepanelen/salderingsregeling-voor-zonnepanelen/',
            title: 'Milieu Centraal – Salderingsregeling voor zonnepanelen',
            description: 'Information indépendante pour les consommateurs : fin de la compensation, part d\'usage direct',
          },
          {
            url: 'https://www.rijksoverheid.nl/onderwerpen/energie-thuis/salderingsregeling',
            title: 'Rijksoverheid — Salderingsregeling stopt in 2027',
            description: 'Page du gouvernement : fin de la compensation, plancher de 50 % jusqu’en 2030, compensation entre frais et rémunération, transparence des frais dès 2027',
          },
          {
            url: 'https://www.milieucentraal.nl/energie-besparen/zonnepanelen/zonnestroom-als-de-saldering-stopt-dit-moet-je-weten/',
            title: 'Milieu Centraal — Zonnestroom zonder saldering',
            description: 'Rémunération nette par kWh, part d’autoconsommation, rendement annuel sans compensation',
          },
          {
            url: 'https://www.acm.nl/nl/publicaties/energiemonitor-acm-einde-salderingsregeling-goed-moment-om-energiecontract-te-controleren',
            title: 'ACM — Energiemonitor, 12-11-2026',
            description: 'Actualité du régulateur du 12 novembre 2026 : écarts de frais, baisse attendue, mise en garde contre des vendeurs de batteries',
          },
          {
            url: 'https://consument.acm.nl/mooi-aanbod-om-energie-te-besparen-de-telefoon-aan-de-deur-stop-het-gesprek-start-je-eigen-check',
            title: 'ACM ConsuWijzer — Stop het gesprek. Start je eigen check',
            description: 'Mise en garde du régulateur, mise à jour le 5 novembre 2026 : démarchage par téléphone et à domicile ; la fin de la compensation ne rend pas une batterie domestique nécessaire',
          },
          {
            url: 'https://www.rijksoverheid.nl/actueel/nieuws/2026/12/07/dubbele-belasting-thuisbatterijen-te-voorkomen-vanaf-2027',
            title: 'Rijksoverheid — Dubbele belasting thuisbatterijen, 07-12-2026',
            description: 'Actualité du gouvernement du 7 décembre 2026 : éviter la double taxe énergétique sur les batteries domestiques dès 2027',
          },
          {
            url: 'https://www.acm.nl/en/node/28627',
            title: 'ACM — Feed-in costs for solar power',
            description: 'Étude du régulateur du 17 décembre 2025 : frais d’injection, contrats dynamiques',
          },
          {
            url: 'https://business.gov.nl/amendments/netting-scheme-solar-panels-ends/',
            title: 'Business.gov.nl — Netting scheme for solar panels ends',
            description: 'Résumé de l’agence néerlandaise pour les entreprises pour les petits consommateurs',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Quand le net metering prend-il fin aux Pays-Bas ?',
            a: 'Le 1er janvier 2027. La Wet beëindiging salderingsregeling a été adoptée par la Tweede Kamer le 14 novembre 2024 et par la Eerste Kamer le 17 décembre 2024. Jusqu\'à cette date, la compensation actuelle continue de s\'appliquer.',
          },
          {
            q: 'Comment fonctionne le dispositif néerlandais actuel ?',
            a: 'L\'électricité soutirée du réseau et celle qui y est injectée sont compensées 1:1 sur la période de facturation, taxe énergétique et TVA comprises. Jusqu\'au 1er janvier 2027, un ménage qui injecte 3 000 kWh et soutire 4 000 kWh ne paie que la différence de 1 000 kWh.',
          },
          {
            q: 'Qu\'est-ce qui remplace le net metering après le 1er janvier 2027 ?',
            a: 'Les fournisseurs doivent aux ménages une « rémunération raisonnable » pour l’électricité injectée. Selon l\'ACM, elle doit atteindre au moins 50 % du prix payé pour l\'électricité hors taxe énergétique et TVA jusqu\'au 1er janvier 2030. La loi ne fixe pas de prix, le tarif réel dépend donc de votre fournisseur.',
          },
          {
            q: 'Les fournisseurs peuvent-ils encore facturer des frais d\'injection ?',
            a: 'Oui. Selon l\'ACM, les frais d\'injection (terugleverkosten) restent possibles, sous forme de montant fixe ou par kWh injecté, et ils peuvent parfois dépasser la rémunération. Examinez les frais et la rémunération ensemble lorsque vous comparez les contrats.',
          },
          {
            q: 'Que devient un contrat qui dépasse le 1er janvier 2027 ?',
            a: 'Votre fournisseur ne peut pas reporter la date légale, mais les conditions de votre contrat peuvent encore vous ouvrir un droit à la compensation. Selon l\'ACM, le fournisseur doit répartir votre consommation et votre injection entre la période jusqu\'au 31 décembre 2026 et celle à partir du 1er janvier 2027.',
          },
          {
            q: 'Cette règle s\'applique-t-elle hors des Pays-Bas ?',
            a: 'Non. C\'est une loi néerlandaise. Les autres pays, dont l\'Allemagne, ont leurs propres règles d\'injection et de déclaration ; voir le [guide juridique pays par pays](/fr/balcony-solar/is-balcony-solar-legal-country-guide).',
          },
          {
            q: 'Dois-je acheter une batterie à cause de ce changement ?',
            a: 'Pas automatiquement. L\'écart entre le prix de détail et la rémunération d\'injection s\'élargit, ce qui favorise l\'autoconsommation, mais une batterie n\'est rentable que si l\'écart économisé dépasse son coût. Commencez par le test à un chiffre du guide de décision sur la batterie.',
          },
          {
            q: 'Comment l\'électricité injectée par un système solaire de balcon est-elle rémunérée aux Pays-Bas ?',
            a: 'Les sources de cette page (la loi, l\'ACM et Milieu Centraal) décrivent la rémunération de l\'électricité injectée en termes généraux et ne fixent pas de tarif distinct pour les systèmes prêts à brancher. Les règles générales font donc référence : jusqu\'au 1er janvier 2030, au moins 50 % du prix hors taxe énergétique et TVA par kWh, déduction faite d\'éventuels frais d\'injection. Demandez à votre fournisseur comment il traite votre raccordement. Les petits systèmes à brancher injectent généralement une part plus faible qu’une toiture, et l’électricité consommée directement n’est pas taxée.',
          },
          {
            q: 'Puis-je quitter mon fournisseur sans frais si mon contrat change à cause de la fin du saldering ?',
            a: 'Oui, dans le cas décrit par l\'ACM. Un fournisseur ne peut modifier un contrat qui se prolonge au-delà de 2027 que si les conditions actuelles en expliquent clairement la raison ; vous pouvez alors changer de fournisseur sans frais. Vérifiez la formulation de votre contrat et, en cas de doute, interrogez votre fournisseur ou l\'ACM.',
          },
          {
            q: 'Combien est payée l’électricité injectée aux Pays-Bas à partir de 2027 ?',
            a: 'Jusqu’au 1er janvier 2030, la rémunération doit représenter au moins 50 % du prix de fourniture hors taxe énergétique et TVA. Les frais d’injection en sont déduits. Milieu Centraal situe le résultat net à environ 1,25 centime par kWh avec un contrat fixe ou variable ; quelques fournisseurs facturent un montant négatif.',
          },
          {
            q: 'Les panneaux solaires, y compris à brancher, doivent-ils être enregistrés aux Pays-Bas ?',
            a: 'L’ACM indique que les panneaux solaires doivent être enregistrés sur Energieleveren.nl, ce qu’un installateur peut faire. Ses indications ne prévoient pas de règle distincte pour les systèmes à brancher ; en cas de doute, interrogez votre gestionnaire de réseau.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures connexes',
        items: [
          '[Les batteries pour le solaire de balcon en 2027 : un nouveau standard ?](/fr/balcony-solar/balcony-solar-battery-storage-standard-2027) — règles et prix actuels, et les preuves sur l\'arbitrage tarifaire derrière la question du stockage',
          '[Faut-il une batterie pour le solaire de balcon ?](/fr/balcony-solar/do-you-need-a-battery-balcony-solar) — le test de l\'écart de rémunération d\'injection, directement concerné par la fin du saldering',
          '[Le solaire de balcon est-il légal ? Guide pays par pays](/fr/balcony-solar/is-balcony-solar-legal-country-guide) — suivi juridique mondial',
        ],
      },
    },
  },
  ja: {
    theme: 'Balcony Solar Legislation',
    heroImage: '/images/net-metering-rollback-balcony-solar-2027-overview-hero-ja.webp',
    title: 'オランダのネットメータリングが2027年に終了：バルコニーソーラーへの影響',
    seoTitle: 'オランダのサルデリング2027年終了とバルコニーソーラー',
    intro: 'オランダは2027年1月1日に、系統への送電量と購入量を1対1で相殺する「サルデリング（saldering）」を終了します。法律は2024年末にオランダ議会で可決されました。以後、余剰電力を送電する世帯は、小売事業者から「合理的な対価」を受け取り、2030年までは法定の下限が適用されます。このページが扱うのはオランダの変更のみです。EU全体のネットメータリングの解説ではなく、法律・金融上の助言でもありません。',
    metaDescription: 'オランダのサルデリングは2027年1月1日に終了。2030年まで、売電の対価は税抜き電気料金の50％以上（手数料控除前）。バルコニーソーラーへの影響を解説します。',
    publishDate: '2026-07-18',
    dateModified: '2026-12-18',
    readTime: '約7分',
    educationalLevel: 'Beginner',
    audience: 'サルデリング終了の影響を受けるオランダのバルコニーソーラー所有者・購入者',
    primaryTerm: 'オランダ サルデリング終了 2027',
    targetKeywords: ['サルデリング 2027', 'オランダ ネットメータリング バルコニーソーラー', 'バルコニーソーラー オランダ 2027', 'terugleververgoeding 2027'],
    leadAnswerBlock: '**オランダは2027年1月1日に1対1の相殺（サルデリング）を終了します。以後の売電には「合理的な対価」が支払われ、2030年までは税抜き価格の50％以上です。送電手数料が差し引かれる場合があり、自家消費の価値が高まります。**',
    quickAnswerTop: {
      ja: {
        question: '2027年にバルコニーソーラーのネットメータリングは終了しますか？',
        answer: 'はい、ただしオランダに限ります。「Wet beëindiging salderingsregeling」は2027年1月1日に施行されます（下院Tweede Kamerは2024年11月14日、上院Eerste Kamerは2024年12月17日に採決）。その後、小売事業者は送電した電力に「合理的な対価」を支払い、2030年1月1日まではエネルギー税とVATを除く価格の50％以上でなければなりません。送電手数料を課すことも可能です。これはオランダの法律であり、他のEU諸国のルールは変わりません。',
        bullets: [
          'ネットメータリングは「Wet beëindiging salderingsregeling」（法案36611）により2027年1月1日に終了',
          '送電した電力には「合理的な対価」が支払われ、2030年1月1日まではエネルギー税とVAT抜きの価格の50％以上',
          '事業者は送電手数料（terugleverkosten）を引き続き課すことができ、規制当局ACMは対価を上回る場合もあるとしている',
          '事業者は期日を延期できず、購入量と送電量を2027年1月1日前と以降の期間に分ける必要がある',
          '自家消費の価値が高まる。蓄電池が元を取れるのは、購入価格と売電対価の差が十分に大きい場合だけ',
        ],
        updatedDate: '2026-12-18',
      },
    },
    toc: [
      { label: '要点まとめ', anchor: '#key-takeaways', },
      { label: '終了する制度と、その後に来るもの', anchor: '#current-scheme', },
      { label: '2027年以降、送電1kWhはいくらになるか', anchor: '#feed-in-payment', },
      { label: '2027年までに確認したい契約と手数料のポイント', anchor: '#contract-check', },
      { label: '自家消費と蓄電池の価値が高まる理由', anchor: '#battery-connection', },
      { label: '出典', anchor: '#sources', },
      { label: 'よくある質問', anchor: '#faq', },
      { label: '関連記事', anchor: '#related-reading', },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'オランダは2027年1月1日にサルデリング（1対1のネットメータリング）を終了します。法律は2024年11月14日に下院、2024年12月17日に上院で可決されました。',
          '2027年1月1日までは、送電量と購入量が相殺されます。3,000 kWhを送電し4,000 kWhを購入した場合、支払うのは1,000 kWh分です。',
          '2027年から、小売事業者は送電電力に「合理的な対価」を支払います。オランダの規制当局ACMによると、2030年1月1日まではエネルギー税とVATを除く価格の50％以上です。',
          '送電手数料は引き続き認められ、送電電力の対価を上回ることがあります。ACMは、正味でマイナスとなる対価も、料金が不合理にならない限りそれ自体は禁止されていないと述べています。',
          'これはオランダだけの変更です。ドイツなど他国のバルコニーソーラーのルールは変わりません。',
        ],
      },
      currentScheme: {
        id: 'current-scheme',
        title: '終了する制度と、その後に来るもの',
        content: [
          '**サルデリングでは、系統から購入した電力と系統へ送電した電力が、エネルギー税とVATを含めて1対1で相殺されます。** 2027年1月1日までは、3,000 kWhを送電し4,000 kWhを購入した世帯は、差の1,000 kWh分を支払います。この制度は法律により2027年1月1日に終了します。「Wet beëindiging salderingsregeling」（法案36611）は、2024年11月14日に下院、2024年12月17日に上院で可決されました。',
          '**2027年1月1日以降、世帯は、送電した電力について小売事業者から「合理的な対価」（redelijke vergoeding）を受け取る権利があります。** 法律は具体的な価格を定めていません。規制当局ACMの消費者向けサイトによると、2030年1月1日までは、エネルギー税とVATを除く電気料金の50％以上でなければなりません。ACMは対価が合理的かどうかを監督します。この下限は2030年までと定められているため、契約の締結・更新時には、その時点で有効なルールを確認してください。',
          '**2027年からは、系統から受け取る電気のすべてにエネルギー税とVATがかかり、自分の設備で発電して直接使った電気には課税されません。** saldering（相殺）ではエネルギー税とVATを含めて相殺していたため、課税されるのは差し引きの差分だけでした。ACMが消費者向けサイトで説明しています。',
          '対象は小口接続です。business.gov.nlはこれを最大3x80アンペアの接続と定義しており、規制当局ACMによると一般的な家庭はこれに当たります。',
        ],
      },
      feedInPayment: {
        id: 'feed-in-payment',
        title: '2027年以降、送電1kWhはいくらになるか',
        content: [
          '**送電手数料を差し引くと、送電した電力の収入は通常ごくわずかです。** 消費者向け情報機関Milieu Centraalは、固定または変動料金の契約で、正味で1kWhあたり約1.25セントとしています。オランダ政府は、対価と手数料は相殺されるため何も残らないことがあり、手数料が対価を上回る場合は送電すると費用がかかると説明しています。Milieu Centraalは、一部の小規模事業者は正味でマイナスの金額を請求しており、ACMによるとその場合は禁止されていないとしています（料金が不合理にならない限り）。',
          '**上の数値を使った試算（予測ではなく例示）：** 2026年末までは、3,000 kWhを送電し4,000 kWhを購入すると1,000 kWh分の支払いです（事業者がすでに送電手数料を課している場合はその分も加わります）。2027年からは4,000 kWhすべてにエネルギー税とVATを含む契約価格を支払い、3,000 kWh分の対価から送電手数料を差し引いた額を受け取ります。正味1kWhあたり1.25セントなら年間約37.50ユーロです。実際の金額は契約次第です。これは屋根設置規模の数値で、バルコニー用の送電量はこれよりずっと少なくなります。',
          '**対価が変わるかどうかは契約の種類で決まります。** ACMによると、固定料金契約では事業者は対価を変更できません。変動料金契約では、契約や約款に明確に定めがある場合に限り、少なくとも1か月前の通知をもって変更できます。ダイナミック料金契約では、その時点の電力価格に連動し、時間ごとに異なることがあります。ACMは、ダイナミック料金の事業者は送電手数料をほとんど、または全く請求しない一方、料金の大きな変動に耐えられる人にだけ向くと指摘しています。',
        ],
      },
      contractCheck: {
        id: 'contract-check',
        title: '2027年までに確認したい契約と手数料のポイント',
        content: [
          '**電力契約では、1 kWhあたりの売電対価、送電手数料（terugleverkosten）、2027年1月1日の切り替えの扱いという3点を確認してください。** ACMによると、送電手数料は定額の場合も送電量に応じた課金の場合もあり、送電電力の対価を上回ることがあります。',
          '**事業者は法定の終了日を延期できませんが、契約条件は引き続き重要な場合があります。** ACMは、契約自体の条件によって相殺の権利が残ることがあり、事業者は購入量と送電量を2026年12月31日までの期間と2027年1月1日以降の期間に分けなければならないと説明しています。ACMは、特に2027年をまたぐ契約について、オファーを慎重に比較するよう勧めています。オファーは頻繁に変わるため、このページでは事業者ごとの料金は挙げません。',
          '**2027年をまたぐ契約の条件を事業者が変更できるのは、現行の契約条件がその理由を明確に説明している場合に限られます。** その場合、ACMによると、費用なしで別の事業者に乗り換えられます。そのような変更通知を受け取ったら、承諾する前に、現在の契約の売電対価および送電手数料と比べてください。',
          '**2027年1月1日から、事業者は契約の提示時に送電手数料の計算方法を説明し、請求書には送電1kWhあたりの手数料を表示しなければなりません。** オランダ政府によると、手数料は事業者が実際に負担する費用のみを賄うことができます。ACMのエネルギーモニターでは事業者や契約ごとの差が大きく、ACMは2027年1月1日以降に送電手数料が下がると見込んでいます。',
          '**設備が登録されているか確認してください。** ACMによると、ソーラーパネルはEnergieleveren.nlで登録する必要があり、施工業者に代行してもらうこともできます。この案内にはプラグイン式システム向けの別ルールは示されていないため、不明な場合は送配電事業者に問い合わせてください。プラグイン式システムの電気的な制限や保険の条件は、電気工事の専門家と保険会社に別途確認してください。',
        ],
        callouts: [
          { type: 'info', text: 'このページは一般的な情報であり、法的助言や金融上の助言ではありません。決める前にご自身の契約内容を確認し、供給事業者または資格のある専門家に相談してください。' },
        ],
      },
      batteryConnection: {
        id: 'battery-connection',
        title: '自家消費と蓄電池の価値が高まる理由',
        content: [
          '**相殺がなくなると、自分で使った1 kWhは小売価格の全額分を節約できる一方、売った1 kWhは事業者の対価しか生みません。** 法定の下限では、その対価はエネルギー税とVAT抜きの価格の半分であり、メーターで払う1 kWhの価格の半分を大きく下回ります。蓄電池や、昼に洗濯機を回すといった消費のシフトで、この差の一部を取り込めます。',
          '消費者団体Milieu Centraalは、一般的な屋根設置システムでは発電量の約30％が直接使われ、約70％が送電されると想定し、相殺なしの年間収益は6枚のパネルで約170ユーロとしています（目安）。プラグイン式システムは世帯の常時の基礎負荷に比べて小さいため、通常は送電する割合が小さくなります。多くの場合、まず消費のシフトが安上がりな対策で、蓄電池は任意です。判断の基準は[バルコニーソーラーに蓄電池は必要？](/ja/balcony-solar/do-you-need-a-battery-balcony-solar)、最新のルールと価格は[2027年のバルコニーソーラー用蓄電池](/ja/balcony-solar/balcony-solar-battery-storage-standard-2027)をご覧ください。',
          '**蓄電池の所有者向けの税の新しいポイント：** 2027年1月1日から、家庭用蓄電池が蓄えて系統に戻すだけの電力については、スマートメーターのデータで証明し不正対策を講じれば、事業者はエネルギー税の二重課税を避けられます。政府によると後から導入することもできるため、ご利用の事業者に確認してください。ACMは、訪問や電話で急いで購入させようとする販売業者にも注意を呼びかけ、相殺の終了で蓄電池が必須になるというのは正しくないとしています。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        links: [
          {
            url: 'https://www.eerstekamer.nl/wetsvoorstel/36611_wet_beeindiging',
            title: 'Eerste Kamer — 法案36611「Wet beëindiging salderingsregeling」',
            description: '採決日（下院2024年11月14日、上院2024年12月17日）、2027年1月1日の施行、「合理的な対価」の規定',
          },
          {
            url: 'https://consument.acm.nl/elektriciteit-en-gas/duurzame-energie/wat-is-salderen',
            title: 'ACM ConsuWijzer — Salderen en terugleveren',
            description: '規制当局の消費者向け案内：2030年1月1日までの50％下限、送電手数料、終了日をまたぐ契約',
          },
          {
            url: 'https://www.acm.nl/nl/node/27579',
            title: 'ACM — 送電手数料と対価に関するニュース',
            description: '正味マイナスの対価は料金が不合理にならない限り禁止されないとする規制当局の見解、監督の計画',
          },
          {
            url: 'https://www.milieucentraal.nl/energie-besparen/zonnepanelen/salderingsregeling-voor-zonnepanelen/',
            title: 'Milieu Centraal — Salderingsregeling voor zonnepanelen',
            description: '独立した消費者向け情報：ネットメータリングの終了、直接利用の割合',
          },
          {
            url: 'https://www.rijksoverheid.nl/onderwerpen/energie-thuis/salderingsregeling',
            title: 'Rijksoverheid — Salderingsregeling stopt in 2027',
            description: '政府のページ：相殺の終了、2030年までの50％下限、手数料と対価の相殺、2027年からの手数料の透明化',
          },
          {
            url: 'https://www.milieucentraal.nl/energie-besparen/zonnepanelen/zonnestroom-als-de-saldering-stopt-dit-moet-je-weten/',
            title: 'Milieu Centraal — Zonnestroom zonder saldering',
            description: '1kWhあたりの正味の対価、自家消費の割合、相殺なしの年間収益',
          },
          {
            url: 'https://www.acm.nl/nl/publicaties/energiemonitor-acm-einde-salderingsregeling-goed-moment-om-energiecontract-te-controleren',
            title: 'ACM — Energiemonitor, 12-11-2026',
            description: '2026年11月12日の規制当局の発表：手数料の差、低下の見込み、蓄電池の販売業者への注意喚起',
          },
          {
            url: 'https://consument.acm.nl/mooi-aanbod-om-energie-te-besparen-de-telefoon-aan-de-deur-stop-het-gesprek-start-je-eigen-check',
            title: 'ACM ConsuWijzer — Stop het gesprek. Start je eigen check',
            description: '2026年11月5日更新の規制当局の注意喚起：電話や訪問での勧誘。相殺の終了で家庭用蓄電池が必須になるわけではありません',
          },
          {
            url: 'https://www.rijksoverheid.nl/actueel/nieuws/2026/12/07/dubbele-belasting-thuisbatterijen-te-voorkomen-vanaf-2027',
            title: 'Rijksoverheid — Dubbele belasting thuisbatterijen, 07-12-2026',
            description: '2026年12月7日の政府発表：2027年からの家庭用蓄電池のエネルギー税二重課税の回避',
          },
          {
            url: 'https://www.acm.nl/en/node/28627',
            title: 'ACM — Feed-in costs for solar power',
            description: '2025年12月17日の規制当局の調査：送電手数料、ダイナミック料金契約',
          },
          {
            url: 'https://business.gov.nl/amendments/netting-scheme-solar-panels-ends/',
            title: 'Business.gov.nl — Netting scheme for solar panels ends',
            description: '小口利用者向けのオランダ企業庁の概要',
          },
          {
            url: 'https://consument.acm.nl/elektriciteit-en-gas/duurzame-energie/teruglevering-van-elektriciteit',
            title: 'ACM ConsuWijzer — Energie opwekken en terugleveren',
            description: '送電の届け出とメーター要件に関する規制当局の消費者向け案内（2026年12月18日確認）',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'オランダのネットメータリングはいつ終了しますか？',
            a: '2027年1月1日です。「Wet beëindiging salderingsregeling」は2024年11月14日に下院、2024年12月17日に上院で可決されました。それまでは現行の相殺が続きます。',
          },
          {
            q: '現在のオランダの制度はどのような仕組みですか？',
            a: '系統から購入した電力と送電した電力が、エネルギー税とVATを含めて、請求期間にわたり1対1で相殺されます。2027年1月1日までは、3,000 kWhを送電し4,000 kWhを購入した世帯は、差の1,000 kWh分だけを支払います。',
          },
          {
            q: '2027年1月1日以降は何に置き換わりますか？',
            a: '小売事業者は、世帯が送電した電力に「合理的な対価」を支払う義務があります。ACMによると、2030年1月1日まではエネルギー税とVATを除く電気料金の50％以上です。法律は価格を定めていないため、実際の単価は事業者によって異なります。',
          },
          {
            q: '事業者は引き続き送電手数料を課せますか？',
            a: 'はい。ACMによると、送電手数料（terugleverkosten）は定額または送電量あたりの形で引き続き可能で、対価を上回ることもあります。契約を比較するときは、手数料と対価を合わせて確認してください。',
          },
          {
            q: '2027年1月1日をまたぐ契約はどうなりますか？',
            a: '事業者は法定の終了日を延期できませんが、契約条件によっては相殺の権利が残る場合があります。ACMによると、事業者は購入量と送電量を2026年12月31日までの期間と2027年1月1日以降の期間に分けなければなりません。',
          },
          {
            q: 'このルールはオランダ以外にも適用されますか？',
            a: 'いいえ。これはオランダの法律です。ドイツを含む他国には独自の送電・登録ルールがあります。[国別の法的状況ガイド](/ja/balcony-solar/is-balcony-solar-legal-country-guide)をご覧ください。',
          },
          {
            q: 'この変更を受けて蓄電池を買うべきですか？',
            a: '自動的にそうとは限りません。小売価格と売電対価の差が広がるため自家消費が有利になりますが、蓄電池は節約できる差が費用を上回る場合にのみ元が取れます。まず蓄電池の判断ガイドにある「1つの数字」のテストから始めてください。',
          },
          {
            q: 'オランダでは、バルコニーソーラーが送電した電気はどのように支払われますか？',
            a: 'このページの出典（法律、ACM、Milieu Centraal）は、送電した電気への対価を一般的に説明しており、プラグイン式システム向けの別料金は定めていません。そのため一般ルールが基準になります。2030年1月1日までは、1 kWhあたりエネルギー税とVATを除く価格の50％以上で、送電手数料があればそれが差し引かれます。ご自身の接続がどう扱われるかは事業者に確認してください。小型のプラグイン式は通常、屋根設置型より送電の割合が小さく、直接使った電気には課税されません。',
          },
          {
            q: 'saldering終了で契約が変更される場合、費用なしで事業者を変更できますか？',
            a: 'はい、ACMが説明している場合に限ります。2027年をまたぐ契約を事業者が変更できるのは、現行の条件がその理由を明確に説明しているときだけで、その場合は費用なしで別の事業者に乗り換えられます。契約書の文言を確認し、不明な点は事業者またはACMに問い合わせてください。',
          },
          {
            q: 'オランダで2027年以降、送電した電力はいくらで支払われますか？',
            a: '2030年1月1日までは、対価はエネルギー税とVAT抜きの供給価格の50％以上でなければなりません。送電手数料はそこから差し引かれます。Milieu Centraalは固定・変動料金契約の正味額を1kWhあたり約1.25セントとしており、マイナスの金額を請求する事業者も一部あります。',
          },
          {
            q: 'オランダではプラグイン式を含むソーラーパネルの登録が必要ですか？',
            a: 'ACMによると、ソーラーパネルはEnergieleveren.nlで登録する必要があり、施工業者が代行できます。プラグイン式向けの別ルールは示されていないため、不明な場合は送配電事業者に確認してください。',
          },
          {
            q: '送電を始める前に、どこへ連絡し、どのメーターが必要ですか？',
            a: 'ACMの消費者向け案内では、まず小売事業者に連絡するよう勧めています。別の契約になる可能性があり、毎月の前払い額の見直しも依頼できます。次にEnergieleveren.nlで送配電事業者に登録します。施工業者による代行も可能です。2026年からは、送電するにはスマートメーターまたはデジタルメーターが必要で、デジタルメーターの場合は検針値を自分で連絡します（2026年12月18日確認）。この案内は発電設備全般を対象としており、プラグイン式システムを区別していません。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[2027年のバルコニーソーラー用蓄電池：標準になるのか](/ja/balcony-solar/balcony-solar-battery-storage-standard-2027) — 最新のルールと価格、蓄電をめぐる料金裁定の根拠',
          '[バルコニーソーラーに蓄電池は必要？](/ja/balcony-solar/do-you-need-a-battery-balcony-solar) — サルデリング終了の影響を直接受ける、売電対価の差の判断テスト',
          '[バルコニーソーラーは合法？ 国別ガイド](/ja/balcony-solar/is-balcony-solar-legal-country-guide) — 世界の法規制トラッカー',
        ],
      },
    },
  },
  ko: {
    theme: 'Balcony Solar Legislation',
    heroImage: '/images/net-metering-rollback-balcony-solar-2027-overview-hero-ko.webp',
    title: '네덜란드 넷미터링 2027년 종료: 발코니 태양광에 미치는 영향',
    seoTitle: '네덜란드 살더링 2027년 종료가 발코니 태양광에 미치는 영향',
    intro: '네덜란드는 2027년 1월 1일에 계통에 보낸 전력과 사용한 전력을 1대1로 상계하는 살더링(saldering) 제도를 종료합니다. 이 법은 2024년 말 네덜란드 의회를 통과했습니다. 이후 전력을 역송하는 가구는 전력 공급사로부터 "합리적인 보상"을 받으며, 2030년까지 법정 하한이 적용됩니다. 이 글은 네덜란드의 변경만 다룹니다. EU 전체의 넷미터링 가이드가 아니며 법률·재무 자문도 아닙니다.',
    metaDescription: '네덜란드 살더링이 2027년 1월 1일 종료됩니다. 2030년까지 역송 보상은 세전 전기요금의 50% 이상(수수료 차감 전)이어야 합니다. 발코니 태양광에 미치는 영향.',
    publishDate: '2026-07-18',
    dateModified: '2026-12-18',
    readTime: '7분 읽기',
    educationalLevel: 'Beginner',
    audience: '살더링 종료의 영향을 받는 네덜란드 발코니 태양광 소유자 및 구매자',
    primaryTerm: '네덜란드 넷미터링 종료 2027',
    targetKeywords: ['살더링 2027', '네덜란드 넷미터링 발코니 태양광', '발코니 태양광 네덜란드 2027', 'terugleververgoeding 2027'],
    leadAnswerBlock: '**네덜란드는 2027년 1월 1일에 1대1 상계(살더링)를 종료합니다. 이후 역송 전력은 "합리적인 보상"을 받으며 2030년까지 세전 가격의 50% 이상입니다. 역송 수수료가 차감될 수 있어 자가소비의 가치가 커집니다.**',
    quickAnswerTop: {
      ko: {
        question: '2027년에 발코니 태양광의 넷미터링이 종료됩니까?',
        answer: '네덜란드에 한해 그렇습니다. 「Wet beëindiging salderingsregeling」은 2027년 1월 1일에 시행됩니다(하원 Tweede Kamer 2024년 11월 14일, 상원 Eerste Kamer 2024년 12월 17일 표결). 이후 공급사는 역송 전력에 "합리적인 보상"을 지급하며, 2030년 1월 1일까지는 에너지세와 부가세를 제외한 가격의 50% 이상이어야 합니다. 역송 수수료도 부과할 수 있습니다. 이는 네덜란드 법률이며 다른 EU 국가의 규정은 바뀌지 않습니다.',
        bullets: [
          '넷미터링은 「Wet beëindiging salderingsregeling」(법안 36611)에 따라 2027년 1월 1일에 종료됩니다',
          '역송 전력은 "합리적인 보상"을 받으며, 2030년 1월 1일까지는 에너지세와 부가세를 제외한 가격의 50% 이상입니다',
          '공급사는 역송 수수료(terugleverkosten)를 계속 부과할 수 있으며, 규제 기관 ACM은 이것이 역송 전력의 보상보다 클 수 있다고 밝혔습니다',
          '공급사는 날짜를 연기할 수 없으며, 사용량과 역송량을 2027년 1월 1일 이전과 이후 기간으로 나누어야 합니다',
          '자가소비의 가치가 높아집니다. 배터리는 구매 가격과 역송 보상의 차이가 충분히 클 때만 이익이 됩니다',
        ],
        updatedDate: '2026-12-18',
      },
    },
    toc: [
      { label: '핵심 내용', anchor: '#key-takeaways', },
      { label: '종료되는 제도와 그 이후의 방식', anchor: '#current-scheme', },
      { label: '2027년 이후 역송 1kWh의 가치', anchor: '#feed-in-payment', },
      { label: '2027년 전에 확인할 계약 및 수수료 항목', anchor: '#contract-check', },
      { label: '자가소비와 배터리의 가치가 높아지는 이유', anchor: '#battery-connection', },
      { label: '출처', anchor: '#sources', },
      { label: '자주 묻는 질문', anchor: '#faq', },
      { label: '관련 자료', anchor: '#related-reading', },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '네덜란드는 2027년 1월 1일에 살더링(1대1 넷미터링)을 종료합니다. 이 법은 2024년 11월 14일 하원, 2024년 12월 17일 상원을 통과했습니다.',
          '2027년 1월 1일까지는 역송량과 사용량이 상계됩니다. 3,000 kWh를 역송하고 4,000 kWh를 사용하면 1,000 kWh만큼 요금을 냅니다.',
          '2027년부터 공급사는 역송 전력에 "합리적인 보상"을 지급해야 합니다. 네덜란드 규제 기관 ACM에 따르면 2030년 1월 1일까지는 에너지세와 부가세를 제외한 가격의 50% 이상이어야 합니다.',
          '역송 수수료는 계속 허용되며 역송 전력의 보상보다 클 수 있습니다. ACM은 순액이 마이너스인 보상도 요금이 불합리해지지 않는 한 그 자체로는 금지되지 않는다고 밝혔습니다.',
          '이는 네덜란드만의 변경입니다. 독일 등 다른 나라의 발코니 태양광 규정은 바뀌지 않습니다.',
        ],
      },
      currentScheme: {
        id: 'current-scheme',
        title: '종료되는 제도와 그 이후의 방식',
        content: [
          '**살더링에서는 계통에서 가져온 전력과 계통으로 보낸 전력이 에너지세와 부가세를 포함해 1대1로 상계됩니다.** 2027년 1월 1일까지는 3,000 kWh를 역송하고 4,000 kWh를 사용한 가구는 차이인 1,000 kWh만큼 요금을 냅니다. 이 제도는 법에 따라 2027년 1월 1일에 종료됩니다. 「Wet beëindiging salderingsregeling」(법안 36611)은 2024년 11월 14일 하원, 2024년 12월 17일 상원을 통과했습니다.',
          '**2027년 1월 1일부터 가구는 역송한 전력에 대해 공급사로부터 "합리적인 보상"(redelijke vergoeding)을 받을 권리가 있습니다.** 법은 고정 가격을 정하지 않습니다. 규제 기관 ACM의 소비자 사이트에 따르면 2030년 1월 1일까지는 에너지세와 부가세를 제외한 전기 가격의 50% 이상이어야 합니다. ACM은 보상이 합리적인지 감독합니다. 이 하한은 2030년까지만 규정되어 있으므로, 계약을 체결하거나 갱신할 때 그 시점에 유효한 규정을 확인하십시오.',
          '**2027년부터는 전력망에서 받는 모든 전기에 에너지세와 부가세를 내며, 자신의 설비에서 발전해 직접 쓴 전기에는 세금이 붙지 않습니다.** saldering(상계) 아래에서는 상계에 에너지세와 부가세가 포함되었으므로 순차액에만 세금이 부과되었습니다. ACM이 소비자용 사이트에서 이렇게 밝히고 있습니다.',
          '이 변화는 소용량 접속에 적용됩니다. business.gov.nl은 이를 최대 3x80암페어 접속으로 정의하며, 규제 기관 ACM에 따르면 일반 가정이 여기에 해당합니다.',
        ],
      },
      feedInPayment: {
        id: 'feed-in-payment',
        title: '2027년 이후 역송 1kWh의 가치',
        content: [
          '**역송 수수료를 빼고 나면 역송 전력의 수익은 보통 매우 적습니다.** 소비자 정보 기관 Milieu Centraal은 고정 또는 변동 요금 계약에서 순액을 kWh당 약 1.25센트로 봅니다. 네덜란드 정부는 보상과 수수료가 서로 상계되므로 남는 것이 없을 수 있고, 수수료가 보상보다 크면 역송에 돈이 든다고 설명합니다. Milieu Centraal은 일부 소규모 공급사가 순액 마이너스를 청구하며, ACM에 따르면 이 경우 금지되지 않는다고 덧붙입니다(요금이 불합리하지 않은 경우).',
          '**위 수치를 이용한 예시(예측이 아닌 설명용):** 2026년 말까지는 3,000 kWh를 역송하고 4,000 kWh를 사용하면 1,000 kWh만 요금을 냅니다(공급사가 이미 역송 수수료를 부과한다면 그 금액이 더해집니다). 2027년부터는 4,000 kWh 전부에 에너지세와 부가세를 포함한 계약 가격을 내고, 3,000 kWh의 보상에서 역송 수수료를 뺀 금액을 받습니다. 순액 kWh당 1.25센트라면 연간 약 37.50유로입니다. 실제 금액은 계약에 따라 다릅니다. 이는 지붕형 규모의 수치이며 발코니 시스템의 역송량은 훨씬 적습니다.',
          '**보상이 바뀔 수 있는지는 계약 유형에 달려 있습니다.** ACM에 따르면 고정 요금 계약에서는 공급사가 보상을 변경할 수 없습니다. 변동 요금 계약에서는 계약이나 약관에 명확히 정해진 경우에만 최소 한 달 전에 알리고 변경할 수 있습니다. 동적 요금 계약에서는 현재 전력 가격을 따르며 시간마다 다를 수 있습니다. ACM은 동적 요금 공급사가 역송 비용을 거의 또는 전혀 부과하지 않지만, 요금의 큰 변동을 감당할 수 있는 사람에게만 적합하다고 지적했습니다.',
        ],
      },
      contractCheck: {
        id: 'contract-check',
        title: '2027년 전에 확인할 계약 및 수수료 항목',
        content: [
          '**에너지 계약에서 세 가지를 확인하십시오. kWh당 역송 보상, 역송 수수료(terugleverkosten), 그리고 2027년 1월 1일 전환을 계약이 어떻게 다루는지입니다.** ACM은 역송 수수료가 정액일 수도 있고 역송 kWh당 요금일 수도 있으며, 때로는 역송 전력의 보상보다 클 수 있다고 설명합니다.',
          '**공급사는 법정 종료일을 연기할 수 없지만, 계약 조건은 여전히 중요할 수 있습니다.** ACM은 계약 자체의 조건에 따라 상계 권리가 남을 수 있으며, 공급사는 사용량과 역송량을 2026년 12월 31일까지의 기간과 2027년 1월 1일 이후의 기간으로 나누어야 한다고 밝혔습니다. ACM은 특히 2027년을 넘기는 계약의 제안을 신중히 비교하라고 권고합니다. 제안은 자주 바뀌므로 이 글에서는 공급사별 요금을 인용하지 않습니다.',
          '**공급사는 2027년을 넘기는 계약의 조건을 현행 계약 조건이 그 이유를 명확히 설명하는 경우에만 변경할 수 있습니다.** 이 경우 ACM에 따르면 비용 없이 다른 공급사로 옮길 수 있습니다. 이런 변경 통지를 받으면 수락하기 전에 현재 계약의 역송 보상 및 역송 수수료와 비교하십시오.',
          '**2027년 1월 1일부터 공급사는 계약 제안에서 역송 수수료 산정 방식을 설명해야 하고, 청구서에는 역송 kWh당 수수료를 표시해야 합니다.** 네덜란드 정부에 따르면 수수료는 공급사가 실제로 부담하는 비용만 충당할 수 있습니다. ACM의 에너지 모니터는 공급사와 계약 간 차이가 크다는 점을 보여 주며, ACM은 2027년 1월 1일 이후 수수료가 낮아질 것으로 예상합니다.',
          '**설비가 등록되었는지 확인하십시오.** ACM에 따르면 태양광 패널은 Energieleveren.nl에 등록해야 하며 설치업체가 대신할 수 있습니다. 이 안내에는 플러그인 시스템에 대한 별도 규정이 없으므로, 불확실하면 전력망 운영사에 문의하십시오. 플러그인 시스템의 전기적 제한과 보험 조건은 전기 기사와 보험사에 따로 확인하십시오.',
        ],
        callouts: [
          { type: 'info', text: '이 페이지는 일반 정보이며 법률 또는 재정 자문이 아닙니다. 결정하기 전에 본인의 계약서를 확인하고 공급사 또는 자격을 갖춘 전문가에게 문의하십시오.' },
        ],
      },
      batteryConnection: {
        id: 'battery-connection',
        title: '자가소비와 배터리의 가치가 높아지는 이유',
        content: [
          '**상계가 없어지면 직접 사용한 1 kWh는 소매 가격 전체만큼 절약되지만, 판매한 1 kWh는 공급사의 보상만 가져옵니다.** 법정 하한에서 그 보상은 에너지세와 부가세 이전 가격의 절반이며, 계량기에서 1 kWh에 지불하는 가격의 절반을 크게 밑돕니다. 배터리나 소비 이동(예: 낮에 세탁기 돌리기)으로 이 차이의 일부를 가져올 수 있습니다.',
          '소비자 단체 Milieu Centraal은 일반적인 지붕형 시스템에서 발전량의 약 30%를 직접 사용하고 약 70%를 역송한다고 가정하며, 상계 없이 패널 6장으로 연간 약 170유로의 수익을 제시합니다(참고 수치). 플러그인 시스템은 가구의 상시 기초 부하에 비해 작아서 보통 역송 비율이 더 낮습니다. 많은 경우 소비 이동이 더 저렴한 첫 단계이며 배터리는 선택 사항입니다. 판단 기준은 [발코니 태양광에 배터리가 필요할까요?](/ko/balcony-solar/do-you-need-a-battery-balcony-solar), 현재의 규정과 가격은 [2027년 발코니 태양광 배터리](/ko/balcony-solar/balcony-solar-battery-storage-standard-2027)를 참고하십시오.',
          '**배터리 소유자를 위한 새로운 세금 사항:** 2027년 1월 1일부터 가정용 배터리가 저장했다가 다시 전력망으로 보내기만 한 전력에 대해, 공급사가 스마트미터 데이터로 입증하고 부정 방지 조치를 하면 에너지세 이중 부과를 피할 수 있습니다. 정부는 나중에 도입할 수도 있다고 밝혔으므로 공급사에 확인하십시오. ACM은 방문이나 전화로 빠른 구매를 압박하는 판매자에 대해서도 경고하며, 상계가 끝난다고 배터리가 꼭 필요한 것은 아니라고 밝힙니다.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        links: [
          {
            url: 'https://www.eerstekamer.nl/wetsvoorstel/36611_wet_beeindiging',
            title: 'Eerste Kamer — 법안 36611 「Wet beëindiging salderingsregeling」',
            description: '표결 날짜(하원 2024년 11월 14일, 상원 2024년 12월 17일), 2027년 1월 1일 시행, "합리적인 보상" 조항',
          },
          {
            url: 'https://consument.acm.nl/elektriciteit-en-gas/duurzame-energie/wat-is-salderen',
            title: 'ACM ConsuWijzer — Salderen en terugleveren',
            description: '규제 기관의 소비자 안내: 2030년 1월 1일까지의 50% 하한, 역송 수수료, 종료일에 걸친 계약',
          },
          {
            url: 'https://www.acm.nl/nl/node/27579',
            title: 'ACM — 역송 수수료와 보상에 관한 소식',
            description: '순액 마이너스 보상은 요금이 불합리해지지 않는 한 금지되지 않는다는 규제 기관의 입장, 감독 계획',
          },
          {
            url: 'https://www.milieucentraal.nl/energie-besparen/zonnepanelen/salderingsregeling-voor-zonnepanelen/',
            title: 'Milieu Centraal — Salderingsregeling voor zonnepanelen',
            description: '독립 소비자 정보: 넷미터링 종료, 직접 사용 비율',
          },
          {
            url: 'https://www.rijksoverheid.nl/onderwerpen/energie-thuis/salderingsregeling',
            title: 'Rijksoverheid — Salderingsregeling stopt in 2027',
            description: '정부 페이지: 상계 종료, 2030년까지 50% 하한, 수수료와 보상의 상계, 2027년부터 수수료 공개',
          },
          {
            url: 'https://www.milieucentraal.nl/energie-besparen/zonnepanelen/zonnestroom-als-de-saldering-stopt-dit-moet-je-weten/',
            title: 'Milieu Centraal — Zonnestroom zonder saldering',
            description: 'kWh당 순보상, 자가소비 비율, 상계 없는 연간 수익',
          },
          {
            url: 'https://www.acm.nl/nl/publicaties/energiemonitor-acm-einde-salderingsregeling-goed-moment-om-energiecontract-te-controleren',
            title: 'ACM — Energiemonitor, 12-11-2026',
            description: '2026년 11월 12일 규제 기관 소식: 수수료 차이, 인하 전망, 배터리 판매자 경고',
          },
          {
            url: 'https://consument.acm.nl/mooi-aanbod-om-energie-te-besparen-de-telefoon-aan-de-deur-stop-het-gesprek-start-je-eigen-check',
            title: 'ACM ConsuWijzer — Stop het gesprek. Start je eigen check',
            description: '2026년 11월 5일 갱신된 규제 기관 경고: 전화·방문 판매 제안. 상계 종료로 가정용 배터리가 꼭 필요해지는 것은 아닙니다',
          },
          {
            url: 'https://www.rijksoverheid.nl/actueel/nieuws/2026/12/07/dubbele-belasting-thuisbatterijen-te-voorkomen-vanaf-2027',
            title: 'Rijksoverheid — Dubbele belasting thuisbatterijen, 07-12-2026',
            description: '2026년 12월 7일 정부 소식: 2027년부터 가정용 배터리의 에너지세 이중 부과 방지',
          },
          {
            url: 'https://www.acm.nl/en/node/28627',
            title: 'ACM — Feed-in costs for solar power',
            description: '2025년 12월 17일 규제 기관 조사: 역송 비용, 동적 요금 계약',
          },
          {
            url: 'https://business.gov.nl/amendments/netting-scheme-solar-panels-ends/',
            title: 'Business.gov.nl — Netting scheme for solar panels ends',
            description: '소용량 이용자를 위한 네덜란드 기업청 요약',
          },
          {
            url: 'https://consument.acm.nl/elektriciteit-en-gas/duurzame-energie/teruglevering-van-elektriciteit',
            title: 'ACM ConsuWijzer — Energie opwekken en terugleveren',
            description: '역송 신고 절차와 계량기 요건에 관한 규제 기관의 소비자 안내(2026년 12월 18일 확인)',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '네덜란드의 넷미터링은 언제 종료됩니까?',
            a: '2027년 1월 1일입니다. 「Wet beëindiging salderingsregeling」은 2024년 11월 14일 하원, 2024년 12월 17일 상원을 통과했습니다. 그 전까지는 현행 상계가 계속됩니다.',
          },
          {
            q: '현재 네덜란드의 제도는 어떻게 작동합니까?',
            a: '계통에서 가져온 전력과 계통으로 보낸 전력이 에너지세와 부가세를 포함해 청구 기간 동안 1대1로 상계됩니다. 2027년 1월 1일까지는 3,000 kWh를 역송하고 4,000 kWh를 사용한 가구는 차이인 1,000 kWh만큼만 요금을 냅니다.',
          },
          {
            q: '2027년 1월 1일 이후에는 무엇이 대체합니까?',
            a: '공급사는 가구가 역송한 전력에 대해 "합리적인 보상"을 지급해야 합니다. ACM에 따르면 2030년 1월 1일까지는 에너지세와 부가세를 제외한 전기 가격의 50% 이상이어야 합니다. 법은 고정 가격을 정하지 않으므로 실제 단가는 공급사에 따라 다릅니다.',
          },
          {
            q: '공급사는 여전히 역송 수수료를 부과할 수 있습니까?',
            a: '네. ACM에 따르면 역송 수수료(terugleverkosten)는 정액 또는 역송 kWh당 방식으로 계속 가능하며, 때로는 보상보다 클 수 있습니다. 계약을 비교할 때는 수수료와 보상을 함께 보십시오.',
          },
          {
            q: '2027년 1월 1일을 넘기는 계약은 어떻게 됩니까?',
            a: '공급사는 법정 종료일을 연기할 수 없지만, 계약 조건에 따라 상계 권리가 남을 수 있습니다. ACM에 따르면 공급사는 사용량과 역송량을 2026년 12월 31일까지의 기간과 2027년 1월 1일 이후의 기간으로 나누어야 합니다.',
          },
          {
            q: '이 규정은 네덜란드 밖에도 적용됩니까?',
            a: '아니요. 네덜란드 법률입니다. 독일을 포함한 다른 나라는 자체 역송·등록 규정이 있습니다. [국가별 법적 현황 가이드](/ko/balcony-solar/is-balcony-solar-legal-country-guide)를 참고하십시오.',
          },
          {
            q: '이 변경 때문에 배터리를 사야 합니까?',
            a: '자동으로 그렇지는 않습니다. 소매 가격과 역송 보상의 차이가 커져 자가소비에 유리해지지만, 배터리는 절약되는 차이가 비용을 넘을 때만 이익이 됩니다. 배터리 결정 가이드의 "숫자 하나" 테스트부터 시작하십시오.',
          },
          {
            q: '네덜란드에서 발코니 태양광이 역송한 전기는 어떻게 보상받습니까?',
            a: '이 글의 출처(법률, ACM, Milieu Centraal)는 역송 전기에 대한 보상을 일반적으로 설명할 뿐, 플러그인 시스템에 대한 별도 요율은 정하지 않습니다. 따라서 일반 규칙이 기준이 됩니다. 2030년 1월 1일까지는 kWh당 에너지세와 부가세를 제외한 가격의 50% 이상이며, 역송 수수료가 있으면 그만큼 차감됩니다. 본인의 접속을 어떻게 처리하는지 공급사에 문의하십시오. 소형 플러그인 시스템은 보통 지붕형보다 역송 비율이 낮으며, 직접 사용한 전기에는 세금이 붙지 않습니다.',
          },
          {
            q: 'saldering 종료로 계약이 바뀌면 비용 없이 공급사를 바꿀 수 있습니까?',
            a: '네, ACM이 설명하는 경우에 한합니다. 공급사는 2027년을 넘기는 계약을 현행 조건이 그 이유를 명확히 설명할 때만 변경할 수 있으며, 그 경우 비용 없이 다른 공급사로 옮길 수 있습니다. 계약서 문구를 확인하고, 불확실하면 공급사나 ACM에 문의하십시오.',
          },
          {
            q: '2027년부터 네덜란드의 역송 전력은 얼마를 받습니까?',
            a: '2030년 1월 1일까지 보상은 에너지세와 부가세를 제외한 공급 가격의 50% 이상이어야 합니다. 역송 수수료는 여기에서 차감됩니다. Milieu Centraal은 고정·변동 요금 계약의 순액을 kWh당 약 1.25센트로 보며, 일부 공급사는 마이너스 금액을 청구합니다.',
          },
          {
            q: '네덜란드에서는 플러그인 패널을 포함한 태양광 패널을 등록해야 합니까?',
            a: 'ACM에 따르면 태양광 패널은 Energieleveren.nl에 등록해야 하며 설치업체가 대신할 수 있습니다. 플러그인 시스템에 대한 별도 규정은 안내되어 있지 않으므로 불확실하면 전력망 운영사에 문의하십시오.',
          },
          {
            q: '역송을 시작하기 전에 누구에게 알려야 하며 어떤 계량기가 필요합니까?',
            a: 'ACM의 소비자 안내에 따르면 먼저 전력 공급사에 알리십시오. 다른 계약이 적용될 수 있고, 월 분할 납부액 조정도 요청할 수 있습니다. 그다음 Energieleveren.nl을 통해 전력망 운영사에 등록하며, 설치업체가 대신할 수 있습니다. 2026년부터는 역송하려면 스마트 계량기나 디지털 계량기가 있어야 하며, 디지털 계량기는 검침값을 직접 알려야 합니다(2026년 12월 18일 확인). 이 안내는 일반적인 태양광 발전에 관한 것이며 플러그인 시스템을 따로 구분하지 않습니다.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[2027년 발코니 태양광 배터리: 표준이 되고 있습니까?](/ko/balcony-solar/balcony-solar-battery-storage-standard-2027) — 현재 규정과 가격, 저장 장치 질문의 배경이 되는 요금 차익 근거',
          '[발코니 태양광에 배터리가 필요할까요?](/ko/balcony-solar/do-you-need-a-battery-balcony-solar) — 살더링 종료의 직접적 영향을 받는 역송 보상 차이 판단 테스트',
          '[발코니 태양광은 합법입니까? 국가별 가이드](/ko/balcony-solar/is-balcony-solar-legal-country-guide) — 글로벌 법규 트래커',
        ],
      },
    },
  },
  pt: {
    theme: 'Balcony Solar Legislation',
    heroImage: '/images/net-metering-rollback-balcony-solar-2027-overview-hero-pt.webp',
    title: 'Países Baixos: o fim do net metering em 2027 e a energia solar de varanda',
    seoTitle: 'Países Baixos: fim do saldering em 2027 e solar de varanda',
    intro: 'Os Países Baixos encerram em 1º de janeiro de 2027 o saldering, a compensação 1:1 entre a eletricidade injetada e a consumida. A lei foi aprovada pelo Parlamento holandês no fim de 2024. Depois disso, as famílias que injetam energia recebem de seu fornecedor uma "remuneração razoável", com um piso legal até 2030. Esta página trata apenas da mudança holandesa; não é um guia geral de net metering na UE nem aconselhamento jurídico ou financeiro.',
    metaDescription: 'Fim do saldering holandês em 1º de janeiro de 2027. Até 2030, mínimo de 50% do preço sem impostos, antes de possíveis taxas. Solar de varanda.',
    publishDate: '2026-07-18',
    dateModified: '2026-12-18',
    readTime: '7 min de leitura',
    educationalLevel: 'Beginner',
    audience: 'Proprietários e compradores holandeses de energia solar de varanda afetados pelo fim do saldering',
    primaryTerm: 'fim do saldering países baixos 2027',
    targetKeywords: [
      'saldering 2027 países baixos',
      'net metering energia solar de varanda países baixos',
      'energia solar de varanda países baixos 2027',
      'terugleververgoeding 2027',
    ],
    leadAnswerBlock: '**Os Países Baixos encerram a compensação 1:1 (saldering) em 1º de janeiro de 2027. A energia injetada passa a receber uma "remuneração razoável", de pelo menos 50% do preço sem impostos até 2030; com possíveis taxas de injeção, o autoconsumo ganha valor.**',
    quickAnswerTop: {
      pt: {
        question: 'O net metering termina para a energia solar de varanda em 2027?',
        answer: 'Sim, apenas nos Países Baixos. A Wet beëindiging salderingsregeling entra em vigor em 1º de janeiro de 2027 (votação na Tweede Kamer em 14 de novembro de 2024 e na Eerste Kamer em 17 de dezembro de 2024). Depois dessa data, os fornecedores pagam uma "remuneração razoável" pela energia injetada, que até 1º de janeiro de 2030 deve ser de pelo menos 50% do preço sem imposto de energia e IVA, e podem cobrar taxas de injeção. É uma lei holandesa; ela não altera as regras de outros países da UE.',
        bullets: [
          'A compensação termina em 1º de janeiro de 2027 pela Wet beëindiging salderingsregeling (projeto de lei 36611)',
          'A energia injetada passa a receber uma "remuneração razoável": pelo menos 50% do preço sem imposto de energia e IVA até 1º de janeiro de 2030',
          'Os fornecedores ainda podem cobrar taxas de injeção (terugleverkosten), que, segundo o regulador ACM, às vezes superam o pagamento pela energia injetada',
          'Os fornecedores não podem adiar a data; devem dividir consumo e injeção nos períodos anterior e posterior a 1º de janeiro de 2027',
          'O autoconsumo ganha valor; uma bateria só compensa se a diferença entre o seu preço de compra e o pagamento pela injeção for grande o bastante',
        ],
        updatedDate: '2026-12-18',
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: '#key-takeaways', },
      { label: 'O esquema que termina e o que o substitui', anchor: '#current-scheme', },
      { label: 'Quanto rende um quilowatt-hora injetado depois de 2027', anchor: '#feed-in-payment', },
      { label: 'Detalhes de contrato e taxas para conferir antes de 2027', anchor: '#contract-check', },
      { label: 'Por que o autoconsumo e as baterias ganham valor', anchor: '#battery-connection', },
      { label: 'Fontes', anchor: '#sources', },
      { label: 'Perguntas frequentes', anchor: '#faq', },
      { label: 'Leituras relacionadas', anchor: '#related-reading', },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Os Países Baixos encerram o saldering (compensação 1:1) em 1º de janeiro de 2027; a lei foi aprovada pela Tweede Kamer em 14 de novembro de 2024 e pela Eerste Kamer em 17 de dezembro de 2024.',
          'Até 1º de janeiro de 2027, a eletricidade injetada e a consumida são compensadas: injetar 3.000 kWh e consumir 4.000 kWh significa pagar 1.000 kWh.',
          'A partir de 2027, os fornecedores devem uma "remuneração razoável" pela energia injetada. Até 1º de janeiro de 2030, ela deve ser de pelo menos 50% do preço sem imposto de energia e IVA, segundo o regulador holandês ACM.',
          'As taxas de injeção continuam permitidas e podem superar o pagamento pela energia injetada. A ACM afirmou que uma remuneração líquida negativa não é proibida em si, a menos que leve a tarifas irrazoáveis.',
          'Esta é uma mudança exclusivamente holandesa. Ela não altera as regras do solar de varanda na Alemanha nem em outros países.',
        ],
      },
      currentScheme: {
        id: 'current-scheme',
        title: 'O esquema que termina e o que o substitui',
        content: [
          '**No saldering, a eletricidade retirada da rede e a injetada nela são compensadas 1:1, incluindo imposto de energia e IVA.** Até 1º de janeiro de 2027, uma casa que injeta 3.000 kWh e consome 4.000 kWh paga a diferença de 1.000 kWh. O esquema termina por lei em 1º de janeiro de 2027. A Wet beëindiging salderingsregeling (projeto de lei 36611) foi aprovada pela Tweede Kamer em 14 de novembro de 2024 e pela Eerste Kamer em 17 de dezembro de 2024.',
          '**A partir de 1º de janeiro de 2027, as famílias têm direito a uma "remuneração razoável" (redelijke vergoeding) de seu fornecedor pela energia que injetam.** A lei não fixa um preço. Segundo o site para consumidores do regulador ACM, a remuneração deve ser de pelo menos 50% do preço pago pela eletricidade sem imposto de energia e IVA até 1º de janeiro de 2030. A ACM fiscaliza se a remuneração é razoável. Como o piso está previsto só até 2030, confira as regras em vigor quando assinar ou renovar um contrato.',
          '**A partir de 2027, você paga imposto de energia e IVA sobre toda a eletricidade que retira da rede; a eletricidade gerada pelo seu próprio sistema e consumida diretamente não é tributada.** Com o saldering, a compensação incluía imposto de energia e IVA, então só a diferença líquida era tributada. É o que a ACM informa no site para consumidores.',
          'A mudança diz respeito a conexões pequenas: o business.gov.nl as define como conexões de no máximo 3x80 amperes e, segundo o regulador ACM, uma casa comum tem uma delas.',
        ],
      },
      feedInPayment: {
        id: 'feed-in-payment',
        title: 'Quanto rende um quilowatt-hora injetado depois de 2027',
        content: [
          '**Depois das taxas de injeção, a energia injetada costuma render muito pouco.** O centro de informação ao consumidor Milieu Centraal estima o valor líquido em cerca de 1,25 centavo de euro por kWh em um contrato fixo ou variável. O governo holandês informa que a remuneração e as taxas são compensadas entre si, de modo que pode não sobrar nada, e que quando as taxas superam a remuneração, injetar custa dinheiro. A Milieu Centraal observa que alguns pequenos fornecedores cobram um valor líquido negativo, o que, segundo a ACM, não é proibido no caso deles, desde que as tarifas não se tornem irrazoáveis.',
          '**Exemplo com os números acima (ilustração, não previsão):** até o fim de 2026, injetar 3.000 kWh e consumir 4.000 kWh significa pagar 1.000 kWh, mais as taxas de injeção que seu fornecedor já cobre. A partir de 2027, você paga o preço do seu contrato, com imposto de energia e IVA, pelos 4.000 kWh, e recebe a remuneração por 3.000 kWh menos as taxas de injeção. Com 1,25 centavo de euro líquido por kWh, são cerca de € 37,50 por ano. O valor real depende do seu contrato. São números de um sistema de telhado; um sistema de varanda injeta muito menos.',
          '**O tipo de contrato define se o pagamento pode mudar.** Segundo a ACM, o fornecedor não pode alterar a remuneração em um contrato de preço fixo. Em um contrato variável, só pode fazê-lo se o contrato ou as condições preverem isso com clareza, com aviso de pelo menos um mês. Em um contrato dinâmico, ela acompanha o preço atual da eletricidade e pode variar de uma hora para outra. A ACM observou que fornecedores dinâmicos cobram pouca ou nenhuma taxa de injeção, mas que esses contratos só servem para quem suporta tarifas muito oscilantes.',
        ],
      },
      contractCheck: {
        id: 'contract-check',
        title: 'Detalhes de contrato e taxas para conferir antes de 2027',
        content: [
          '**Confira três itens no seu contrato de energia: o pagamento por kWh injetado, a taxa de injeção (terugleverkosten) e como o contrato trata a virada de 1º de janeiro de 2027.** A ACM explica que as taxas de injeção podem ser um valor fixo ou uma cobrança por kWh injetado, e que às vezes são maiores que a remuneração pela energia injetada.',
          '**Os fornecedores não podem adiar a data legal de término, mas as condições do seu contrato ainda podem importar.** A ACM afirma que um contrato pode continuar concedendo direito à compensação pelos seus próprios termos, e que o fornecedor deve dividir seu consumo e sua injeção no período até 31 de dezembro de 2026 e no período a partir de 1º de janeiro de 2027. A ACM recomenda comparar as ofertas com cuidado, especialmente contratos que vão além de 2027. Não citamos tarifas de fornecedores aqui porque as ofertas mudam com frequência.',
          '**Um fornecedor só pode alterar as condições de um contrato que vai além de 2027 se as condições atuais explicarem claramente o motivo.** Nesse caso, segundo a ACM, você pode trocar de fornecedor sem custo. Se receber um aviso de alteração assim, compare-o com o pagamento por injeção e a taxa de injeção do seu contrato atual antes de aceitar.',
          '**A partir de 1º de janeiro de 2027, o fornecedor deve explicar na oferta de contrato como calcula as taxas de injeção, e a fatura deve mostrar a taxa por kWh injetado.** Segundo o governo holandês, as taxas só podem cobrir custos que o fornecedor realmente tem. O monitor de energia da ACM mostra grandes diferenças entre fornecedores e contratos, e a ACM espera que as taxas caiam depois de 1º de janeiro de 2027.',
          '**Confira se o seu sistema está registrado.** A ACM informa que os painéis solares devem ser registrados no Energieleveren.nl e que um instalador pode fazer isso por você. Essa orientação não traz uma regra separada para sistemas plug-in; em caso de dúvida, pergunte ao operador da rede. Os limites elétricos e as condições do seguro de um sistema plug-in devem ser verificados à parte com um eletricista e sua seguradora.',
        ],
        callouts: [
          { type: 'info', text: 'Esta página traz informações gerais, não aconselhamento jurídico ou financeiro. Confira o seu contrato e consulte seu fornecedor ou um consultor qualificado antes de decidir.' },
        ],
      },
      batteryConnection: {
        id: 'battery-connection',
        title: 'Por que o autoconsumo e as baterias ganham valor',
        content: [
          '**Sem compensação, um kWh que você mesmo usa economiza o preço de varejo completo, enquanto um kWh exportado rende apenas a remuneração do fornecedor.** No piso legal, esse pagamento é metade do preço antes do imposto de energia e do IVA, ou seja, bem menos da metade do que um kWh custa no medidor. Uma bateria ou o deslocamento do consumo, por exemplo ligar a máquina de lavar ao meio-dia, pode aproveitar parte dessa diferença.',
          'A organização de consumidores Milieu Centraal considera que cerca de 30% da produção de um sistema de telhado típico é usada diretamente e cerca de 70% é injetada, e indica um rendimento anual sem compensação de cerca de € 170 para seis painéis (valores indicativos). Sistemas plug-in são pequenos em relação ao consumo de base permanente de uma casa, por isso normalmente injetam uma parcela menor; para muitos, deslocar o consumo é o primeiro passo mais barato e a bateria é opcional. O teste de decisão está em [Você precisa de uma bateria para energia solar de varanda?](/pt/balcony-solar/do-you-need-a-battery-balcony-solar) e as regras e preços atuais em [Baterias para energia solar de varanda em 2027](/pt/balcony-solar/balcony-solar-battery-storage-standard-2027).',
          '**Uma novidade tributária para quem tem bateria:** a partir de 1º de janeiro de 2027, os fornecedores podem evitar cobrar duas vezes o imposto de energia sobre a eletricidade que uma bateria doméstica apenas armazena e devolve à rede, se comprovarem isso com dados do medidor inteligente e evitarem fraudes. O governo diz que o método também pode ser adotado mais tarde, então pergunte ao seu. A ACM também alerta para vendedores que abordam as pessoas na porta ou por telefone e pressionam por uma compra rápida, e afirma que não é verdade que o fim da compensação torne a bateria necessária.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        links: [
          {
            url: 'https://www.eerstekamer.nl/wetsvoorstel/36611_wet_beeindiging',
            title: 'Eerste Kamer – projeto de lei 36611, Wet beëindiging salderingsregeling',
            description: 'Datas de votação (Tweede Kamer 14 de novembro de 2024; Eerste Kamer 17 de dezembro de 2024), entrada em vigor em 1º de janeiro de 2027, disposição sobre a "remuneração razoável"',
          },
          {
            url: 'https://consument.acm.nl/elektriciteit-en-gas/duurzame-energie/wat-is-salderen',
            title: 'ACM ConsuWijzer – Salderen en terugleveren',
            description: 'Orientação do regulador ao consumidor: piso de 50% até 1º de janeiro de 2030, taxas de injeção, contratos que atravessam a data de término',
          },
          {
            url: 'https://www.acm.nl/nl/node/27579',
            title: 'ACM – notícia sobre taxas de injeção e remuneração',
            description: 'Declaração do regulador: remuneração líquida negativa não é proibida enquanto as tarifas não se tornarem irrazoáveis; planos de fiscalização',
          },
          {
            url: 'https://www.milieucentraal.nl/energie-besparen/zonnepanelen/salderingsregeling-voor-zonnepanelen/',
            title: 'Milieu Centraal – Salderingsregeling voor zonnepanelen',
            description: 'Orientação independente ao consumidor: fim da compensação, parcela de uso direto',
          },
          {
            url: 'https://www.rijksoverheid.nl/onderwerpen/energie-thuis/salderingsregeling',
            title: 'Rijksoverheid — Salderingsregeling stopt in 2027',
            description: 'Página do governo: fim da compensação, piso de 50% até 2030, compensação entre taxas e remuneração, transparência de taxas a partir de 2027',
          },
          {
            url: 'https://www.milieucentraal.nl/energie-besparen/zonnepanelen/zonnestroom-als-de-saldering-stopt-dit-moet-je-weten/',
            title: 'Milieu Centraal — Zonnestroom zonder saldering',
            description: 'Remuneração líquida por kWh, parcela de autoconsumo, rendimento anual sem compensação',
          },
          {
            url: 'https://www.acm.nl/nl/publicaties/energiemonitor-acm-einde-salderingsregeling-goed-moment-om-energiecontract-te-controleren',
            title: 'ACM — Energiemonitor, 12-11-2026',
            description: 'Notícia do regulador de 12 de novembro de 2026: diferenças nas taxas, queda esperada, alerta sobre vendedores de baterias',
          },
          {
            url: 'https://consument.acm.nl/mooi-aanbod-om-energie-te-besparen-de-telefoon-aan-de-deur-stop-het-gesprek-start-je-eigen-check',
            title: 'ACM ConsuWijzer — Stop het gesprek. Start je eigen check',
            description: 'Alerta do regulador, atualizado em 5 de novembro de 2026: ofertas por telefone e na porta; o fim da compensação não torna necessária uma bateria doméstica',
          },
          {
            url: 'https://www.rijksoverheid.nl/actueel/nieuws/2026/12/07/dubbele-belasting-thuisbatterijen-te-voorkomen-vanaf-2027',
            title: 'Rijksoverheid — Dubbele belasting thuisbatterijen, 07-12-2026',
            description: 'Notícia do governo de 7 de dezembro de 2026: evitar o imposto de energia em dobro em baterias domésticas a partir de 2027',
          },
          {
            url: 'https://www.acm.nl/en/node/28627',
            title: 'ACM — Feed-in costs for solar power',
            description: 'Estudo do regulador de 17 de dezembro de 2025: taxas de injeção, contratos dinâmicos',
          },
          {
            url: 'https://business.gov.nl/amendments/netting-scheme-solar-panels-ends/',
            title: 'Business.gov.nl — Netting scheme for solar panels ends',
            description: 'Resumo da agência holandesa de empresas para pequenos consumidores',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quando termina o net metering nos Países Baixos?',
            a: 'Em 1º de janeiro de 2027. A Wet beëindiging salderingsregeling foi aprovada pela Tweede Kamer em 14 de novembro de 2024 e pela Eerste Kamer em 17 de dezembro de 2024. Até essa data, a compensação atual continua valendo.',
          },
          {
            q: 'Como funciona o esquema holandês atual?',
            a: 'A eletricidade retirada da rede e a injetada são compensadas 1:1 no período de faturamento, incluindo imposto de energia e IVA. Até 1º de janeiro de 2027, uma casa que injeta 3.000 kWh e consome 4.000 kWh paga apenas a diferença de 1.000 kWh.',
          },
          {
            q: 'O que substitui o net metering depois de 1º de janeiro de 2027?',
            a: 'Os fornecedores devem às famílias uma "remuneração razoável" pela energia que injetam. Segundo a ACM, até 1º de janeiro de 2030 ela deve ser de pelo menos 50% do preço pago pela eletricidade sem imposto de energia e IVA. A lei não fixa um preço, então a tarifa real depende do seu fornecedor.',
          },
          {
            q: 'Os fornecedores ainda podem cobrar taxas de injeção?',
            a: 'Sim. Segundo a ACM, as taxas de injeção (terugleverkosten) continuam possíveis, como valor fixo ou por kWh injetado, e às vezes podem ser maiores que a remuneração. Olhe a taxa e o pagamento juntos ao comparar contratos.',
          },
          {
            q: 'O que acontece com um contrato que passa de 1º de janeiro de 2027?',
            a: 'Seu fornecedor não pode adiar a data legal, mas as condições do seu contrato ainda podem dar direito à compensação. Segundo a ACM, o fornecedor deve dividir seu consumo e sua injeção no período até 31 de dezembro de 2026 e no período a partir de 1º de janeiro de 2027.',
          },
          {
            q: 'Essa regra vale fora dos Países Baixos?',
            a: 'Não. É uma lei holandesa. Outros países, incluindo a Alemanha, têm suas próprias regras de injeção e registro; veja o [guia jurídico país a país](/pt/balcony-solar/is-balcony-solar-legal-country-guide).',
          },
          {
            q: 'Devo comprar uma bateria por causa dessa mudança?',
            a: 'Não automaticamente. A diferença entre o preço de varejo e o pagamento pela injeção aumenta, o que favorece o autoconsumo, mas uma bateria só compensa se a diferença economizada superar o custo dela. Comece pelo teste de um número do guia de decisão sobre baterias.',
          },
          {
            q: 'Como é paga, nos Países Baixos, a eletricidade injetada por um sistema solar de varanda?',
            a: 'As fontes desta página (a lei, a ACM e a Milieu Centraal) descrevem a compensação pela eletricidade injetada de forma geral e não fixam uma tarifa separada para sistemas plug-in. Por isso, as regras gerais são a referência: até 1º de janeiro de 2030, pelo menos 50% do preço sem imposto de energia e IVA por kWh, menos qualquer taxa de injeção. Pergunte ao seu fornecedor como ele trata a sua conexão. Sistemas plug-in pequenos costumam injetar uma parcela menor que os de telhado, e a eletricidade consumida diretamente não é tributada.',
          },
          {
            q: 'Posso sair do meu fornecedor sem custo se o contrato mudar por causa do fim do saldering?',
            a: 'Sim, no caso que a ACM descreve. Um fornecedor só pode alterar um contrato que vai além de 2027 se as condições atuais explicarem claramente o motivo; nesse caso, você pode trocar de fornecedor sem custo. Confira o texto do seu contrato e, em caso de dúvida, pergunte ao seu fornecedor ou à ACM.',
          },
          {
            q: 'Quanto se paga pela energia injetada nos Países Baixos a partir de 2027?',
            a: 'Até 1º de janeiro de 2030, a remuneração deve ser de pelo menos 50% do preço de fornecimento sem imposto de energia e IVA. As taxas de injeção são descontadas dela. A Milieu Centraal estima o resultado líquido em cerca de 1,25 centavo de euro por kWh em contratos fixos ou variáveis; alguns fornecedores cobram um valor negativo.',
          },
          {
            q: 'Painéis solares, inclusive plug-in, precisam ser registrados nos Países Baixos?',
            a: 'A ACM informa que os painéis solares devem ser registrados no Energieleveren.nl, o que um instalador pode fazer. A orientação não traz uma regra separada para sistemas plug-in; em caso de dúvida, pergunte ao operador da rede.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Baterias para energia solar de varanda em 2027: viram padrão?](/pt/balcony-solar/balcony-solar-battery-storage-standard-2027) — regras e preços atuais e as evidências sobre arbitragem tarifária por trás da pergunta sobre armazenamento',
          '[Você precisa de uma bateria para energia solar de varanda?](/pt/balcony-solar/do-you-need-a-battery-balcony-solar) — o teste da diferença de pagamento pela injeção, diretamente afetado pelo fim do saldering',
          '[A energia solar de varanda é legal? Guia país por país](/pt/balcony-solar/is-balcony-solar-legal-country-guide) — rastreador jurídico global',
        ],
      },
    },
  },
  zh: {
    theme: 'Balcony Solar Legislation',
    heroImage: '/images/net-metering-rollback-balcony-solar-2027-overview-hero-zh.webp',
    title: '荷兰净计量政策2027年终止：对阳台光伏意味着什么',
    seoTitle: '荷兰saldering 2027年终止：对阳台光伏的影响',
    intro: '荷兰将于2027年1月1日终止saldering制度，即上网电量与用电量按1:1相互抵扣。该法律已于2024年底通过荷兰议会。此后，向电网回送电力的家庭将从供电商处获得“合理补偿”，并在2030年前适用法定下限。本页仅讨论荷兰的这项变化，不是欧盟净计量的通用指南，也不构成法律或财务建议。',
    metaDescription: '荷兰saldering制度将于2027年1月1日终止。到2030年，供电商支付的上网补偿不得低于不含能源税和增值税电价的50%（扣除上网费用前）。本文解读对阳台光伏的影响。',
    publishDate: '2026-07-18',
    dateModified: '2026-12-18',
    readTime: '约7分钟',
    educationalLevel: 'Beginner',
    audience: '受saldering制度终止影响的荷兰阳台光伏业主和购买者',
    primaryTerm: '荷兰净计量终止 2027',
    targetKeywords: ['2027年荷兰净计量政策', '荷兰阳台光伏净计量', '荷兰阳台光伏 2027', 'terugleververgoeding 2027'],
    leadAnswerBlock: '**荷兰将于2027年1月1日终止1:1净计量（saldering）。此后上网电力按“合理补偿”结算，到2030年之前不低于税前电价的50%；供电商可扣除上网费用，自发自用更有价值。**',
    quickAnswerTop: {
      zh: {
        question: '2027年阳台光伏的净计量政策会终止吗？',
        answer: '会，但仅限荷兰。《Wet beëindiging salderingsregeling》将于2027年1月1日生效（下议院Tweede Kamer于2024年11月14日表决，上议院Eerste Kamer于2024年12月17日表决）。此后，供电商为上网电力支付“合理补偿”，到2030年1月1日之前不得低于不含能源税和增值税的价格的50%，并且可以收取上网费用。这是荷兰的法律，不会改变欧盟其他国家的规则。',
        bullets: [
          '根据《Wet beëindiging salderingsregeling》（法案36611），净计量于2027年1月1日终止',
          '上网电力改为按“合理补偿”结算：到2030年1月1日之前不低于不含能源税和增值税价格的50%',
          '供电商仍可收取上网费用（terugleverkosten），监管机构ACM表示这些费用有时会高于上网电力的补偿',
          '供电商不能推迟该日期，必须将用电和上网分别划入2027年1月1日之前和之后两个期间',
          '自发自用的价值上升；只有当购电价与上网补偿之间的差距足够大时，电池才划算',
        ],
        updatedDate: '2026-12-18',
      },
    },
    toc: [
      { label: '要点速览', anchor: '#key-takeaways', },
      { label: '即将终止的制度与接替方案', anchor: '#current-scheme', },
      { label: '2027年以后上网一度电能得到多少', anchor: '#feed-in-payment', },
      { label: '2027年前应核对的合同与费用细节', anchor: '#contract-check', },
      { label: '自发自用与电池为何更有价值', anchor: '#battery-connection', },
      { label: '资料来源', anchor: '#sources', },
      { label: '常见问题', anchor: '#faq', },
      { label: '相关阅读', anchor: '#related-reading', },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '荷兰将于2027年1月1日终止saldering（1:1净计量）；该法律于2024年11月14日通过下议院，2024年12月17日通过上议院。',
          '截至2027年1月1日，上网电量与用电量相互抵扣：上网3,000 kWh、用电4,000 kWh，只需支付1,000 kWh。',
          '自2027年起，供电商须为上网电力支付“合理补偿”。据荷兰监管机构ACM，到2030年1月1日之前不得低于不含能源税和增值税价格的50%。',
          '上网费用仍然允许收取，且可能高于上网电力的补偿。ACM表示，净额为负的补偿本身并不被禁止，只要不导致不合理的电价。',
          '这仅是荷兰的变化，不改变德国或其他国家的阳台光伏规则。',
        ],
      },
      currentScheme: {
        id: 'current-scheme',
        title: '即将终止的制度与接替方案',
        content: [
          '**在saldering制度下，从电网取用的电量与回送电网的电量按1:1抵扣，含能源税和增值税。** 截至2027年1月1日，上网3,000 kWh、用电4,000 kWh的家庭，为1,000 kWh的差额付费。该制度依法于2027年1月1日终止。《Wet beëindiging salderingsregeling》（法案36611）于2024年11月14日通过下议院，2024年12月17日通过上议院。',
          '**自2027年1月1日起，家庭有权就回送电网的电力从供电商获得“合理补偿”（redelijke vergoeding）。** 法律未规定固定价格。根据监管机构ACM的消费者网站，到2030年1月1日之前，补偿不得低于所付电价（不含能源税和增值税）的50%。ACM负责监督补偿是否合理。由于该下限只规定到2030年，签订或续签合同时请核实届时有效的规则。',
          '**自2027年起，您从电网取用的全部电力都要缴纳能源税和增值税；自有系统发出并直接使用的电力不征税。** 在saldering下，抵扣已包含能源税和增值税，因此只对净差额征税。ACM在其消费者网站上作了此说明。',
          '这项变化针对小容量接入：business.gov.nl将其定义为最大3x80安培的接入，监管机构ACM称普通家庭即属此类。',
        ],
      },
      feedInPayment: {
        id: 'feed-in-payment',
        title: '2027年以后上网一度电能得到多少',
        content: [
          '**扣除上网费用后，上网电力的收入通常很低。** 消费者信息机构Milieu Centraal称，固定或浮动价格合同下的净额约为每度1.25欧分。荷兰政府指出，补偿与费用相互抵扣，因此可能什么都不剩；当费用高于补偿时，向电网送电反而要付钱。Milieu Centraal提到少数小型供电商收取净负金额，ACM称在其情况下并不违法（前提是电价不至于不合理）。',
          '**沿用上文数字的算例（仅为示意，并非预测）：** 到2026年底，上网3,000 kWh、用电4,000 kWh，只需支付1,000 kWh（如供电商目前已收取上网费用，还需另加）。自2027年起，您要为全部4,000 kWh按合同价格（含能源税和增值税）付费，并获得3,000 kWh的补偿减去上网费用。按每度净1.25欧分计，一年约37.50欧元。实际金额取决于您的合同。以上是屋顶系统规模的数字，阳台系统的上网电量要少得多。',
          '**合同类型决定补偿能否调整。** 据ACM，固定价格合同下供电商不得更改补偿；浮动价格合同只有在合同或条款中明确规定时才可调整，且须提前至少一个月通知；动态价格合同下补偿随实时电价变化，每小时可能不同。ACM指出动态价格供电商几乎不收或不收上网费用，但这类合同只适合能承受电价大幅波动的人。',
        ],
      },
      contractCheck: {
        id: 'contract-check',
        title: '2027年前应核对的合同与费用细节',
        content: [
          '**请在能源合同中核对三项：每度电的上网补偿、上网费用（terugleverkosten），以及合同如何处理2027年1月1日的切换。** ACM说明，上网费用可以是固定金额，也可以按上网电量收费，有时会高于上网电力的补偿。',
          '**供电商不能推迟法定的终止日期，但合同条款仍可能起作用。** ACM指出，合同按其自身条款仍可能赋予抵扣权利，供电商必须将您的用电和上网划分为截至2026年12月31日和自2027年1月1日起两个期间。ACM建议仔细比较各类报价，尤其是跨越2027年的合同。报价变化频繁，本页不引用具体供电商的价格。',
          '**对于跨越2027年的合同，供电商只有在现行合同条款已清楚说明原因时才能变更条款。** 这种情况下，ACM指出您可以免费改换其他供电商。如果收到这类变更通知，请先与现有合同中的上网补偿和上网费用对比，再决定是否接受。',
          '**自2027年1月1日起，供电商须在合同报价中说明上网费用的计算方式，账单上须列明每度上网电量的费用。** 据荷兰政府，费用只能覆盖供电商实际发生的成本。ACM的能源监测显示各供电商和合同之间差异很大，ACM预计2027年1月1日之后上网费用会下降。',
          '**请确认系统已登记。** ACM称太阳能组件须通过Energieleveren.nl登记，安装商可代办。该指引未对插拔式系统另设规定，如有疑问请咨询电网运营商。插拔式系统的电气限制和保险条款需另行向电工和保险公司核实。',
        ],
        callouts: [
          { type: 'info', text: '本页面提供的是一般性信息，不构成法律或财务建议。做决定前，请核对您自己的合同，并咨询供电商或具备资质的专业人士。' },
        ],
      },
      batteryConnection: {
        id: 'battery-connection',
        title: '自发自用与电池为何更有价值',
        content: [
          '**没有净计量后，自己用掉的每度电可节省完整的零售电价，而卖出的每度电只能获得供电商的补偿。** 在法定下限处，这笔补偿是税前价格的一半，远低于电表处每度电价格的一半。电池或负荷转移（例如中午开洗衣机）可以捕获这一差距的一部分。',
          '消费者组织Milieu Centraal假设典型屋顶系统约30%的发电量被直接使用、约70%回送电网，并给出无净计量时六块组件的年收益约为170欧元（参考值）。插拔式系统相对于家庭持续的基础负荷较小，通常回送的比例更低；对许多家庭来说，先转移用电更省钱，电池则是可选项。判断方法见[阳台光伏需要电池吗？](/zh/balcony-solar/do-you-need-a-battery-balcony-solar)，当前规则与价格见[2027年阳台光伏电池](/zh/balcony-solar/balcony-solar-battery-storage-standard-2027)。',
          '**电池用户的一项税务新变化：** 自2027年1月1日起，对于家用电池仅储存后回送电网的电力，供电商若能用智能电表数据证明并采取防欺诈措施，即可避免重复征收能源税。政府称该做法也可以在以后引入，请向您的供电商确认。ACM还提醒注意上门或电话推销、催促快速购买的卖家，并表示净计量终止并不意味着必须买电池。',
        ],
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        links: [
          {
            url: 'https://www.eerstekamer.nl/wetsvoorstel/36611_wet_beeindiging',
            title: 'Eerste Kamer — 法案36611《Wet beëindiging salderingsregeling》',
            description: '表决日期（下议院2024年11月14日；上议院2024年12月17日）、2027年1月1日生效、“合理补偿”条款',
          },
          {
            url: 'https://consument.acm.nl/elektriciteit-en-gas/duurzame-energie/wat-is-salderen',
            title: 'ACM ConsuWijzer — Salderen en terugleveren',
            description: '监管机构的消费者指引：到2030年1月1日的50%下限、上网费用、跨越终止日期的合同',
          },
          {
            url: 'https://www.acm.nl/nl/node/27579',
            title: 'ACM — 上网费用与补偿的新闻',
            description: '监管机构表示：净额为负的补偿只要电价不至于不合理就不被禁止；监督计划',
          },
          {
            url: 'https://www.milieucentraal.nl/energie-besparen/zonnepanelen/salderingsregeling-voor-zonnepanelen/',
            title: 'Milieu Centraal — Salderingsregeling voor zonnepanelen',
            description: '独立消费者信息：净计量终止、直接使用比例',
          },
          {
            url: 'https://www.rijksoverheid.nl/onderwerpen/energie-thuis/salderingsregeling',
            title: 'Rijksoverheid — Salderingsregeling stopt in 2027',
            description: '政府网页：净计量终止、2030年前50%下限、费用与补偿相抵、2027年起费用透明要求',
          },
          {
            url: 'https://www.milieucentraal.nl/energie-besparen/zonnepanelen/zonnestroom-als-de-saldering-stopt-dit-moet-je-weten/',
            title: 'Milieu Centraal — Zonnestroom zonder saldering',
            description: '每度电的净补偿、自用比例、无净计量时的年收益',
          },
          {
            url: 'https://www.acm.nl/nl/publicaties/energiemonitor-acm-einde-salderingsregeling-goed-moment-om-energiecontract-te-controleren',
            title: 'ACM — Energiemonitor, 12-11-2026',
            description: '监管机构2026年11月12日消息：上网费用差异、预计下降、对电池推销的提醒',
          },
          {
            url: 'https://consument.acm.nl/mooi-aanbod-om-energie-te-besparen-de-telefoon-aan-de-deur-stop-het-gesprek-start-je-eigen-check',
            title: 'ACM ConsuWijzer — Stop het gesprek. Start je eigen check',
            description: '监管机构提醒（2026年11月5日更新）：电话和上门推销；净计量终止并不意味着必须安装家用电池',
          },
          {
            url: 'https://www.rijksoverheid.nl/actueel/nieuws/2026/12/07/dubbele-belasting-thuisbatterijen-te-voorkomen-vanaf-2027',
            title: 'Rijksoverheid — Dubbele belasting thuisbatterijen, 07-12-2026',
            description: '政府2026年12月7日消息：2027年起避免家用电池重复征收能源税',
          },
          {
            url: 'https://www.acm.nl/en/node/28627',
            title: 'ACM — Feed-in costs for solar power',
            description: '监管机构2025年12月17日研究：上网费用、动态价格合同',
          },
          {
            url: 'https://business.gov.nl/amendments/netting-scheme-solar-panels-ends/',
            title: 'Business.gov.nl — Netting scheme for solar panels ends',
            description: '荷兰企业局针对小容量用户的摘要',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: '荷兰的净计量政策何时终止？', a: '2027年1月1日。《Wet beëindiging salderingsregeling》于2024年11月14日通过下议院，2024年12月17日通过上议院。在此之前，现行抵扣制度继续有效。', },
          { q: '荷兰现行的净计量制度如何运作？', a: '从电网取用的电量与回送电网的电量在结算期内按1:1抵扣，含能源税和增值税。截至2027年1月1日，上网3,000 kWh、用电4,000 kWh的家庭，只需为1,000 kWh的差额付费。', },
          { q: '2027年1月1日之后用什么取代净计量？', a: '供电商须为家庭的上网电力支付“合理补偿”。据ACM，到2030年1月1日之前，补偿不得低于所付电价（不含能源税和增值税）的50%。法律未规定固定价格，因此实际费率取决于您的供电商。', },
          { q: '供电商仍可以收取上网费用吗？', a: '可以。据ACM，上网费用（terugleverkosten）仍然可行，可以是固定金额或按上网电量收取，有时会高于补偿。比较合同时，请把费用和补偿放在一起看。', },
          { q: '跨越2027年1月1日的合同会怎样？', a: '供电商不能推迟法定终止日期，但合同条款仍可能赋予您抵扣权利。据ACM，供电商必须将您的用电和上网划分为截至2026年12月31日和自2027年1月1日起两个期间。', },
          { q: '这项规则适用于荷兰以外吗？', a: '不适用。这是荷兰的法律。包括德国在内的其他国家有各自的上网与登记规则，请参阅[各国法律状况指南](/zh/balcony-solar/is-balcony-solar-legal-country-guide)。', },
          { q: '我应该因为这项变化购买电池吗？', a: '不一定。零售电价与上网补偿的差距扩大，有利于自发自用，但只有当省下的差距超过电池成本时，电池才划算。请先使用电池决策指南中的“单一数字”测试。', },
          { q: '荷兰如何结算阳台光伏的上网电力？', a: '本页的出处（法律、ACM和Milieu Centraal）只一般性地说明上网电力的补偿，没有为即插即用系统另设费率。因此以一般规则为准：至2030年1月1日，每度电的补偿不得低于不含能源税和增值税价格的50%，如有上网费用则需扣除。请向供电商确认它如何处理您的接入。小型即插即用系统的上网比例通常低于屋顶系统，直接使用的电力不征税。', },
          { q: '如果合同因saldering终止而变更，我可以免费更换供电商吗？', a: '可以，限于ACM所述情形。对于跨越2027年的合同，供电商只有在现行条款已清楚说明原因时才能变更，此时您可以免费改换其他供电商。请核对合同措辞，如有疑问，请咨询供电商或ACM。', },
          {
            q: '2027年起荷兰的上网电力按多少结算？',
            a: '到2030年1月1日之前，补偿不得低于不含能源税和增值税的供电价格的50%。上网费用从中扣除。Milieu Centraal称固定或浮动价格合同下的净额约为每度1.25欧分，少数供电商收取负值。',
          },
          {
            q: '荷兰的太阳能组件（含插拔式）需要登记吗？',
            a: 'ACM称太阳能组件须通过Energieleveren.nl登记，安装商可代办。其指引未对插拔式系统另设规定，如有疑问请咨询电网运营商。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[2027年阳台光伏电池：会成为标配吗？](/zh/balcony-solar/balcony-solar-battery-storage-standard-2027) — 当前规则与价格，以及储能问题背后的电价套利证据',
          '[阳台光伏需要电池吗？](/zh/balcony-solar/do-you-need-a-battery-balcony-solar) — 上网补偿差距的决策测试，直接受saldering终止影响',
          '[阳台光伏合法吗？各国指南](/zh/balcony-solar/is-balcony-solar-legal-country-guide) — 全球法律追踪',
        ],
      },
    },
  },
}
