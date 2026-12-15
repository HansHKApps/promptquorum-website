#!/usr/bin/env node
// Generates src/lib/power-local-llm/articles/exprism-review.ts (9 locales) from the data below.
// Facts read 2026-12-15 from exprism.app (home, local-ai, about, changelog, mentions-legales). Not hands-on tested.
import fs from 'fs'

const SLUG = 'exprism-review'
const P = (lang, p) => (lang === 'en' ? p : `/${lang}${p}`)

const D = {
  en: {
    title: 'Exprism Review: Creator Workspace with Local AI for Mac and Windows',
    seoTitle: 'Exprism Review: Local AI Creator App, Price and Privacy',
    intro: 'Exprism is a desktop app for Mac and Windows from the independent French developer Maxime Berthet. It joins notes, transcription, video editing and publishing to social networks in one workflow, and runs its AI on your own machine through a local engine such as Ollama. This review covers what the company documents, what leaves the computer and what stays unverified.',
    metaDescription: 'Exprism joins notes, transcription, video editing and publishing on Mac and Windows with local AI. Early Access, €19 a month, and what the company says about data.',
    twitterDescription: 'Review of Exprism: a creator workspace with local AI for Mac and Windows. Based on public sources, not hands-on tested.',
    audience: 'Creators on Mac or Windows who want notes, transcription and video editing in one app and want to know what stays on the computer.',
    readTime: '5 min read',
    keywords: ['exprism review', 'exprism app', 'exprism ai', 'local ai creator workspace', 'local transcription mac windows', 'offline ai video editing'],
    lead: '**No update has been listed since 1 September 2026, so check that the project is still maintained before relying on it.** Exprism is a creator workspace for Mac and Windows that joins notes, transcription, video editing and publishing, with AI that runs locally through an engine such as Ollama. It is a hybrid tool: an external AI service is an explicit opt-in, and publishing needs the internet. This review covers version 0.1.39 of 1 September 2026 and was not hands-on tested.',
    qa: {
      q: 'Is Exprism worth trying if you want AI that stays on your computer?',
      a: 'It is worth a look if you want one creator app and accept an Early Access product from one developer. The company says summaries, sorting and transcription run offline and that it does not send your notes, media or transcriptions.',
      b: ['Install a local engine such as Ollama first; the company says Exprism relies on one for open models.', 'Leave the external AI service switched off if nothing should leave the computer.', 'Check the switch for anonymous usage counters in the settings.'],
    },
    toc: ['Quick Answer', 'Get the App', 'At a Glance', 'What It Is', 'Price', 'Local and Cloud Data', 'Alternatives', 'FAQ', 'Verdict', 'Sources', 'Related Reading'],
    tldr: {
      title: 'TL;DR',
      one: 'Exprism is a Mac and Windows app that joins notes, transcription, video editing and publishing, with AI that runs on your own machine.',
      plain: 'The company says your notes, media and transcriptions are not sent anywhere; publishing to social networks needs a connection.',
      items: [
        'Update: the latest version listed is 0.1.39 of 1 September 2026; no newer release was found.',
        'Price: subscription, launch offer of €19 a month, locked for life; Early Access.',
        'Local AI: through a local engine such as Ollama, also offline; external AI is optional.',
        'Code: no licence or source repository is stated on the pages read.',
        'Platforms: macOS and Windows.',
        'Notes are ordinary files on disk and are not encrypted by the app, per the company.',
      ],
    },
    getIt: {
      title: 'Get the App',
      content: ['**Exprism is a desktop app for Mac and Windows in Early Access; the pages read show no download link or file names.**'],
      colItem: 'Item', colLink: 'Link',
      rows: [['Website', '[exprism.app](https://exprism.app/en/)'], ['Local AI page', '[Local AI](https://exprism.app/en/features/local-ai/)'], ['Changelog', '[Changelog](https://exprism.app/en/changelog/)'], ['Legal notices and privacy', '[mentions-legales](https://exprism.app/mentions-legales.html)']],
      note: 'Early Access: check the website for how to get the app. The legal notices page is in French.',
    },
    glance: {
      title: 'At a Glance', colAttr: 'Attribute',
      rows: [['Version', '0.1.39 (latest listed)'], ['Last updated', '1 September 2026 (changelog)'], ['Where it runs', 'Desktop app; AI local, cloud optional'], ['Works with local models', 'Yes, through an engine such as Ollama'], ['Offline', 'Notes, media, editing, AI analysis'], ['Publishing', 'TikTok, Instagram, YouTube, LinkedIn, X, Facebook'], ['Price', '€19 a month (launch offer)'], ['License', 'Not stated']],
    },
    whatIs: {
      title: 'What It Is',
      content: [
        '**Exprism puts the steps of making content in one app: knowledge management, notes, transcription, video editing and publishing.** The company describes it as a French desktop application built since 2026 by one person.',
        'The AI features summarise media, sort tasks, suggest titles and transcribe. The local AI page says they run on your machine through a local engine for open models, with Ollama named as an example. LM Studio is not mentioned on the pages read.',
        'PromptQuorum did not install the app, so it rates neither the quality of the AI nor its speed. The changelog shows a single release, so the app is young.',
      ],
    },
    pricing: {
      title: 'Price',
      content: [
        '**Exprism is a subscription; the About page gives a launch offer of €19 a month, locked for life for those who take it.** The product is labelled Early Access.',
        'No free plan, trial or yearly price appeared on the pages read. The price is in euros as stated by the company; check the website for the current offer and VAT.',
      ],
    },
    privacy: {
      title: 'Local and Cloud Data',
      content: ['**The local AI page says Exprism does not send your notes, media or transcriptions, and lists a few exchanges with exprism.app.** PromptQuorum did not check this with a network capture. The points below come from the company’s pages:'],
      items: [
        'Technical exchanges with exprism.app: licence check, signed updates, anonymous usage counters (switchable off in settings) and technical error reports.',
        'An external AI service can be configured as an explicit choice; its provider then handles what you send it.',
        'Publishing to TikTok, Instagram, YouTube, LinkedIn, X and Facebook sends the content online.',
        'Notes are ordinary files; the page says Exprism does not encrypt them on disk.',
        'The French legal notices of 2 August 2026 cover the website and the waiting-list form (name, email, optional job, date, browser type), say no IP address is stored and no advertising cookies or tracking tools are used.',
      ],
    },
    vs: {
      title: 'Alternatives',
      content: ['Three other directory tools that cover notes or transcription are the natural comparison.'],
      cols: ['App', 'Platforms', 'Price and license', 'Key difference'],
      rows: [['Exprism', 'Mac, Windows', 'Paid, license not stated', 'Notes, video and publishing in one app'], ['Weesper Transcribe', 'Mac', 'Freemium, closed source', 'Transcripts and subtitles from files'], ['Khoj', 'Mac, Windows, Linux, web', 'Free, AGPL 3.0', 'Self-hostable document chat'], ['Rowboat', 'Mac, Windows, Linux, iPhone, web', 'Free, Apache-2.0', 'Notes graph in Markdown']],
      note: 'Third-party features and prices change; check each project before deciding.',
    },
    faq: {
      title: 'FAQ',
      faqs: [
        ['Does Exprism work without an internet connection?', 'The company says notes, media, editing and AI analysis work without a network. Publishing and updates do not.'],
        ['Do I need Ollama?', 'The page says Exprism relies on a local engine for open models and names Ollama as an example. It does not state which other engines work.'],
        ['Is Exprism open source?', 'No page read states a licence or links a source repository, so treat it as closed source until the developer says otherwise.'],
        ['Is there a Linux or phone version?', 'The About page lists macOS and Windows only, in Early Access.'],
      ],
    },
    verdict: {
      title: 'Verdict',
      content: [
        'Exprism looks interesting if you make videos or podcasts and want notes, transcription and editing in one app with AI that stays on your machine. The offline claim is a useful one, and the developer is easy to identify.',
        'The reservations: a single release is listed and it dates from 1 September 2026, the licence and source are not stated, no free plan was found on the pages read, and nothing here was tested. If open source matters more, look at the alternatives.',
      ],
    },
    sources: {
      title: 'Sources',
      items: [
        '[exprism.app](https://exprism.app/en/): product description and launch offer.',
        '[Local AI](https://exprism.app/en/features/local-ai/): how the AI runs, what is sent and what works offline.',
        '[About Exprism](https://exprism.app/en/about/exprism/): publisher, country, platforms and price.',
        '[Changelog](https://exprism.app/en/changelog/) and [legal notices](https://exprism.app/mentions-legales.html): version, date and privacy text of the website.',
      ],
    },
    related: {
      title: 'Related Reading',
      items: [
        ['rowboat-review', 'Rowboat', 'an open-source AI coworker with a Markdown memory.'],
        ['weesper-transcribe-review', 'Weesper Transcribe', 'a Mac app for local transcripts and subtitles.'],
        ['khoj-ai-second-brain-review', 'Khoj', 'a self-hostable second brain.'],
      ],
      last: 'more local AI tools.',
    },
  },
  de: {
    title: 'Exprism im Überblick: Creator-Workspace mit lokaler KI für Mac und Windows',
    seoTitle: 'Exprism Rezension: Lokale KI für Creator, Preis, Datenschutz',
    intro: 'Exprism ist eine Desktop-App für Mac und Windows vom unabhängigen französischen Entwickler Maxime Berthet. Sie verbindet Notizen, Transkription, Videoschnitt und das Veröffentlichen in sozialen Netzwerken in einem Ablauf und führt ihre KI über eine lokale Engine wie Ollama auf Ihrem eigenen Rechner aus. Diese Rezension zeigt, was der Anbieter dokumentiert, was den Rechner verlässt und was ungeprüft bleibt.',
    metaDescription: 'Exprism verbindet Notizen, Transkription, Videoschnitt und Veröffentlichung auf Mac und Windows mit lokaler KI. Early Access, 19 € im Monat und die Angaben zu Daten.',
    twitterDescription: 'Rezension zu Exprism: Creator-Workspace mit lokaler KI für Mac und Windows. Öffentliche Quellen, nicht selbst getestet.',
    audience: 'Creator auf Mac oder Windows, die Notizen, Transkription und Videoschnitt in einer App wünschen und wissen wollen, was auf dem Rechner bleibt.',
    readTime: '5 Min. Lesezeit',
    keywords: ['exprism test', 'exprism app', 'exprism ki', 'lokale ki creator workspace', 'lokale transkription mac windows', 'offline ki videoschnitt'],
    lead: '**Seit dem 1. September 2026 ist kein Update aufgeführt; prüfen Sie daher, ob das Projekt noch gepflegt wird, bevor Sie sich darauf verlassen.** Exprism ist ein Creator-Workspace für Mac und Windows, der Notizen, Transkription, Videoschnitt und Veröffentlichung verbindet, mit KI, die lokal über eine Engine wie Ollama läuft. Es ist ein Hybrid-Werkzeug: Ein externer KI-Dienst ist eine ausdrückliche Wahl, und das Veröffentlichen braucht das Internet. Die Rezension behandelt Version 0.1.39 vom 1. September 2026; die App wurde nicht selbst getestet.',
    qa: {
      q: 'Lohnt sich Exprism, wenn die KI auf Ihrem Rechner bleiben soll?',
      a: 'Ein Blick lohnt sich, wenn Sie eine Creator-App möchten und ein Early-Access-Produkt eines einzelnen Entwicklers akzeptieren. Laut Anbieter laufen Zusammenfassungen, Sortierung und Transkription offline, und Notizen, Medien und Transkripte werden nicht gesendet.',
      b: ['Installieren Sie zuerst eine lokale Engine wie Ollama; laut Anbieter stützt sich Exprism für offene Modelle darauf.', 'Lassen Sie den externen KI-Dienst ausgeschaltet, wenn nichts den Rechner verlassen soll.', 'Prüfen Sie in den Einstellungen den Schalter für anonyme Nutzungszähler.'],
    },
    toc: ['Kurzantwort', 'App laden', 'Auf einen Blick', 'Was die App ist', 'Preis', 'Lokale und Cloud-Daten', 'Alternativen', 'FAQ', 'Fazit', 'Quellen', 'Weiterlesen'],
    tldr: {
      title: 'Zusammenfassung',
      one: 'Exprism ist eine Mac- und Windows-App, die Notizen, Transkription, Videoschnitt und Veröffentlichung verbindet, mit KI, die auf Ihrem eigenen Rechner läuft.',
      plain: 'Laut Anbieter werden Notizen, Medien und Transkripte nicht gesendet; das Veröffentlichen in sozialen Netzwerken braucht eine Verbindung.',
      items: [
        'Update: Die neueste aufgeführte Version ist 0.1.39 vom 1. September 2026; eine neuere wurde nicht gefunden.',
        'Preis: Abo, Einführungsangebot von 19 € im Monat, lebenslang festgeschrieben; Early Access.',
        'Lokale KI: über eine lokale Engine wie Ollama, auch offline; externe KI ist optional.',
        'Code: Auf den gelesenen Seiten ist weder eine Lizenz noch ein Quellcode-Repository genannt.',
        'Plattformen: macOS und Windows.',
        'Notizen sind gewöhnliche Dateien und werden laut Anbieter von der App nicht verschlüsselt.',
      ],
    },
    getIt: {
      title: 'App laden',
      content: ['**Exprism ist eine Desktop-App für Mac und Windows im Early Access; auf den gelesenen Seiten gibt es weder einen Download-Link noch Dateinamen.**'],
      colItem: 'Eintrag', colLink: 'Link',
      rows: [['Website', '[exprism.app](https://exprism.app/en/)'], ['Seite zur lokalen KI', '[Local AI](https://exprism.app/en/features/local-ai/)'], ['Änderungsprotokoll', '[Changelog](https://exprism.app/en/changelog/)'], ['Impressum und Datenschutz', '[mentions-legales](https://exprism.app/mentions-legales.html)']],
      note: 'Early Access: Wie Sie die App erhalten, steht auf der Website. Die Seite mit den rechtlichen Hinweisen ist auf Französisch.',
    },
    glance: {
      title: 'Auf einen Blick', colAttr: 'Merkmal',
      rows: [['Version', '0.1.39 (neueste aufgeführte)'], ['Zuletzt aktualisiert', '1. September 2026 (Changelog)'], ['Wo es läuft', 'Desktop-App; KI lokal, Cloud optional'], ['Mit lokalen Modellen', 'Ja, über eine Engine wie Ollama'], ['Offline', 'Notizen, Medien, Schnitt, KI-Analyse'], ['Veröffentlichen', 'TikTok, Instagram, YouTube, LinkedIn, X, Facebook'], ['Preis', '19 € im Monat (Einführungsangebot)'], ['Lizenz', 'Nicht angegeben']],
    },
    whatIs: {
      title: 'Was die App ist',
      content: [
        '**Exprism bündelt die Schritte der Inhaltserstellung in einer App: Wissensverwaltung, Notizen, Transkription, Videoschnitt und Veröffentlichung.** Der Anbieter beschreibt sie als französische Desktop-Anwendung, die seit 2026 von einer einzelnen Person entwickelt wird.',
        'Die KI-Funktionen fassen Medien zusammen, sortieren Aufgaben, schlagen Titel vor und transkribieren. Laut der Seite zur lokalen KI laufen sie über eine lokale Engine für offene Modelle auf Ihrem Rechner; Ollama wird als Beispiel genannt. LM Studio kommt auf den gelesenen Seiten nicht vor.',
        'PromptQuorum hat die App nicht installiert und bewertet daher weder die Qualität der KI noch ihre Geschwindigkeit. Das Änderungsprotokoll zeigt nur eine Version, die App ist also jung.',
      ],
    },
    pricing: {
      title: 'Preis',
      content: [
        '**Exprism ist ein Abo; die Seite „Über“ nennt ein Einführungsangebot von 19 € im Monat, lebenslang festgeschrieben für alle, die es wählen.** Das Produkt trägt die Bezeichnung Early Access.',
        'Einen Gratisplan, eine Testphase oder einen Jahrespreis fanden wir auf den gelesenen Seiten nicht. Der Preis steht wie vom Anbieter angegeben in Euro; das aktuelle Angebot und die Mehrwertsteuer stehen auf der Website.',
      ],
    },
    privacy: {
      title: 'Lokale und Cloud-Daten',
      content: ['**Die Seite zur lokalen KI sagt, Exprism sende Ihre Notizen, Medien und Transkripte nicht, und nennt einige Verbindungen zu exprism.app.** PromptQuorum hat das nicht mit einem Netzwerkmitschnitt geprüft. Die folgenden Punkte stammen von den Seiten des Anbieters:'],
      items: [
        'Technische Verbindungen zu exprism.app: Lizenzprüfung, signierte Updates, anonyme Nutzungszähler (in den Einstellungen abschaltbar) und technische Fehlerberichte.',
        'Ein externer KI-Dienst lässt sich als ausdrückliche Wahl einrichten; dessen Anbieter verarbeitet dann, was Sie ihm senden.',
        'Das Veröffentlichen auf TikTok, Instagram, YouTube, LinkedIn, X und Facebook sendet die Inhalte ins Internet.',
        'Notizen sind gewöhnliche Dateien; laut der Seite verschlüsselt Exprism sie nicht auf der Festplatte.',
        'Die französischen rechtlichen Hinweise vom 2. August 2026 betreffen die Website und das Wartelisten-Formular (Name, E-Mail, optional Beruf, Datum, Browsertyp); sie nennen keine gespeicherte IP-Adresse und keine Werbe-Cookies oder Tracking-Werkzeuge.',
      ],
    },
    vs: {
      title: 'Alternativen',
      content: ['Drei weitere Verzeichnis-Werkzeuge für Notizen oder Transkription bieten sich als Vergleich an.'],
      cols: ['App', 'Plattformen', 'Preis und Lizenz', 'Wichtigster Unterschied'],
      rows: [['Exprism', 'Mac, Windows', 'Bezahlt, Lizenz nicht genannt', 'Notizen, Video und Veröffentlichung in einer App'], ['Weesper Transcribe', 'Mac', 'Freemium, Closed Source', 'Transkripte und Untertitel aus Dateien'], ['Khoj', 'Mac, Windows, Linux, Web', 'Gratis, AGPL 3.0', 'Selbst hostbarer Dokumenten-Chat'], ['Rowboat', 'Mac, Windows, Linux, iPhone, Web', 'Gratis, Apache-2.0', 'Notiz-Graph in Markdown']],
      note: 'Funktionen und Preise Dritter ändern sich; prüfen Sie jedes Projekt vor der Entscheidung.',
    },
    faq: {
      title: 'FAQ',
      faqs: [
        ['Funktioniert Exprism ohne Internetverbindung?', 'Laut Anbieter funktionieren Notizen, Medien, Schnitt und KI-Analyse ohne Netz. Veröffentlichen und Updates nicht.'],
        ['Brauche ich Ollama?', 'Die Seite sagt, Exprism stütze sich für offene Modelle auf eine lokale Engine, und nennt Ollama als Beispiel. Welche anderen Engines funktionieren, steht dort nicht.'],
        ['Ist Exprism Open Source?', 'Keine gelesene Seite nennt eine Lizenz oder verlinkt ein Quellcode-Repository; behandeln Sie es daher als Closed Source, bis der Entwickler etwas anderes sagt.'],
        ['Gibt es eine Linux- oder Handy-Version?', 'Die Seite „Über“ nennt nur macOS und Windows, im Early Access.'],
      ],
    },
    verdict: {
      title: 'Fazit',
      content: [
        'Exprism wirkt interessant, wenn Sie Videos oder Podcasts machen und Notizen, Transkription und Schnitt in einer App mit KI wünschen, die auf Ihrem Rechner bleibt. Die Offline-Zusage ist nützlich, und der Entwickler ist klar benannt.',
        'Die Vorbehalte: Es ist nur eine Version aufgeführt, und sie stammt vom 1. September 2026; Lizenz und Quellcode sind nicht genannt, auf den gelesenen Seiten fand sich kein Gratisplan, und nichts davon wurde getestet. Wenn Open Source wichtiger ist, sehen Sie sich die Alternativen an.',
      ],
    },
    sources: {
      title: 'Quellen',
      items: [
        '[exprism.app](https://exprism.app/en/): Produktbeschreibung und Einführungsangebot.',
        '[Local AI](https://exprism.app/en/features/local-ai/): wie die KI läuft, was gesendet wird und was offline geht.',
        '[Über Exprism](https://exprism.app/en/about/exprism/): Herausgeber, Land, Plattformen und Preis.',
        '[Changelog](https://exprism.app/en/changelog/) und [rechtliche Hinweise](https://exprism.app/mentions-legales.html): Version, Datum und Datenschutztext der Website.',
      ],
    },
    related: {
      title: 'Weiterlesen',
      items: [
        ['rowboat-review', 'Rowboat', 'ein Open-Source-KI-Kollege mit Markdown-Gedächtnis.'],
        ['weesper-transcribe-review', 'Weesper Transcribe', 'eine Mac-App für lokale Transkripte und Untertitel.'],
        ['khoj-ai-second-brain-review', 'Khoj', 'ein selbst hostbares zweites Gehirn.'],
      ],
      last: 'weitere lokale KI-Werkzeuge.',
    },
  },
  fr: {
    title: 'Test d’Exprism : espace de création avec IA locale pour Mac et Windows',
    seoTitle: 'Exprism : avis sur l’IA locale pour créateurs, prix, données',
    intro: 'Exprism est une application de bureau pour Mac et Windows, développée par le développeur indépendant français Maxime Berthet. Elle réunit notes, transcription, montage vidéo et publication sur les réseaux sociaux dans un seul flux, et fait tourner son IA sur votre machine via un moteur local comme Ollama. Cet avis présente ce que l’éditeur documente, ce qui quitte l’ordinateur et ce qui reste non vérifié.',
    metaDescription: 'Exprism réunit notes, transcription, montage vidéo et publication sur Mac et Windows avec une IA locale. Accès anticipé, 19 € par mois, et ce que dit l’éditeur des données.',
    twitterDescription: 'Avis sur Exprism : espace de création avec IA locale pour Mac et Windows. Sources publiques, non testé.',
    audience: 'Créateurs sur Mac ou Windows qui veulent notes, transcription et montage vidéo dans une seule application et savoir ce qui reste sur l’ordinateur.',
    readTime: '5 min de lecture',
    keywords: ['avis exprism', 'application exprism', 'exprism ia', 'espace de création ia locale', 'transcription locale mac windows', 'montage vidéo ia hors ligne'],
    lead: '**Aucune mise à jour n’est listée depuis le 1er septembre 2026 : vérifiez que le projet est toujours maintenu avant de vous y fier.** Exprism est un espace de création pour Mac et Windows qui réunit notes, transcription, montage vidéo et publication, avec une IA qui tourne en local via un moteur comme Ollama. C’est un outil hybride : un service d’IA externe est un choix explicite, et la publication demande Internet. Cet avis couvre la version 0.1.39 du 1er septembre 2026 ; l’application n’a pas été testée.',
    qa: {
      q: 'Exprism vaut-il le coup si vous voulez une IA qui reste sur votre ordinateur ?',
      a: 'Il mérite un coup d’œil si vous voulez une application de création et acceptez un produit en accès anticipé d’un seul développeur. Selon l’éditeur, résumés, tri et transcription fonctionnent hors ligne et il n’envoie ni vos notes, ni vos médias, ni vos transcriptions.',
      b: ['Installez d’abord un moteur local comme Ollama ; selon l’éditeur, Exprism s’appuie sur l’un d’eux pour les modèles ouverts.', 'Laissez le service d’IA externe désactivé si rien ne doit quitter l’ordinateur.', 'Vérifiez dans les réglages l’interrupteur des compteurs d’usage anonymes.'],
    },
    toc: ['Réponse rapide', 'Obtenir l’application', 'En bref', 'De quoi il s’agit', 'Prix', 'Données locales et cloud', 'Alternatives', 'FAQ', 'Verdict', 'Sources', 'À lire aussi'],
    tldr: {
      title: 'Points clés',
      one: 'Exprism est une application Mac et Windows qui réunit notes, transcription, montage vidéo et publication, avec une IA qui tourne sur votre propre machine.',
      plain: 'Selon l’éditeur, vos notes, médias et transcriptions ne sont pas envoyés ; la publication sur les réseaux sociaux demande une connexion.',
      items: [
        'Mise à jour : la dernière version listée est la 0.1.39 du 1er septembre 2026 ; aucune plus récente n’a été trouvée.',
        'Prix : abonnement, offre de lancement à 19 € par mois, garantie à vie ; accès anticipé.',
        'IA locale : via un moteur local comme Ollama, aussi hors ligne ; l’IA externe est facultative.',
        'Code : les pages lues n’indiquent ni licence ni dépôt de code source.',
        'Plateformes : macOS et Windows.',
        'Les notes sont des fichiers ordinaires et, selon l’éditeur, l’application ne les chiffre pas.',
      ],
    },
    getIt: {
      title: 'Obtenir l’application',
      content: ['**Exprism est une application de bureau pour Mac et Windows en accès anticipé ; les pages lues ne montrent ni lien de téléchargement ni nom de fichier.**'],
      colItem: 'Élément', colLink: 'Lien',
      rows: [['Site web', '[exprism.app](https://exprism.app/en/)'], ['Page sur l’IA locale', '[Local AI](https://exprism.app/en/features/local-ai/)'], ['Journal des modifications', '[Changelog](https://exprism.app/en/changelog/)'], ['Mentions légales et confidentialité', '[mentions-legales](https://exprism.app/mentions-legales.html)']],
      note: 'Accès anticipé : le site indique comment obtenir l’application.',
    },
    glance: {
      title: 'En bref', colAttr: 'Caractéristique',
      rows: [['Version', '0.1.39 (dernière listée)'], ['Dernière mise à jour', '1er septembre 2026 (changelog)'], ['Où elle tourne', 'Application de bureau ; IA locale, cloud facultatif'], ['Modèles locaux', 'Oui, via un moteur comme Ollama'], ['Hors ligne', 'Notes, médias, montage, analyse IA'], ['Publication', 'TikTok, Instagram, YouTube, LinkedIn, X, Facebook'], ['Prix', '19 € par mois (offre de lancement)'], ['Licence', 'Non indiquée']],
    },
    whatIs: {
      title: 'De quoi il s’agit',
      content: [
        '**Exprism place dans une seule application les étapes de la création de contenu : gestion des connaissances, notes, transcription, montage vidéo et publication.** L’éditeur la décrit comme une application de bureau française, développée depuis 2026 par une seule personne.',
        'Les fonctions d’IA résument des médias, trient des tâches, proposent des titres et transcrivent. Selon la page sur l’IA locale, elles tournent sur votre machine via un moteur local pour modèles ouverts, Ollama étant cité en exemple. LM Studio n’apparaît pas sur les pages lues.',
        'PromptQuorum n’a pas installé l’application et ne note donc ni la qualité de l’IA ni sa vitesse. Le journal des modifications ne montre qu’une version : l’application est jeune.',
      ],
    },
    pricing: {
      title: 'Prix',
      content: [
        '**Exprism est un abonnement ; la page « À propos » indique une offre de lancement à 19 € par mois, garantie à vie pour ceux qui la prennent.** Le produit est indiqué en accès anticipé.',
        'Nous n’avons trouvé ni formule gratuite, ni essai, ni prix annuel sur les pages lues. Le prix est en euros, comme l’indique l’éditeur ; l’offre actuelle et la TVA figurent sur le site.',
      ],
    },
    privacy: {
      title: 'Données locales et cloud',
      content: ['**La page sur l’IA locale indique qu’Exprism n’envoie pas vos notes, médias ni transcriptions, et cite quelques échanges avec exprism.app.** PromptQuorum ne l’a pas vérifié par capture réseau. Les points suivants viennent des pages de l’éditeur :'],
      items: [
        'Échanges techniques avec exprism.app : vérification de licence, mises à jour signées, compteurs d’usage anonymes (désactivables dans les réglages) et rapports d’erreurs techniques.',
        'Un service d’IA externe peut être configuré, par choix explicite ; son fournisseur traite alors ce que vous lui envoyez.',
        'La publication sur TikTok, Instagram, YouTube, LinkedIn, X et Facebook envoie le contenu en ligne.',
        'Les notes sont des fichiers ordinaires ; selon la page, Exprism ne les chiffre pas sur le disque.',
        'Les mentions légales du 2 août 2026 portent sur le site et le formulaire de liste d’attente (nom, e-mail, métier facultatif, date, type de navigateur) ; elles indiquent qu’aucune adresse IP n’est stockée et qu’aucun cookie publicitaire ni outil de suivi n’est utilisé.',
      ],
    },
    vs: {
      title: 'Alternatives',
      content: ['Trois autres outils de l’annuaire pour les notes ou la transcription forment la comparaison naturelle.'],
      cols: ['Application', 'Plateformes', 'Prix et licence', 'Différence principale'],
      rows: [['Exprism', 'Mac, Windows', 'Payant, licence non indiquée', 'Notes, vidéo et publication en une application'], ['Weesper Transcribe', 'Mac', 'Freemium, code fermé', 'Transcriptions et sous-titres à partir de fichiers'], ['Khoj', 'Mac, Windows, Linux, web', 'Gratuit, AGPL 3.0', 'Chat sur documents auto-hébergeable'], ['Rowboat', 'Mac, Windows, Linux, iPhone, web', 'Gratuit, Apache-2.0', 'Graphe de notes en Markdown']],
      note: 'Les fonctions et prix des tiers changent ; vérifiez chaque projet avant de décider.',
    },
    faq: {
      title: 'FAQ',
      faqs: [
        ['Exprism fonctionne-t-il sans connexion Internet ?', 'Selon l’éditeur, notes, médias, montage et analyse IA fonctionnent sans réseau. La publication et les mises à jour, non.'],
        ['Faut-il Ollama ?', 'La page indique qu’Exprism s’appuie sur un moteur local pour les modèles ouverts et cite Ollama en exemple. Elle ne précise pas quels autres moteurs fonctionnent.'],
        ['Exprism est-il open source ?', 'Aucune page lue n’indique de licence ni ne renvoie à un dépôt de code ; considérez-le comme fermé tant que le développeur ne dit pas le contraire.'],
        ['Existe-t-il une version Linux ou mobile ?', 'La page « À propos » ne cite que macOS et Windows, en accès anticipé.'],
      ],
    },
    verdict: {
      title: 'Verdict',
      content: [
        'Exprism semble intéressant si vous réalisez des vidéos ou des podcasts et voulez notes, transcription et montage dans une application dont l’IA reste sur votre machine. La promesse du hors ligne est utile, et le développeur est clairement identifié.',
        'Les réserves : une seule version est listée et elle date du 1er septembre 2026, la licence et le code source ne sont pas indiqués, aucune formule gratuite n’apparaît sur les pages lues et rien n’a été testé. Si l’open source compte davantage pour vous, regardez les alternatives.',
      ],
    },
    sources: {
      title: 'Sources',
      items: [
        '[exprism.app](https://exprism.app/en/) : description du produit et offre de lancement.',
        '[Local AI](https://exprism.app/en/features/local-ai/) : fonctionnement de l’IA, données envoyées et fonctions hors ligne.',
        '[À propos d’Exprism](https://exprism.app/en/about/exprism/) : éditeur, pays, plateformes et prix.',
        '[Changelog](https://exprism.app/en/changelog/) et [mentions légales](https://exprism.app/mentions-legales.html) : version, date et texte de confidentialité du site.',
      ],
    },
    related: {
      title: 'À lire aussi',
      items: [
        ['rowboat-review', 'Rowboat', 'un collègue IA open source avec une mémoire en Markdown.'],
        ['weesper-transcribe-review', 'Weesper Transcribe', 'une application Mac pour transcriptions et sous-titres en local.'],
        ['khoj-ai-second-brain-review', 'Khoj', 'un second cerveau auto-hébergeable.'],
      ],
      last: 'd’autres outils d’IA locale.',
    },
  },
  es: {
    title: 'Reseña de Exprism: espacio para creadores con IA local en Mac y Windows',
    seoTitle: 'Exprism, reseña: IA local para creadores, precio y datos',
    intro: 'Exprism es una app de escritorio para Mac y Windows del desarrollador francés independiente Maxime Berthet. Reúne notas, transcripción, edición de vídeo y publicación en redes sociales en un solo flujo, y ejecuta su IA en tu propio equipo mediante un motor local como Ollama. Esta reseña recoge lo que documenta la empresa, lo que sale del ordenador y lo que sigue sin verificar.',
    metaDescription: 'Exprism une notas, transcripción, edición de vídeo y publicación en Mac y Windows con IA local. Acceso anticipado, 19 € al mes y lo que dice la empresa sobre los datos.',
    twitterDescription: 'Reseña de Exprism: espacio para creadores con IA local en Mac y Windows. Fuentes públicas, sin prueba propia.',
    audience: 'Creadores en Mac o Windows que quieren notas, transcripción y edición de vídeo en una sola app y saber qué se queda en el equipo.',
    readTime: '5 min de lectura',
    keywords: ['reseña exprism', 'app exprism', 'exprism ia', 'espacio creadores ia local', 'transcripción local mac windows', 'edición de vídeo ia sin conexión'],
    lead: '**No consta ninguna actualización desde el 1 de septiembre de 2026; comprueba si el proyecto sigue mantenido antes de depender de él.** Exprism es un espacio para creadores en Mac y Windows que une notas, transcripción, edición de vídeo y publicación, con una IA que se ejecuta en local mediante un motor como Ollama. Es una herramienta híbrida: un servicio de IA externo es una opción explícita y publicar requiere internet. Esta reseña cubre la versión 0.1.39 del 1 de septiembre de 2026 y no se probó en la práctica.',
    qa: {
      q: '¿Merece la pena probar Exprism si quieres que la IA se quede en tu equipo?',
      a: 'Merece un vistazo si quieres una app para creadores y aceptas un producto en acceso anticipado de un solo desarrollador. Según la empresa, los resúmenes, la clasificación y la transcripción funcionan sin conexión y no envía tus notas, medios ni transcripciones.',
      b: ['Instala antes un motor local como Ollama; según la empresa, Exprism depende de uno para los modelos abiertos.', 'Deja desactivado el servicio de IA externo si nada debe salir del equipo.', 'Revisa en los ajustes el interruptor de los contadores de uso anónimos.'],
    },
    toc: ['Respuesta rápida', 'Conseguir la app', 'De un vistazo', 'Qué es', 'Precio', 'Datos locales y en la nube', 'Alternativas', 'FAQ', 'Veredicto', 'Fuentes', 'Lecturas relacionadas'],
    tldr: {
      title: 'Puntos clave',
      one: 'Exprism es una app para Mac y Windows que une notas, transcripción, edición de vídeo y publicación, con una IA que se ejecuta en tu propio equipo.',
      plain: 'Según la empresa, tus notas, medios y transcripciones no se envían a ninguna parte; publicar en redes sociales requiere conexión.',
      items: [
        'Actualización: la última versión que consta es la 0.1.39 del 1 de septiembre de 2026; no se encontró otra más reciente.',
        'Precio: suscripción, oferta de lanzamiento de 19 € al mes, fijada de por vida; acceso anticipado.',
        'IA local: mediante un motor local como Ollama, también sin conexión; la IA externa es opcional.',
        'Código: las páginas leídas no indican licencia ni repositorio de código fuente.',
        'Plataformas: macOS y Windows.',
        'Las notas son archivos normales y, según la empresa, la app no los cifra.',
      ],
    },
    getIt: {
      title: 'Conseguir la app',
      content: ['**Exprism es una app de escritorio para Mac y Windows en acceso anticipado; las páginas leídas no muestran enlace de descarga ni nombres de archivo.**'],
      colItem: 'Elemento', colLink: 'Enlace',
      rows: [['Sitio web', '[exprism.app](https://exprism.app/en/)'], ['Página de IA local', '[Local AI](https://exprism.app/en/features/local-ai/)'], ['Registro de cambios', '[Changelog](https://exprism.app/en/changelog/)'], ['Aviso legal y privacidad', '[mentions-legales](https://exprism.app/mentions-legales.html)']],
      note: 'Acceso anticipado: el sitio web explica cómo conseguir la app. El aviso legal está en francés.',
    },
    glance: {
      title: 'De un vistazo', colAttr: 'Atributo',
      rows: [['Versión', '0.1.39 (la última que consta)'], ['Última actualización', '1 de septiembre de 2026 (changelog)'], ['Dónde se ejecuta', 'App de escritorio; IA local, nube opcional'], ['Modelos locales', 'Sí, mediante un motor como Ollama'], ['Sin conexión', 'Notas, medios, edición, análisis con IA'], ['Publicación', 'TikTok, Instagram, YouTube, LinkedIn, X, Facebook'], ['Precio', '19 € al mes (oferta de lanzamiento)'], ['Licencia', 'No indicada']],
    },
    whatIs: {
      title: 'Qué es',
      content: [
        '**Exprism reúne en una app los pasos de crear contenido: gestión del conocimiento, notas, transcripción, edición de vídeo y publicación.** La empresa la describe como una aplicación de escritorio francesa, desarrollada desde 2026 por una sola persona.',
        'Las funciones de IA resumen medios, clasifican tareas, sugieren títulos y transcriben. Según la página de IA local, se ejecutan en tu equipo mediante un motor local para modelos abiertos, con Ollama como ejemplo. LM Studio no aparece en las páginas leídas.',
        'PromptQuorum no instaló la app, así que no valora la calidad de la IA ni su velocidad. El registro de cambios muestra una sola versión: la app es joven.',
      ],
    },
    pricing: {
      title: 'Precio',
      content: [
        '**Exprism es una suscripción; la página «Acerca de» da una oferta de lanzamiento de 19 € al mes, fijada de por vida para quien la contrate.** El producto figura como acceso anticipado.',
        'No encontramos plan gratuito, prueba ni precio anual en las páginas leídas. El precio está en euros, como indica la empresa; la oferta vigente y el IVA constan en el sitio web.',
      ],
    },
    privacy: {
      title: 'Datos locales y en la nube',
      content: ['**La página de IA local dice que Exprism no envía tus notas, medios ni transcripciones, y enumera algunos intercambios con exprism.app.** PromptQuorum no lo comprobó con una captura de red. Los puntos siguientes proceden de las páginas de la empresa:'],
      items: [
        'Intercambios técnicos con exprism.app: comprobación de licencia, actualizaciones firmadas, contadores de uso anónimos (se pueden desactivar en los ajustes) e informes técnicos de errores.',
        'Se puede configurar un servicio de IA externo como opción explícita; su proveedor trata entonces lo que le envías.',
        'Publicar en TikTok, Instagram, YouTube, LinkedIn, X y Facebook envía el contenido a internet.',
        'Las notas son archivos normales; según la página, Exprism no los cifra en el disco.',
        'El aviso legal francés del 2 de agosto de 2026 abarca el sitio web y el formulario de lista de espera (nombre, correo, profesión opcional, fecha, tipo de navegador); dice que no se guarda ninguna dirección IP y que no se usan cookies publicitarias ni herramientas de seguimiento.',
      ],
    },
    vs: {
      title: 'Alternativas',
      content: ['Otras tres herramientas del directorio para notas o transcripción son la comparación natural.'],
      cols: ['App', 'Plataformas', 'Precio y licencia', 'Diferencia clave'],
      rows: [['Exprism', 'Mac, Windows', 'De pago, licencia no indicada', 'Notas, vídeo y publicación en una app'], ['Weesper Transcribe', 'Mac', 'Freemium, código cerrado', 'Transcripciones y subtítulos desde archivos'], ['Khoj', 'Mac, Windows, Linux, web', 'Gratis, AGPL 3.0', 'Chat con documentos autoalojable'], ['Rowboat', 'Mac, Windows, Linux, iPhone, web', 'Gratis, Apache-2.0', 'Grafo de notas en Markdown']],
      note: 'Las funciones y los precios de terceros cambian; revisa cada proyecto antes de decidir.',
    },
    faq: {
      title: 'FAQ',
      faqs: [
        ['¿Funciona Exprism sin conexión a internet?', 'Según la empresa, las notas, los medios, la edición y el análisis con IA funcionan sin red. Publicar y actualizar, no.'],
        ['¿Necesito Ollama?', 'La página dice que Exprism depende de un motor local para los modelos abiertos y cita Ollama como ejemplo. No indica qué otros motores funcionan.'],
        ['¿Es Exprism de código abierto?', 'Ninguna página leída indica una licencia ni enlaza un repositorio de código; trátalo como código cerrado mientras el desarrollador no diga otra cosa.'],
        ['¿Hay versión para Linux o móvil?', 'La página «Acerca de» solo menciona macOS y Windows, en acceso anticipado.'],
      ],
    },
    verdict: {
      title: 'Veredicto',
      content: [
        'Exprism resulta interesante si haces vídeos o pódcast y quieres notas, transcripción y edición en una app con IA que se queda en tu equipo. La promesa de funcionar sin conexión es útil y el desarrollador está claramente identificado.',
        'Las reservas: solo consta una versión y es del 1 de septiembre de 2026, no se indican la licencia ni el código fuente, en las páginas leídas no figura un plan gratuito y nada de esto se probó. Si el código abierto te importa más, mira las alternativas.',
      ],
    },
    sources: {
      title: 'Fuentes',
      items: [
        '[exprism.app](https://exprism.app/en/): descripción del producto y oferta de lanzamiento.',
        '[Local AI](https://exprism.app/en/features/local-ai/): cómo se ejecuta la IA, qué se envía y qué funciona sin conexión.',
        '[Acerca de Exprism](https://exprism.app/en/about/exprism/): editor, país, plataformas y precio.',
        '[Changelog](https://exprism.app/en/changelog/) y [aviso legal](https://exprism.app/mentions-legales.html): versión, fecha y texto de privacidad del sitio.',
      ],
    },
    related: {
      title: 'Lecturas relacionadas',
      items: [
        ['rowboat-review', 'Rowboat', 'un compañero de IA de código abierto con memoria en Markdown.'],
        ['weesper-transcribe-review', 'Weesper Transcribe', 'una app para Mac de transcripciones y subtítulos locales.'],
        ['khoj-ai-second-brain-review', 'Khoj', 'un segundo cerebro autoalojable.'],
      ],
      last: 'más herramientas de IA local.',
    },
  },
  pt: {
    title: 'Análise do Exprism: espaço para criadores com IA local no Mac e no Windows',
    seoTitle: 'Exprism, análise: IA local para criadores, preço e dados',
    intro: 'O Exprism é um aplicativo de desktop para Mac e Windows do desenvolvedor francês independente Maxime Berthet. Ele reúne notas, transcrição, edição de vídeo e publicação em redes sociais em um só fluxo e executa a IA no seu próprio computador por meio de um mecanismo local como o Ollama. Esta análise mostra o que a empresa documenta, o que sai do computador e o que continua sem verificação.',
    metaDescription: 'O Exprism une notas, transcrição, edição de vídeo e publicação no Mac e no Windows com IA local. Acesso antecipado, 19 € por mês e o que a empresa diz sobre dados.',
    twitterDescription: 'Análise do Exprism: espaço para criadores com IA local no Mac e no Windows. Fontes públicas, sem teste próprio.',
    audience: 'Criadores no Mac ou no Windows que querem notas, transcrição e edição de vídeo em um só aplicativo e saber o que fica no computador.',
    readTime: '5 min de leitura',
    keywords: ['análise exprism', 'app exprism', 'exprism ia', 'espaço criadores ia local', 'transcrição local mac windows', 'edição de vídeo ia offline'],
    lead: '**Nenhuma atualização consta desde 1º de setembro de 2026; confira se o projeto ainda é mantido antes de depender dele.** O Exprism é um espaço para criadores no Mac e no Windows que une notas, transcrição, edição de vídeo e publicação, com IA que roda localmente por um mecanismo como o Ollama. É uma ferramenta híbrida: um serviço de IA externo é uma escolha explícita, e publicar exige internet. Esta análise cobre a versão 0.1.39 de 1º de setembro de 2026 e não foi testada na prática.',
    qa: {
      q: 'Vale testar o Exprism se você quer que a IA fique no seu computador?',
      a: 'Vale uma olhada se você quer um aplicativo para criadores e aceita um produto em acesso antecipado de um único desenvolvedor. Segundo a empresa, resumos, organização e transcrição funcionam offline e ela não envia suas notas, mídias nem transcrições.',
      b: ['Instale antes um mecanismo local como o Ollama; segundo a empresa, o Exprism depende de um para modelos abertos.', 'Deixe o serviço de IA externo desligado se nada deve sair do computador.', 'Confira nas configurações a chave dos contadores de uso anônimos.'],
    },
    toc: ['Resposta rápida', 'Obter o app', 'Em resumo', 'O que é', 'Preço', 'Dados locais e na nuvem', 'Alternativas', 'FAQ', 'Veredito', 'Fontes', 'Leitura relacionada'],
    tldr: {
      title: 'Pontos principais',
      one: 'O Exprism é um app para Mac e Windows que une notas, transcrição, edição de vídeo e publicação, com IA que roda no seu próprio computador.',
      plain: 'Segundo a empresa, suas notas, mídias e transcrições não são enviadas; publicar em redes sociais exige conexão.',
      items: [
        'Atualização: a última versão listada é a 0.1.39 de 1º de setembro de 2026; nenhuma mais recente foi encontrada.',
        'Preço: assinatura, oferta de lançamento de 19 € por mês, fixada para sempre; acesso antecipado.',
        'IA local: por um mecanismo local como o Ollama, também offline; a IA externa é opcional.',
        'Código: as páginas lidas não indicam licença nem repositório de código-fonte.',
        'Plataformas: macOS e Windows.',
        'As notas são arquivos comuns e, segundo a empresa, o app não as criptografa.',
      ],
    },
    getIt: {
      title: 'Obter o app',
      content: ['**O Exprism é um app de desktop para Mac e Windows em acesso antecipado; as páginas lidas não mostram link de download nem nomes de arquivo.**'],
      colItem: 'Item', colLink: 'Link',
      rows: [['Site', '[exprism.app](https://exprism.app/en/)'], ['Página de IA local', '[Local AI](https://exprism.app/en/features/local-ai/)'], ['Registro de mudanças', '[Changelog](https://exprism.app/en/changelog/)'], ['Aviso legal e privacidade', '[mentions-legales](https://exprism.app/mentions-legales.html)']],
      note: 'Acesso antecipado: o site explica como obter o app. O aviso legal está em francês.',
    },
    glance: {
      title: 'Em resumo', colAttr: 'Atributo',
      rows: [['Versão', '0.1.39 (a última listada)'], ['Última atualização', '1º de setembro de 2026 (changelog)'], ['Onde roda', 'App de desktop; IA local, nuvem opcional'], ['Modelos locais', 'Sim, por um mecanismo como o Ollama'], ['Offline', 'Notas, mídias, edição, análise por IA'], ['Publicação', 'TikTok, Instagram, YouTube, LinkedIn, X, Facebook'], ['Preço', '19 € por mês (oferta de lançamento)'], ['Licença', 'Não informada']],
    },
    whatIs: {
      title: 'O que é',
      content: [
        '**O Exprism reúne em um app as etapas de criar conteúdo: gestão de conhecimento, notas, transcrição, edição de vídeo e publicação.** A empresa o descreve como um aplicativo de desktop francês, desenvolvido desde 2026 por uma única pessoa.',
        'Os recursos de IA resumem mídias, organizam tarefas, sugerem títulos e transcrevem. Segundo a página de IA local, eles rodam no seu computador por um mecanismo local para modelos abertos, com o Ollama citado como exemplo. O LM Studio não aparece nas páginas lidas.',
        'A PromptQuorum não instalou o app, então não avalia a qualidade da IA nem a velocidade. O registro de mudanças mostra uma única versão: o app é novo.',
      ],
    },
    pricing: {
      title: 'Preço',
      content: [
        '**O Exprism é uma assinatura; a página «Sobre» informa uma oferta de lançamento de 19 € por mês, fixada para sempre para quem a contratar.** O produto aparece como acesso antecipado.',
        'Não encontramos plano gratuito, teste nem preço anual nas páginas lidas. O preço está em euros, como informado pela empresa; a oferta atual e os impostos constam no site.',
      ],
    },
    privacy: {
      title: 'Dados locais e na nuvem',
      content: ['**A página de IA local diz que o Exprism não envia suas notas, mídias nem transcrições e lista algumas trocas com exprism.app.** A PromptQuorum não verificou isso com captura de rede. Os pontos a seguir vêm das páginas da empresa:'],
      items: [
        'Trocas técnicas com exprism.app: verificação de licença, atualizações assinadas, contadores de uso anônimos (podem ser desligados nas configurações) e relatórios técnicos de erro.',
        'Um serviço de IA externo pode ser configurado como escolha explícita; o provedor dele passa então a tratar o que você envia.',
        'Publicar em TikTok, Instagram, YouTube, LinkedIn, X e Facebook envia o conteúdo para a internet.',
        'As notas são arquivos comuns; segundo a página, o Exprism não as criptografa no disco.',
        'O aviso legal francês de 2 de agosto de 2026 trata do site e do formulário da lista de espera (nome, e-mail, profissão opcional, data, tipo de navegador); diz que nenhum endereço IP é guardado e que não há cookies de publicidade nem ferramentas de rastreamento.',
      ],
    },
    vs: {
      title: 'Alternativas',
      content: ['Três outras ferramentas do diretório para notas ou transcrição são a comparação natural.'],
      cols: ['App', 'Plataformas', 'Preço e licença', 'Diferença principal'],
      rows: [['Exprism', 'Mac, Windows', 'Pago, licença não informada', 'Notas, vídeo e publicação em um app'], ['Weesper Transcribe', 'Mac', 'Freemium, código fechado', 'Transcrições e legendas a partir de arquivos'], ['Khoj', 'Mac, Windows, Linux, web', 'Grátis, AGPL 3.0', 'Chat com documentos auto-hospedável'], ['Rowboat', 'Mac, Windows, Linux, iPhone, web', 'Grátis, Apache-2.0', 'Grafo de notas em Markdown']],
      note: 'Recursos e preços de terceiros mudam; confira cada projeto antes de decidir.',
    },
    faq: {
      title: 'FAQ',
      faqs: [
        ['O Exprism funciona sem conexão com a internet?', 'Segundo a empresa, notas, mídias, edição e análise por IA funcionam sem rede. Publicar e atualizar, não.'],
        ['Preciso do Ollama?', 'A página diz que o Exprism depende de um mecanismo local para modelos abertos e cita o Ollama como exemplo. Ela não informa quais outros mecanismos funcionam.'],
        ['O Exprism é de código aberto?', 'Nenhuma página lida indica licença nem liga a um repositório de código; trate-o como código fechado até o desenvolvedor dizer outra coisa.'],
        ['Existe versão para Linux ou celular?', 'A página «Sobre» cita apenas macOS e Windows, em acesso antecipado.'],
      ],
    },
    verdict: {
      title: 'Veredito',
      content: [
        'O Exprism parece interessante se você faz vídeos ou podcasts e quer notas, transcrição e edição em um app com IA que fica no seu computador. A promessa de funcionar offline é útil, e o desenvolvedor está claramente identificado.',
        'As ressalvas: só uma versão está listada e ela é de 1º de setembro de 2026, licença e código-fonte não são informados, nas páginas lidas não consta plano gratuito e nada disso foi testado. Se o código aberto pesa mais para você, veja as alternativas.',
      ],
    },
    sources: {
      title: 'Fontes',
      items: [
        '[exprism.app](https://exprism.app/en/): descrição do produto e oferta de lançamento.',
        '[Local AI](https://exprism.app/en/features/local-ai/): como a IA roda, o que é enviado e o que funciona offline.',
        '[Sobre o Exprism](https://exprism.app/en/about/exprism/): editor, país, plataformas e preço.',
        '[Changelog](https://exprism.app/en/changelog/) e [aviso legal](https://exprism.app/mentions-legales.html): versão, data e texto de privacidade do site.',
      ],
    },
    related: {
      title: 'Leitura relacionada',
      items: [
        ['rowboat-review', 'Rowboat', 'um colega de IA de código aberto com memória em Markdown.'],
        ['weesper-transcribe-review', 'Weesper Transcribe', 'um app para Mac de transcrições e legendas locais.'],
        ['khoj-ai-second-brain-review', 'Khoj', 'um segundo cérebro auto-hospedável.'],
      ],
      last: 'mais ferramentas de IA local.',
    },
  },
  ja: {
    title: 'Exprismレビュー：MacとWindows向けのローカルAI搭載クリエイター用ワークスペース',
    seoTitle: 'Exprismレビュー：ローカルAIの価格とデータの扱い',
    intro: 'Exprismは、フランスの個人開発者Maxime Berthet氏によるMac・Windows向けデスクトップアプリです。ノート、文字起こし、動画編集、SNSへの公開をひとつの流れにまとめ、AIはOllamaなどのローカルエンジンを通じて手元のマシンで動かします。このレビューでは、提供元が公開している内容、パソコンの外に出るデータ、未確認の点を整理します。',
    metaDescription: 'ExprismはMacとWindowsでノート、文字起こし、動画編集、公開をローカルAIで一つにまとめます。早期アクセス、月額19ユーロ、データの扱いを解説。',
    twitterDescription: 'Exprismのレビュー：MacとWindows向けのローカルAI搭載ワークスペース。公開情報に基づき、実機での検証はしていません。',
    audience: 'MacまたはWindowsで、ノート・文字起こし・動画編集を一つのアプリで使いたく、何が手元に残るのかを知りたいクリエイター。',
    readTime: '5分で読める',
    keywords: ['exprism レビュー', 'exprism アプリ', 'exprism ai', 'ローカルai クリエイター', 'ローカル 文字起こし mac windows', 'オフライン ai 動画編集'],
    lead: '**2026年9月1日以降の更新は確認できません。頼る前に、プロジェクトが今も保守されているかをご確認ください。** Exprismは、ノート、文字起こし、動画編集、公開をまとめたMac・Windows向けのクリエイター用ワークスペースで、AIはOllamaなどのエンジンでローカル実行されます。ハイブリッド型のツールで、外部AIサービスは明示的に選ぶ場合のみ、公開にはインターネットが必要です。このレビューは2026年9月1日のバージョン0.1.39が対象で、実機での検証は行っていません。',
    qa: {
      q: 'AIを手元のパソコンに留めたい場合、Exprismは試す価値がありますか？',
      a: 'クリエイター向けアプリを探していて、個人開発の早期アクセス製品を許容できるなら、見る価値があります。提供元によると、要約、整理、文字起こしはオフラインで動き、ノート、メディア、文字起こしは送信されません。',
      b: ['先にOllamaなどのローカルエンジンを入れてください。提供元によると、オープンモデルの実行にはエンジンが必要です。', '何も外部に出したくない場合は、外部AIサービスをオフのままにします。', '設定にある匿名の利用カウンターのスイッチを確認します。'],
    },
    toc: ['クイック回答', '入手方法', '概要', 'どんなアプリか', '料金', 'ローカルとクラウドのデータ', '代替アプリ', 'FAQ', '結論', '情報源', '関連記事'],
    tldr: {
      title: '重要ポイント',
      one: 'Exprismは、ノート、文字起こし、動画編集、公開をまとめ、AIを手元のマシンで動かすMac・Windows向けアプリです。',
      plain: '提供元によると、ノート、メディア、文字起こしは送信されません。SNSへの公開には接続が必要です。',
      items: [
        '更新：掲載されている最新版は2026年9月1日の0.1.39で、それより新しいものは見つかっていません。',
        '料金：サブスクリプション。月額19ユーロのローンチ価格が生涯固定。早期アクセス。',
        'ローカルAI：Ollamaなどのローカルエンジン経由で、オフラインでも動作。外部AIは任意です。',
        'コード：確認したページにライセンスもソースリポジトリの記載もありません。',
        '対応OS：macOSとWindows。',
        '提供元によると、ノートは通常のファイルで、アプリによる暗号化はありません。',
      ],
    },
    getIt: {
      title: '入手方法',
      content: ['**ExprismはMac・Windows向けのデスクトップアプリで早期アクセス中です。確認したページにはダウンロードリンクもファイル名もありません。**'],
      colItem: '項目', colLink: 'リンク',
      rows: [['公式サイト', '[exprism.app](https://exprism.app/en/)'], ['ローカルAIのページ', '[Local AI](https://exprism.app/en/features/local-ai/)'], ['変更履歴', '[Changelog](https://exprism.app/en/changelog/)'], ['法的表示とプライバシー', '[mentions-legales](https://exprism.app/mentions-legales.html)']],
      note: '早期アクセスのため、入手方法は公式サイトでご確認ください。法的表示のページはフランス語です。',
    },
    glance: {
      title: '概要', colAttr: '項目',
      rows: [['バージョン', '0.1.39（掲載中の最新版）'], ['最終更新', '2026年9月1日（変更履歴）'], ['動作場所', 'デスクトップアプリ。AIはローカル、クラウドは任意'], ['ローカルモデル', '対応（Ollamaなどのエンジン経由）'], ['オフライン', 'ノート、メディア、編集、AI分析'], ['公開先', 'TikTok、Instagram、YouTube、LinkedIn、X、Facebook'], ['料金', '月額19ユーロ（ローンチ価格）'], ['ライセンス', '記載なし']],
    },
    whatIs: {
      title: 'どんなアプリか',
      content: [
        '**Exprismは、ナレッジ管理、ノート、文字起こし、動画編集、公開というコンテンツ制作の工程を一つのアプリにまとめます。** 提供元は、2026年から一人で開発しているフランスのデスクトップアプリだと説明しています。',
        'AI機能は、メディアの要約、タスクの整理、タイトルの提案、文字起こしを行います。ローカルAIのページによると、オープンモデル向けのローカルエンジンを通じて手元のマシンで動き、例としてOllamaが挙げられています。LM Studioは確認したページに登場しません。',
        'PromptQuorumはアプリをインストールしていないため、AIの品質や速度は評価しません。変更履歴には1つのバージョンしかなく、アプリはまだ新しい段階です。',
      ],
    },
    pricing: {
      title: '料金',
      content: [
        '**Exprismはサブスクリプションで、「About」ページには月額19ユーロのローンチ価格が、利用した人には生涯固定と記載されています。** 製品は早期アクセスと表示されています。',
        '確認したページには無料プラン、トライアル、年額プランは見当たりませんでした。価格は提供元の表記どおりユーロです。現在の提供内容と税は公式サイトでご確認ください。',
      ],
    },
    privacy: {
      title: 'ローカルとクラウドのデータ',
      content: ['**ローカルAIのページは、Exprismがノート、メディア、文字起こしを送信しないと述べ、exprism.appとのいくつかの通信を挙げています。** PromptQuorumはネットワークキャプチャでは確認していません。以下は提供元のページの記載です。'],
      items: [
        'exprism.appとの技術的な通信：ライセンス確認、署名付きアップデート、匿名の利用カウンター（設定でオフにできます）、技術的なエラーレポート。',
        '外部AIサービスは明示的な選択として設定できます。その場合、送った内容はそのサービスの提供元が処理します。',
        'TikTok、Instagram、YouTube、LinkedIn、X、Facebookへの公開では、コンテンツがオンラインに送られます。',
        'ノートは通常のファイルで、ページによるとExprismはディスク上で暗号化しません。',
        '2026年8月2日付のフランス語の法的表示は、ウェブサイトと順番待ちフォーム（氏名、メール、任意の職業、日付、ブラウザの種類）が対象で、IPアドレスは保存されず、広告用Cookieや追跡ツールは使わないと記載しています。',
      ],
    },
    vs: {
      title: '代替アプリ',
      content: ['ノートや文字起こしを扱う、ディレクトリ内の他の3つのツールが自然な比較対象です。'],
      cols: ['アプリ', '対応OS', '料金とライセンス', '主な違い'],
      rows: [['Exprism', 'Mac、Windows', '有料、ライセンス記載なし', 'ノート、動画、公開を1つのアプリで'], ['Weesper Transcribe', 'Mac', 'フリーミアム、クローズドソース', 'ファイルから文字起こしと字幕'], ['Khoj', 'Mac、Windows、Linux、Web', '無料、AGPL 3.0', 'セルフホスト可能な文書チャット'], ['Rowboat', 'Mac、Windows、Linux、iPhone、Web', '無料、Apache-2.0', 'Markdownのノートグラフ']],
      note: '他社の機能や価格は変わります。決める前に各プロジェクトをご確認ください。',
    },
    faq: {
      title: 'FAQ',
      faqs: [
        ['Exprismはインターネットなしで使えますか？', '提供元によると、ノート、メディア、編集、AI分析はネットワークなしで動きます。公開とアップデートは動きません。'],
        ['Ollamaは必要ですか？', 'ページには、オープンモデルにはローカルエンジンを使うとあり、例としてOllamaが挙げられています。他にどのエンジンが使えるかは記載がありません。'],
        ['Exprismはオープンソースですか？', '確認したページにはライセンスもソースリポジトリへのリンクもないため、開発者が別途示すまではクローズドソースとして扱ってください。'],
        ['Linuxやスマートフォンのバージョンはありますか？', '「About」ページにはmacOSとWindowsのみ、早期アクセスと記載されています。'],
      ],
    },
    verdict: {
      title: '結論',
      content: [
        '動画やポッドキャストを作り、ノート、文字起こし、編集を、AIが手元に留まる一つのアプリで使いたい人には興味深い選択肢です。オフラインで動くという説明は有用で、開発者も明確です。',
        '留保点：掲載されているバージョンは1つで2026年9月1日のものです。ライセンスとソースの記載はなく、確認したページに無料プランの記載はなく、検証も行っていません。オープンソースを重視するなら代替アプリをご覧ください。',
      ],
    },
    sources: {
      title: '情報源',
      items: [
        '[exprism.app](https://exprism.app/en/)：製品の説明とローンチ価格。',
        '[Local AI](https://exprism.app/en/features/local-ai/)：AIの動作、送信されるデータ、オフラインで使える機能。',
        '[Exprismについて](https://exprism.app/en/about/exprism/)：発行者、国、対応OS、料金。',
        '[Changelog](https://exprism.app/en/changelog/)と[法的表示](https://exprism.app/mentions-legales.html)：バージョン、日付、サイトのプライバシー文。',
      ],
    },
    related: {
      title: '関連記事',
      items: [
        ['rowboat-review', 'Rowboat', 'Markdownの記憶を持つオープンソースのAI同僚。'],
        ['weesper-transcribe-review', 'Weesper Transcribe', 'ローカルで文字起こしと字幕を作るMacアプリ。'],
        ['khoj-ai-second-brain-review', 'Khoj', 'セルフホスト可能なセカンドブレイン。'],
      ],
      last: 'さらに多くのローカルAIツール。',
    },
  },
  zh: {
    title: 'Exprism 评测：面向 Mac 和 Windows 的本地 AI 创作者工作台',
    seoTitle: 'Exprism 评测：本地 AI 创作工具的价格与数据',
    intro: 'Exprism 是法国独立开发者 Maxime Berthet 开发的 Mac 和 Windows 桌面应用。它把笔记、转写、视频剪辑和社交平台发布放在同一个流程里，AI 通过 Ollama 等本地引擎在你自己的电脑上运行。本评测说明厂商公开了什么、哪些数据会离开电脑，以及哪些内容尚未验证。',
    metaDescription: 'Exprism 在 Mac 和 Windows 上用本地 AI 整合笔记、转写、视频剪辑与发布。抢先体验版，每月 19 欧元，并说明厂商对数据的表述。',
    twitterDescription: 'Exprism 评测：面向 Mac 和 Windows 的本地 AI 创作者工作台。基于公开资料，未实测。',
    audience: '使用 Mac 或 Windows、想在一个应用里完成笔记、转写和视频剪辑，并想知道哪些数据留在本机的创作者。',
    readTime: '5 分钟阅读',
    keywords: ['exprism 评测', 'exprism 应用', 'exprism ai', '本地 ai 创作者工作台', '本地转写 mac windows', '离线 ai 视频剪辑'],
    lead: '**自 2026 年 9 月 1 日起未见更新记录，使用前请先确认项目是否仍在维护。** Exprism 是面向 Mac 和 Windows 的创作者工作台，整合笔记、转写、视频剪辑和发布，AI 通过 Ollama 等引擎在本地运行。它是混合型工具：外部 AI 服务需要你主动选择，发布则需要联网。本评测针对 2026 年 9 月 1 日的 0.1.39 版本，未经实测。',
    qa: {
      q: '如果希望 AI 留在自己电脑上，Exprism 值得试吗？',
      a: '如果你想要一款创作者应用，并能接受单人开发的抢先体验版，值得一看。厂商称摘要、整理和转写可离线运行，且不会发送你的笔记、媒体或转写内容。',
      b: ['先安装 Ollama 等本地引擎；厂商称 Exprism 的开源模型依赖这类引擎。', '若不希望任何内容离开电脑，请保持外部 AI 服务关闭。', '在设置中查看匿名使用计数的开关。'],
    },
    toc: ['快速回答', '获取应用', '一览', '它是什么', '价格', '本地与云端数据', '替代方案', 'FAQ', '结论', '来源', '相关阅读'],
    tldr: {
      title: '核心要点',
      one: 'Exprism 是一款 Mac 和 Windows 应用，整合笔记、转写、视频剪辑和发布，AI 在你自己的电脑上运行。',
      plain: '厂商称不会发送你的笔记、媒体和转写内容；发布到社交平台需要联网。',
      items: [
        '更新：目前列出的最新版本是 2026 年 9 月 1 日的 0.1.39，未发现更新的版本。',
        '价格：订阅制，首发优惠为每月 19 欧元，终身锁定；抢先体验版。',
        '本地 AI：通过 Ollama 等本地引擎，也可离线使用；外部 AI 为可选项。',
        '代码：已查看的页面未说明许可证，也没有源码仓库。',
        '平台：macOS 和 Windows。',
        '厂商称笔记是普通文件，应用不会加密。',
      ],
    },
    getIt: {
      title: '获取应用',
      content: ['**Exprism 是面向 Mac 和 Windows 的桌面应用，处于抢先体验阶段；已查看的页面没有下载链接或文件名。**'],
      colItem: '项目', colLink: '链接',
      rows: [['官网', '[exprism.app](https://exprism.app/en/)'], ['本地 AI 页面', '[Local AI](https://exprism.app/en/features/local-ai/)'], ['更新日志', '[Changelog](https://exprism.app/en/changelog/)'], ['法律声明与隐私', '[mentions-legales](https://exprism.app/mentions-legales.html)']],
      note: '抢先体验阶段，获取方式请见官网。法律声明页面为法语。',
    },
    glance: {
      title: '一览', colAttr: '属性',
      rows: [['版本', '0.1.39（已列出的最新版）'], ['最近更新', '2026 年 9 月 1 日（更新日志）'], ['运行位置', '桌面应用；AI 本地，云端可选'], ['本地模型', '支持，通过 Ollama 等引擎'], ['离线', '笔记、媒体、剪辑、AI 分析'], ['发布平台', 'TikTok、Instagram、YouTube、LinkedIn、X、Facebook'], ['价格', '每月 19 欧元（首发优惠）'], ['许可证', '未说明']],
    },
    whatIs: {
      title: '它是什么',
      content: [
        '**Exprism 把内容创作的各个环节放进一个应用：知识管理、笔记、转写、视频剪辑和发布。** 厂商称它是一款法国桌面应用，自 2026 年起由一个人开发。',
        'AI 功能包括摘要媒体、整理任务、建议标题和转写。据本地 AI 页面，它们通过面向开源模型的本地引擎在你的电脑上运行，页面以 Ollama 为例。已查看的页面未提到 LM Studio。',
        'PromptQuorum 没有安装该应用，因此不评价 AI 的质量和速度。更新日志只有一个版本，说明应用还很新。',
      ],
    },
    pricing: {
      title: '价格',
      content: [
        '**Exprism 采用订阅制；“关于”页面给出每月 19 欧元的首发优惠，对选择该优惠的用户终身锁定。** 产品标注为抢先体验。',
        '已查看的页面未见免费方案、试用或年付价格。价格以厂商标注的欧元为准；当前优惠与税费请见官网。',
      ],
    },
    privacy: {
      title: '本地与云端数据',
      content: ['**本地 AI 页面称 Exprism 不会发送你的笔记、媒体和转写内容，并列出与 exprism.app 的少量通信。** PromptQuorum 未通过网络抓包验证。以下各点来自厂商页面：'],
      items: [
        '与 exprism.app 的技术通信：许可证校验、签名更新、匿名使用计数（可在设置中关闭）以及技术错误报告。',
        '可以主动配置外部 AI 服务；之后你发送的内容由该服务商处理。',
        '发布到 TikTok、Instagram、YouTube、LinkedIn、X 和 Facebook 会把内容发送到网上。',
        '笔记是普通文件；页面称 Exprism 不会在磁盘上加密它们。',
        '2026 年 8 月 2 日的法语法律声明涵盖网站和候补名单表单（姓名、邮箱、可选职业、日期、浏览器类型），称不存储 IP 地址，也不使用广告 Cookie 或跟踪工具。',
      ],
    },
    vs: {
      title: '替代方案',
      content: ['目录中另外三款涉及笔记或转写的工具是自然的对比对象。'],
      cols: ['应用', '平台', '价格与许可证', '主要区别'],
      rows: [['Exprism', 'Mac、Windows', '付费，许可证未说明', '笔记、视频和发布合一'], ['Weesper Transcribe', 'Mac', '免费增值，闭源', '从文件生成转写和字幕'], ['Khoj', 'Mac、Windows、Linux、网页', '免费，AGPL 3.0', '可自托管的文档对话'], ['Rowboat', 'Mac、Windows、Linux、iPhone、网页', '免费，Apache-2.0', 'Markdown 笔记图谱']],
      note: '第三方的功能和价格会变化；决定前请逐一核对。',
    },
    faq: {
      title: 'FAQ',
      faqs: [
        ['Exprism 不联网能用吗？', '厂商称笔记、媒体、剪辑和 AI 分析无需联网即可使用；发布和更新则需要联网。'],
        ['需要安装 Ollama 吗？', '页面称 Exprism 的开源模型依赖本地引擎，并以 Ollama 为例，但没有说明其他引擎是否可用。'],
        ['Exprism 是开源的吗？', '已查看的页面没有说明许可证，也没有链接源码仓库；在开发者另行说明前，请按闭源对待。'],
        ['有 Linux 或手机版本吗？', '“关于”页面只列出 macOS 和 Windows，且处于抢先体验阶段。'],
      ],
    },
    verdict: {
      title: '结论',
      content: [
        '如果你制作视频或播客，想在一个应用里完成笔记、转写和剪辑，并让 AI 留在自己电脑上，Exprism 值得关注。离线运行的说法很有用，开发者身份也很清楚。',
        '保留意见：目前只列出一个版本，日期是 2026 年 9 月 1 日；许可证和源码未说明，已查看的页面未见免费方案，也未经实测。如果你更看重开源，请看替代方案。',
      ],
    },
    sources: {
      title: '来源',
      items: [
        '[exprism.app](https://exprism.app/en/)：产品介绍与首发优惠。',
        '[Local AI](https://exprism.app/en/features/local-ai/)：AI 如何运行、发送哪些数据、哪些功能可离线使用。',
        '[关于 Exprism](https://exprism.app/en/about/exprism/)：发布者、国家、平台与价格。',
        '[Changelog](https://exprism.app/en/changelog/) 和[法律声明](https://exprism.app/mentions-legales.html)：版本、日期与网站隐私文本。',
      ],
    },
    related: {
      title: '相关阅读',
      items: [
        ['rowboat-review', 'Rowboat', '带 Markdown 记忆的开源 AI 同事。'],
        ['weesper-transcribe-review', 'Weesper Transcribe', '在本地生成转写和字幕的 Mac 应用。'],
        ['khoj-ai-second-brain-review', 'Khoj', '可自托管的第二大脑。'],
      ],
      last: '更多本地 AI 工具。',
    },
  },
  ar: {
    title: 'مراجعة Exprism: مساحة عمل للمبدعين بذكاء اصطناعي محلي على Mac وWindows',
    seoTitle: 'مراجعة Exprism: ذكاء محلي للمبدعين وسعره وبياناته',
    intro: 'Exprism تطبيق مكتبي لأجهزة Mac وWindows من المطوّر الفرنسي المستقل Maxime Berthet. يجمع الملاحظات والتفريغ النصي وتحرير الفيديو والنشر على الشبكات الاجتماعية في مسار واحد، ويشغّل الذكاء الاصطناعي على جهازك عبر محرك محلي مثل Ollama. تعرض هذه المراجعة ما توثّقه الشركة، وما يغادر الحاسوب، وما بقي دون تحقق.',
    metaDescription: 'يجمع Exprism الملاحظات والتفريغ النصي وتحرير الفيديو والنشر على Mac وWindows بذكاء اصطناعي محلي. وصول مبكر، 19 يورو شهريًا، وما تقوله الشركة عن البيانات.',
    twitterDescription: 'مراجعة Exprism: مساحة عمل للمبدعين بذكاء اصطناعي محلي على Mac وWindows. مصادر عامة ودون اختبار عملي.',
    audience: 'مبدعون على Mac أو Windows يريدون الملاحظات والتفريغ النصي وتحرير الفيديو في تطبيق واحد ويريدون معرفة ما يبقى على الحاسوب.',
    readTime: '5 دقائق للقراءة',
    keywords: ['مراجعة exprism', 'تطبيق exprism', 'exprism ai', 'ذكاء اصطناعي محلي للمبدعين', 'تفريغ نصي محلي mac windows', 'تحرير فيديو بالذكاء الاصطناعي دون اتصال'],
    lead: '**لا يُعرض أي تحديث منذ 1 سبتمبر 2026، فتحقق من أن المشروع ما زال قيد الصيانة قبل الاعتماد عليه.** Exprism مساحة عمل للمبدعين على Mac وWindows تجمع الملاحظات والتفريغ النصي وتحرير الفيديو والنشر، بذكاء اصطناعي يعمل محليًا عبر محرك مثل Ollama. وهو أداة هجينة: خدمة الذكاء الاصطناعي الخارجية خيار صريح، والنشر يتطلب الإنترنت. تغطي المراجعة الإصدار 0.1.39 بتاريخ 1 سبتمبر 2026 ولم يُختبر عمليًا.',
    qa: {
      q: 'هل يستحق Exprism التجربة إن أردت بقاء الذكاء الاصطناعي على حاسوبك؟',
      a: 'يستحق النظر إن أردت تطبيقًا للمبدعين وقبلت منتجًا في الوصول المبكر من مطوّر واحد. تقول الشركة إن التلخيص والفرز والتفريغ النصي تعمل دون اتصال، وإنها لا ترسل ملاحظاتك ولا وسائطك ولا تفريغاتك.',
      b: ['ثبّت أولًا محركًا محليًا مثل Ollama؛ تقول الشركة إن Exprism يعتمد على محرك للنماذج المفتوحة.', 'أبقِ خدمة الذكاء الاصطناعي الخارجية متوقفة إن كان يجب ألا يغادر شيء الحاسوب.', 'راجع في الإعدادات مفتاح عدّادات الاستخدام المجهولة.'],
    },
    toc: ['إجابة سريعة', 'الحصول على التطبيق', 'نظرة سريعة', 'ما هو التطبيق', 'السعر', 'البيانات المحلية والسحابية', 'البدائل', 'الأسئلة الشائعة', 'الخلاصة', 'المصادر', 'قراءات ذات صلة'],
    tldr: {
      title: 'النقاط الرئيسية',
      one: 'Exprism تطبيق لـ Mac وWindows يجمع الملاحظات والتفريغ النصي وتحرير الفيديو والنشر، بذكاء اصطناعي يعمل على جهازك.',
      plain: 'تقول الشركة إن ملاحظاتك ووسائطك وتفريغاتك لا تُرسل؛ أما النشر على الشبكات الاجتماعية فيتطلب اتصالًا.',
      items: [
        'التحديث: آخر إصدار معروض هو 0.1.39 بتاريخ 1 سبتمبر 2026، ولم يُعثر على إصدار أحدث.',
        'السعر: اشتراك، وعرض إطلاق بسعر 19 يورو شهريًا مثبّت مدى الحياة؛ وصول مبكر.',
        'ذكاء اصطناعي محلي: عبر محرك محلي مثل Ollama، وحتى دون اتصال؛ والذكاء الخارجي اختياري.',
        'الشيفرة: لا ترخيص ولا مستودع شيفرة مصدرية مذكور في الصفحات المقروءة.',
        'المنصات: macOS وWindows.',
        'الملاحظات ملفات عادية، وتقول الشركة إن التطبيق لا يشفّرها.',
      ],
    },
    getIt: {
      title: 'الحصول على التطبيق',
      content: ['**Exprism تطبيق مكتبي لـ Mac وWindows في مرحلة الوصول المبكر؛ ولا تُظهر الصفحات المقروءة رابط تنزيل ولا أسماء ملفات.**'],
      colItem: 'العنصر', colLink: 'الرابط',
      rows: [['الموقع', '[exprism.app](https://exprism.app/en/)'], ['صفحة الذكاء المحلي', '[Local AI](https://exprism.app/en/features/local-ai/)'], ['سجل التغييرات', '[Changelog](https://exprism.app/en/changelog/)'], ['الإشعارات القانونية والخصوصية', '[mentions-legales](https://exprism.app/mentions-legales.html)']],
      note: 'وصول مبكر: يوضح الموقع كيفية الحصول على التطبيق. صفحة الإشعارات القانونية بالفرنسية.',
    },
    glance: {
      title: 'نظرة سريعة', colAttr: 'الخاصية',
      rows: [['الإصدار', '0.1.39 (آخر إصدار معروض)'], ['آخر تحديث', '1 سبتمبر 2026 (سجل التغييرات)'], ['مكان التشغيل', 'تطبيق مكتبي؛ ذكاء محلي والسحابة اختيارية'], ['النماذج المحلية', 'نعم، عبر محرك مثل Ollama'], ['دون اتصال', 'الملاحظات والوسائط والتحرير وتحليل الذكاء'], ['النشر', 'TikTok وInstagram وYouTube وLinkedIn وX وFacebook'], ['السعر', '19 يورو شهريًا (عرض الإطلاق)'], ['الترخيص', 'غير مذكور']],
    },
    whatIs: {
      title: 'ما هو التطبيق',
      content: [
        '**يجمع Exprism خطوات صناعة المحتوى في تطبيق واحد: إدارة المعرفة والملاحظات والتفريغ النصي وتحرير الفيديو والنشر.** وتصفه الشركة بأنه تطبيق مكتبي فرنسي يطوّره شخص واحد منذ 2026.',
        'تلخّص ميزات الذكاء الاصطناعي الوسائط وتفرز المهام وتقترح العناوين وتفرّغ الصوت نصًا. وبحسب صفحة الذكاء المحلي فهي تعمل على جهازك عبر محرك محلي للنماذج المفتوحة، مع ذكر Ollama مثالًا. ولا يرد LM Studio في الصفحات المقروءة.',
        'لم تثبّت PromptQuorum التطبيق، لذا لا تقيّم جودة الذكاء الاصطناعي ولا سرعته. ويعرض سجل التغييرات إصدارًا واحدًا فقط، فالتطبيق حديث.',
      ],
    },
    pricing: {
      title: 'السعر',
      content: [
        '**Exprism اشتراك؛ وتذكر صفحة «حول» عرض إطلاق بسعر 19 يورو شهريًا، مثبّتًا مدى الحياة لمن يغتنمه.** ويوصف المنتج بأنه في الوصول المبكر.',
        'لم نجد في الصفحات المقروءة خطة مجانية ولا فترة تجريبية ولا سعرًا سنويًا. السعر باليورو كما تذكره الشركة؛ والعرض الحالي والضريبة في الموقع.',
      ],
    },
    privacy: {
      title: 'البيانات المحلية والسحابية',
      content: ['**تقول صفحة الذكاء المحلي إن Exprism لا يرسل ملاحظاتك ولا وسائطك ولا تفريغاتك، وتذكر بعض الاتصالات مع exprism.app.** لم تتحقق PromptQuorum من ذلك بالتقاط الشبكة. والنقاط التالية من صفحات الشركة:'],
      items: [
        'اتصالات تقنية مع exprism.app: التحقق من الترخيص، وتحديثات موقّعة، وعدّادات استخدام مجهولة (يمكن إيقافها في الإعدادات)، وتقارير أخطاء تقنية.',
        'يمكن إعداد خدمة ذكاء اصطناعي خارجية بخيار صريح؛ وعندها يعالج مزوّدها ما ترسله إليها.',
        'النشر على TikTok وInstagram وYouTube وLinkedIn وX وFacebook يرسل المحتوى عبر الإنترنت.',
        'الملاحظات ملفات عادية؛ وتقول الصفحة إن Exprism لا يشفّرها على القرص.',
        'تغطي الإشعارات القانونية الفرنسية بتاريخ 2 أغسطس 2026 الموقع ونموذج قائمة الانتظار (الاسم والبريد ومهنة اختيارية والتاريخ ونوع المتصفح)، وتقول إنه لا يُخزَّن عنوان IP ولا تُستخدم ملفات تعريف ارتباط إعلانية ولا أدوات تتبع.',
      ],
    },
    vs: {
      title: 'البدائل',
      content: ['ثلاث أدوات أخرى في الدليل للملاحظات أو التفريغ النصي هي المقارنة الطبيعية.'],
      cols: ['التطبيق', 'المنصات', 'السعر والترخيص', 'الفرق الرئيسي'],
      rows: [['Exprism', 'Mac وWindows', 'مدفوع، الترخيص غير مذكور', 'ملاحظات وفيديو ونشر في تطبيق واحد'], ['Weesper Transcribe', 'Mac', 'مجاني جزئيًا، مغلق المصدر', 'تفريغ وترجمات من الملفات'], ['Khoj', 'Mac وWindows وLinux وويب', 'مجاني، AGPL 3.0', 'محادثة مع المستندات قابلة للاستضافة الذاتية'], ['Rowboat', 'Mac وWindows وLinux وiPhone وويب', 'مجاني، Apache-2.0', 'مخطط ملاحظات بصيغة Markdown']],
      note: 'ميزات الأطراف الأخرى وأسعارها تتغير؛ راجع كل مشروع قبل القرار.',
    },
    faq: {
      title: 'الأسئلة الشائعة',
      faqs: [
        ['هل يعمل Exprism دون اتصال بالإنترنت؟', 'تقول الشركة إن الملاحظات والوسائط والتحرير وتحليل الذكاء الاصطناعي تعمل دون شبكة. أما النشر والتحديثات فلا.'],
        ['هل أحتاج إلى Ollama؟', 'تقول الصفحة إن Exprism يعتمد على محرك محلي للنماذج المفتوحة وتذكر Ollama مثالًا. ولا تحدد المحركات الأخرى التي تعمل.'],
        ['هل Exprism مفتوح المصدر؟', 'لا تذكر أي صفحة مقروءة ترخيصًا ولا تربط بمستودع شيفرة؛ فتعامل معه على أنه مغلق المصدر حتى يقول المطوّر غير ذلك.'],
        ['هل توجد نسخة لـ Linux أو للهاتف؟', 'تذكر صفحة «حول» macOS وWindows فقط، في الوصول المبكر.'],
      ],
    },
    verdict: {
      title: 'الخلاصة',
      content: [
        'يبدو Exprism مثيرًا للاهتمام إن كنت تصنع فيديوهات أو بودكاست وتريد الملاحظات والتفريغ والتحرير في تطبيق واحد بذكاء اصطناعي يبقى على جهازك. وعد العمل دون اتصال مفيد، والمطوّر معروف بوضوح.',
        'التحفظات: يُعرض إصدار واحد فقط وتاريخه 1 سبتمبر 2026، والترخيص والشيفرة المصدرية غير مذكورين، ولم تظهر خطة مجانية في الصفحات المقروءة، ولم يُختبر شيء. وإن كان المصدر المفتوح أهم لك فانظر في البدائل.',
      ],
    },
    sources: {
      title: 'المصادر',
      items: [
        '[exprism.app](https://exprism.app/en/): وصف المنتج وعرض الإطلاق.',
        '[Local AI](https://exprism.app/en/features/local-ai/): كيف يعمل الذكاء الاصطناعي وما يُرسل وما يعمل دون اتصال.',
        '[حول Exprism](https://exprism.app/en/about/exprism/): الناشر والبلد والمنصات والسعر.',
        '[Changelog](https://exprism.app/en/changelog/) و[الإشعارات القانونية](https://exprism.app/mentions-legales.html): الإصدار والتاريخ ونص الخصوصية للموقع.',
      ],
    },
    related: {
      title: 'قراءات ذات صلة',
      items: [
        ['rowboat-review', 'Rowboat', 'زميل ذكاء اصطناعي مفتوح المصدر بذاكرة Markdown.'],
        ['weesper-transcribe-review', 'Weesper Transcribe', 'تطبيق Mac للتفريغ النصي والترجمات محليًا.'],
        ['khoj-ai-second-brain-review', 'Khoj', 'عقل ثانٍ قابل للاستضافة الذاتية.'],
      ],
      last: 'مزيد من أدوات الذكاء الاصطناعي المحلي.',
    },
  },
  ko: {
    title: 'Exprism 리뷰: Mac·Windows용 로컬 AI 크리에이터 워크스페이스',
    seoTitle: 'Exprism 리뷰: 로컬 AI 크리에이터 앱의 가격과 데이터',
    intro: 'Exprism은 프랑스 독립 개발자 Maxime Berthet이 만든 Mac·Windows용 데스크톱 앱입니다. 노트, 전사, 영상 편집, SNS 게시를 하나의 흐름으로 묶고, AI는 Ollama 같은 로컬 엔진으로 내 컴퓨터에서 실행합니다. 이 리뷰는 회사가 문서로 밝힌 내용, 컴퓨터 밖으로 나가는 데이터, 확인되지 않은 부분을 정리합니다.',
    metaDescription: 'Exprism은 Mac·Windows에서 노트, 전사, 영상 편집, 게시를 로컬 AI로 묶습니다. 얼리 액세스, 월 19유로, 데이터에 대한 회사 설명을 정리합니다.',
    twitterDescription: 'Exprism 리뷰: Mac·Windows용 로컬 AI 크리에이터 워크스페이스. 공개 자료 기반이며 직접 테스트하지 않았습니다.',
    audience: 'Mac 또는 Windows에서 노트, 전사, 영상 편집을 한 앱으로 쓰고 싶고 컴퓨터에 무엇이 남는지 알고 싶은 크리에이터.',
    readTime: '5분 읽기',
    keywords: ['exprism 리뷰', 'exprism 앱', 'exprism ai', '로컬 ai 크리에이터 워크스페이스', '로컬 전사 mac windows', '오프라인 ai 영상 편집'],
    lead: '**2026년 9월 1일 이후 업데이트가 표시되지 않으므로, 의존하기 전에 프로젝트가 계속 관리되는지 확인하십시오.** Exprism은 노트, 전사, 영상 편집, 게시를 묶은 Mac·Windows용 크리에이터 워크스페이스이며, AI는 Ollama 같은 엔진으로 로컬에서 실행됩니다. 하이브리드 도구로, 외부 AI 서비스는 직접 선택해야 하고 게시에는 인터넷이 필요합니다. 이 리뷰는 2026년 9월 1일의 0.1.39 버전을 다루며 직접 테스트하지 않았습니다.',
    qa: {
      q: 'AI를 내 컴퓨터에 두고 싶다면 Exprism을 써볼 만합니까?',
      a: '크리에이터용 앱을 찾고 1인 개발의 얼리 액세스 제품을 받아들일 수 있다면 살펴볼 만합니다. 회사에 따르면 요약, 정리, 전사는 오프라인에서 동작하며 노트, 미디어, 전사본은 전송하지 않습니다.',
      b: ['먼저 Ollama 같은 로컬 엔진을 설치하십시오. 회사에 따르면 Exprism은 오픈 모델에 엔진을 사용합니다.', '아무것도 컴퓨터 밖으로 나가면 안 된다면 외부 AI 서비스를 꺼 두십시오.', '설정에서 익명 사용 카운터 스위치를 확인하십시오.'],
    },
    toc: ['빠른 답변', '앱 받기', '한눈에 보기', '어떤 앱인가', '가격', '로컬 및 클라우드 데이터', '대안', 'FAQ', '결론', '출처', '관련 글'],
    tldr: {
      title: '핵심 내용',
      one: 'Exprism은 노트, 전사, 영상 편집, 게시를 묶고 AI를 내 컴퓨터에서 실행하는 Mac·Windows용 앱입니다.',
      plain: '회사에 따르면 노트, 미디어, 전사본은 전송되지 않으며, SNS 게시에는 연결이 필요합니다.',
      items: [
        '업데이트: 표시된 최신 버전은 2026년 9월 1일의 0.1.39이며, 더 새로운 버전은 찾지 못했습니다.',
        '가격: 구독형. 출시 기념 월 19유로가 평생 고정됩니다. 얼리 액세스.',
        '로컬 AI: Ollama 같은 로컬 엔진을 통해 오프라인에서도 동작하며, 외부 AI는 선택 사항입니다.',
        '코드: 확인한 페이지에는 라이선스도 소스 저장소도 표시되어 있지 않습니다.',
        '플랫폼: macOS와 Windows.',
        '회사에 따르면 노트는 일반 파일이며 앱이 암호화하지 않습니다.',
      ],
    },
    getIt: {
      title: '앱 받기',
      content: ['**Exprism은 얼리 액세스 단계의 Mac·Windows용 데스크톱 앱이며, 확인한 페이지에는 다운로드 링크나 파일명이 없습니다.**'],
      colItem: '항목', colLink: '링크',
      rows: [['웹사이트', '[exprism.app](https://exprism.app/en/)'], ['로컬 AI 페이지', '[Local AI](https://exprism.app/en/features/local-ai/)'], ['변경 내역', '[Changelog](https://exprism.app/en/changelog/)'], ['법적 고지 및 개인정보', '[mentions-legales](https://exprism.app/mentions-legales.html)']],
      note: '얼리 액세스 단계이므로 입수 방법은 웹사이트에서 확인하십시오. 법적 고지 페이지는 프랑스어입니다.',
    },
    glance: {
      title: '한눈에 보기', colAttr: '항목',
      rows: [['버전', '0.1.39 (표시된 최신 버전)'], ['마지막 업데이트', '2026년 9월 1일 (변경 내역)'], ['실행 위치', '데스크톱 앱. AI는 로컬, 클라우드는 선택'], ['로컬 모델', '지원 (Ollama 같은 엔진 경유)'], ['오프라인', '노트, 미디어, 편집, AI 분석'], ['게시 대상', 'TikTok, Instagram, YouTube, LinkedIn, X, Facebook'], ['가격', '월 19유로 (출시 기념 가격)'], ['라이선스', '표시 없음']],
    },
    whatIs: {
      title: '어떤 앱인가',
      content: [
        '**Exprism은 콘텐츠 제작 단계를 한 앱에 담습니다. 지식 관리, 노트, 전사, 영상 편집, 게시입니다.** 회사는 2026년부터 한 사람이 개발한 프랑스 데스크톱 애플리케이션이라고 설명합니다.',
        'AI 기능은 미디어 요약, 작업 정리, 제목 제안, 전사를 수행합니다. 로컬 AI 페이지에 따르면 오픈 모델용 로컬 엔진을 통해 내 컴퓨터에서 실행되며, 예시로 Ollama를 듭니다. LM Studio는 확인한 페이지에 나오지 않습니다.',
        'PromptQuorum은 앱을 설치하지 않았으므로 AI의 품질이나 속도는 평가하지 않습니다. 변경 내역에는 버전이 하나뿐이어서 앱은 아직 초기 단계입니다.',
      ],
    },
    pricing: {
      title: '가격',
      content: [
        '**Exprism은 구독형이며, 소개 페이지에는 월 19유로의 출시 기념 가격이 이를 선택한 사용자에게 평생 고정된다고 적혀 있습니다.** 제품은 얼리 액세스로 표시됩니다.',
        '확인한 페이지에서 무료 플랜, 체험판, 연간 가격은 찾지 못했습니다. 가격은 회사 표기대로 유로이며, 현재 제공 내용과 세금은 웹사이트에서 확인하십시오.',
      ],
    },
    privacy: {
      title: '로컬 및 클라우드 데이터',
      content: ['**로컬 AI 페이지는 Exprism이 노트, 미디어, 전사본을 전송하지 않는다고 밝히고, exprism.app과의 몇 가지 통신을 나열합니다.** PromptQuorum은 네트워크 캡처로 확인하지 않았습니다. 아래는 회사 페이지의 내용입니다.'],
      items: [
        'exprism.app과의 기술적 통신: 라이선스 확인, 서명된 업데이트, 익명 사용 카운터(설정에서 끌 수 있음), 기술 오류 보고.',
        '외부 AI 서비스는 직접 선택해 설정할 수 있으며, 그 경우 보낸 내용은 해당 제공자가 처리합니다.',
        'TikTok, Instagram, YouTube, LinkedIn, X, Facebook에 게시하면 콘텐츠가 온라인으로 전송됩니다.',
        '노트는 일반 파일이며, 페이지에 따르면 Exprism은 디스크에서 암호화하지 않습니다.',
        '2026년 8월 2일자 프랑스어 법적 고지는 웹사이트와 대기자 명단 양식(이름, 이메일, 선택 직업, 날짜, 브라우저 종류)을 다루며, IP 주소를 저장하지 않고 광고 쿠키나 추적 도구를 쓰지 않는다고 밝힙니다.',
      ],
    },
    vs: {
      title: '대안',
      content: ['노트나 전사를 다루는 디렉터리의 다른 도구 세 가지가 자연스러운 비교 대상입니다.'],
      cols: ['앱', '플랫폼', '가격 및 라이선스', '주요 차이'],
      rows: [['Exprism', 'Mac, Windows', '유료, 라이선스 표시 없음', '노트, 영상, 게시를 한 앱에서'], ['Weesper Transcribe', 'Mac', '프리미엄, 비공개 소스', '파일에서 전사와 자막 생성'], ['Khoj', 'Mac, Windows, Linux, 웹', '무료, AGPL 3.0', '자체 호스팅 가능한 문서 채팅'], ['Rowboat', 'Mac, Windows, Linux, iPhone, 웹', '무료, Apache-2.0', 'Markdown 노트 그래프']],
      note: '다른 도구의 기능과 가격은 바뀝니다. 결정하기 전에 각 프로젝트를 확인하십시오.',
    },
    faq: {
      title: 'FAQ',
      faqs: [
        ['Exprism은 인터넷 없이 작동합니까?', '회사에 따르면 노트, 미디어, 편집, AI 분석은 네트워크 없이 작동합니다. 게시와 업데이트는 그렇지 않습니다.'],
        ['Ollama가 필요합니까?', '페이지에는 오픈 모델에 로컬 엔진을 사용한다고 적혀 있고 예로 Ollama를 듭니다. 다른 어떤 엔진이 되는지는 나와 있지 않습니다.'],
        ['Exprism은 오픈소스입니까?', '확인한 페이지에는 라이선스도 소스 저장소 링크도 없으므로, 개발자가 달리 밝히기 전까지는 비공개 소스로 보십시오.'],
        ['Linux나 모바일 버전이 있습니까?', '소개 페이지에는 macOS와 Windows만, 얼리 액세스로 표시되어 있습니다.'],
      ],
    },
    verdict: {
      title: '결론',
      content: [
        '영상이나 팟캐스트를 만들면서 노트, 전사, 편집을 AI가 내 컴퓨터에 머무는 한 앱에서 쓰고 싶다면 흥미로운 선택입니다. 오프라인 동작이라는 설명은 유용하고 개발자도 분명합니다.',
        '유보할 점: 표시된 버전은 하나뿐이며 2026년 9월 1일자입니다. 라이선스와 소스는 표시되어 있지 않고, 확인한 페이지에 무료 플랜은 나와 있지 않으며, 직접 테스트하지 않았습니다. 오픈소스가 더 중요하다면 대안을 살펴보십시오.',
      ],
    },
    sources: {
      title: '출처',
      items: [
        '[exprism.app](https://exprism.app/en/): 제품 설명과 출시 기념 가격.',
        '[Local AI](https://exprism.app/en/features/local-ai/): AI 실행 방식, 전송되는 데이터, 오프라인 기능.',
        '[Exprism 소개](https://exprism.app/en/about/exprism/): 발행자, 국가, 플랫폼, 가격.',
        '[Changelog](https://exprism.app/en/changelog/)와 [법적 고지](https://exprism.app/mentions-legales.html): 버전, 날짜, 사이트 개인정보 문구.',
      ],
    },
    related: {
      title: '관련 글',
      items: [
        ['rowboat-review', 'Rowboat', 'Markdown 메모리를 갖춘 오픈소스 AI 동료.'],
        ['weesper-transcribe-review', 'Weesper Transcribe', '로컬에서 전사와 자막을 만드는 Mac 앱.'],
        ['khoj-ai-second-brain-review', 'Khoj', '자체 호스팅 가능한 세컨드 브레인.'],
      ],
      last: '더 많은 로컬 AI 도구.',
    },
  },
}

const ANCHORS = ['quick-answer', 'get-it', 'at-a-glance', 'what-is-the-app', 'pricing', 'privacy', 'vs-alternatives', 'faq', 'verdict', 'sources', 'related-reading']

function block(lang, L) {
  const tbl = (cols, rows) => rows.map((r) => Object.fromEntries(cols.map((c, i) => [c, r[i]])))
  return {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-15',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    theme: 'Overview & Reference',
    heroImage: `/images/${SLUG}-hero-${lang}.webp`,
    title: L.title,
    seoTitle: L.seoTitle,
    intro: L.intro,
    metaDescription: L.metaDescription,
    twitterDescription: L.twitterDescription,
    audience: L.audience,
    readTime: L.readTime,
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Exprism review',
    targetKeywords: L.keywords,
    current_models_mentioned: ['Ollama'],
    current_hardware_mentioned: ['Mac', 'Windows PC'],
    leadAnswerBlock: L.lead,
    quickAnswerTop: { [lang]: { question: L.qa.q, answer: L.qa.a, bullets: L.qa.b, updatedDate: '2026-12-15' } },
    toc: L.toc.map((label, i) => ({ label, anchor: ANCHORS[i] })),
    sections: {
      tldr: {
        id: 'key-takeaways', title: L.tldr.title, isTldr: true,
        snippetBlocks: [{ type: 'one-sentence', text: L.tldr.one }, { type: 'plain-terms', text: L.tldr.plain }],
        items: L.tldr.items,
      },
      getIt: {
        id: 'get-it', title: L.getIt.title, content: L.getIt.content,
        columns: [L.getIt.colItem, L.getIt.colLink],
        rows: tbl([L.getIt.colItem, L.getIt.colLink], L.getIt.rows),
        note: L.getIt.note,
      },
      atAGlance: {
        id: 'at-a-glance', title: L.glance.title,
        columns: [L.glance.colAttr, 'Exprism'],
        rows: tbl([L.glance.colAttr, 'Exprism'], L.glance.rows),
      },
      whatIs: { id: 'what-is-the-app', title: L.whatIs.title, content: L.whatIs.content },
      pricing: { id: 'pricing', title: L.pricing.title, content: L.pricing.content },
      privacy: { id: 'privacy', title: L.privacy.title, content: L.privacy.content, items: L.privacy.items },
      vsAlternatives: {
        id: 'vs-alternatives', itemHeadings: true, title: L.vs.title, content: L.vs.content,
        columns: L.vs.cols, rows: tbl(L.vs.cols, L.vs.rows.map((r, i) => (i === 0 ? r : [`[${r[0]}](${P(lang, '/power-local-llm/' + ['', 'weesper-transcribe-review', 'khoj-ai-second-brain-review', 'rowboat-review'][i])})`, ...r.slice(1)]))),
        note: L.vs.note,
      },
      faq: { id: 'faq', title: L.faq.title, faqs: L.faq.faqs.map(([q, a]) => ({ q, a })) },
      verdict: { id: 'verdict', title: L.verdict.title, content: L.verdict.content },
      sources: { id: 'sources', title: L.sources.title, items: L.sources.items },
      relatedReading: {
        id: 'related-reading', title: L.related.title,
        items: [
          ...L.related.items.map(([s, n, d]) => `[${n}](${P(lang, '/power-local-llm/' + s)}): ${d}`),
          `[Local AI Software Directory](${P(lang, '/directory')}): ${L.related.last}`,
        ],
      },
    },
  }
}

const header = `// Exprism review (Maxime Berthet, France), creator workspace for Mac and Windows: notes, transcription, video editing, publishing; local AI via an engine such as Ollama
// Slug: exprism-review
// Facts read 2026-12-15: exprism.app/en/ (home), /en/features/local-ai/, /en/about/exprism/, /en/changelog/, /mentions-legales.html. Not hands-on tested, no network capture.
// Generated by scripts/gen-exprism-review.mjs. Stale warning (no update since 2026-09-01, >90 days) is in the lead block, TL;DR and quick answer of every locale.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
`
let out = header
for (const lang of ['en', 'de', 'fr', 'ja', 'zh', 'es', 'pt', 'ar', 'ko']) {
  out += `  ${lang}: ${JSON.stringify(block(lang, D[lang]), null, 2).replace(/\n/g, '\n  ')},\n`
}
out += '}\n'
fs.writeFileSync('src/lib/power-local-llm/articles/exprism-review.ts', out)
console.log('written', out.length)
