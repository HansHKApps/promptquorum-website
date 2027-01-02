import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/de'

export const copy: ListCopy = {
  title: 'Beste lokale Tools für Datenlabeling: Datensätze auf dem eigenen Rechner',
  seoTitle: 'Beste lokale Datenlabeling-Tools für eigene Datensätze',
  metaDescription: 'Daten auf eigener Hardware labeln: Labelme, X-AnyLabeling, Label Studio, CVAT und mehr nach Datentyp, Teamnutzung, Plattform, Preis und Lizenz.',
  twitterDescription: 'Labeling-Tools für den eigenen Rechner oder Server: Bilder, Video, Text, Audio, Zellen und Tierposen, mit Preis und Lizenz.',
  intro: 'Mit diesen Tools zeichnen Sie eigene Daten auf selbst kontrollierter Hardware aus, als ersten Schritt zum Trainieren oder Prüfen eines Modells. Die Favoriten decken Desktop-Labeling für Einzelne ab ({app:labelme}, {app:x-anylabeling}), Team-Server ({app:cvat}, {app:label-studio}, {app:geti}), Datensatzprüfung ({app:fiftyone}) und wissenschaftliche Bilder ({app:sleap}, {app:cellpose}). Die Tabelle am Ende zeigt alle {N} Einträge dieser Liste.',
  audience: 'Alle, die Datensätze aufbauen oder bereinigen und die Daten auf eigenen Geräten halten wollen',
  readTime: '6 Min. Lesezeit',
  primaryTerm: 'lokales Datenlabeling-Tool',
  targetKeywords: [
    'lokales datenlabeling tool',
    'annotationstool selbst hosten',
    'bilder offline annotieren',
    'open source bildlabeling',
    'label studio alternative selbst gehostet',
    'datensatz für lokale ki erstellen',
    'videoannotation selbst gehostet',
  ],
  leadAnswerBlock: '**Wer allein Bilder labelt, beginnt mit Labelme oder X-AnyLabeling.** Für Teams eignet sich CVAT, und für Text, Audio und Bilder an einem Ort Label Studio.',
  quickAnswer: {
    question: 'Welches ist das beste lokale Datenlabeling-Tool?',
    answer: 'Das hängt von Daten und Team ab. Labelme und X-AnyLabeling passen für eine Person mit Bildern, CVAT für Bild- und Videoteams, Label Studio deckt Text, Audio und Bilder auf einem Server ab.',
    bullets: [
      'Bildlabeling am Desktop für eine Person: Labelme oder X-AnyLabeling.',
      'Bild- und Videoteams mit Prüfschritten: CVAT.',
      'Text, Audio, Bilder und Zeitreihen: Label Studio.',
      'Zellen oder Tierposen: Cellpose oder SLEAP.',
    ],
  },
  tldr: {
    title: 'Zusammenfassung',
    one: 'Lokale Labeling-Tools wählt man nach Datentyp, Teamgröße und gewünschter Modellunterstützung.',
    plain: 'Damit ein Modell lernt, muss jemand markieren, was in den Daten steckt: ein Rahmen um ein Objekt, eine Kategorie für einen Satz. Diese Tools erledigen das auf dem eigenen Rechner oder Server.',
    items: [
      'Eine Person, Bilder: {app:labelme} oder {app:x-anylabeling}.',
      'Teams: {app:cvat}, {app:label-studio} oder {app:geti}.',
      'Probleme im Datensatz finden: {app:fiftyone}.',
      'Wissenschaftsbilder: {app:cellpose} für Zellen, {app:sleap} für Tierposen.',
    ],
  },
  which: {
    title: 'Welches Labeling-Tool zu Ihrer Aufgabe passt',
    text: 'Beginnen Sie mit Datentyp und Zahl der Personen.',
    items: [
      'Sie wollen ein einfaches Desktop-Programm: {app:labelme}.',
      'Modelle sollen Labels vorschlagen: {app:x-anylabeling}.',
      'Mehrere Annotierende teilen einen Server: {app:cvat} oder {app:label-studio}.',
      'Labeln, trainieren und ausführen an einem Ort: {app:geti}.',
    ],
  },
  picks: [
    {
      slug: 'x-anylabeling',
      role: 'Desktop-Labeling mit Modellvorschlägen',
      bestFor: 'Eine Person, viele Bilder',
      why: '**X-AnyLabeling ist ein kostenloses GPL-3.0-Desktop-Tool, das mit Modellen wie YOLO, SAM und OCR Labels vorschlägt.** Es verarbeitet Bilder, Video und Punktwolken.',
      skip: 'Beachten Sie: Die macOS-Downloads auf der [Release-Seite](https://github.com/CVHub520/X-AnyLabeling/releases/tag/v4.3.5) sind als unsigniert gekennzeichnet, und Chatbot und Dokumentenparser können Daten an von Ihnen eingestellte externe Dienste senden.',
    },
    {
      slug: 'labelme',
      role: 'Schlichte Desktop-Annotation nach JSON',
      bestFor: 'Ein einfacher Einstieg',
      why: '**Labelme speichert pro Bild eine JSON-Datei mit Polygonen, Rechtecken und anderen Formen und bietet Offline-KI-Vorschläge.** Laut [Datenschutzerklärung](https://labelme.io/privacy-policy) werden Ihre Bilder nicht hochgeladen. Wenn Sie in der kostenpflichtigen App einen KI-Agenten verbinden, kann dieser das geöffnete Bild und dessen Labels erhalten.',
      skip: 'Beachten Sie: Es gibt zwei Wege, das quelloffene GPL-3.0-Python-Paket oder eine kostenpflichtige [Standalone-App](https://labelme.io/docs/install-labelme-app) mit Download nach Anmeldung und kurzer Testphase.',
    },
    {
      slug: 'label-studio',
      role: 'Ein Server für viele Datentypen',
      bestFor: 'Gemischte Text-, Audio- und Bildarbeit',
      why: '**Label Studio Community Edition ist eine Apache-2.0-Web-App für Text, Audio, Bilder, Video, HTML und Zeitreihen mit REST-API.** Die Installation läuft über pip oder Docker; die Dokumentation verlangt mindestens 8 GB RAM.',
      skip: 'Beachten Sie: Nutzungsstatistik und Fehlerberichte sind ab Werk an, die freie Ausgabe hat keine Benutzerrollen, und wegen veröffentlichter [Sicherheitshinweise](https://github.com/HumanSignal/label-studio/security/advisories) sollte Version 1.23.2 oder neuer laufen.',
    },
    {
      slug: 'cvat',
      role: 'Bild- und Videoannotation für Teams',
      bestFor: 'Prüfabläufe und Rollen',
      why: '**CVAT Community ist ein selbst gehostetes, MIT-lizenziertes Tool für Bild-, Video-, Audio- und 3D-Daten mit Organisationen, Rollen und Prüfschritten.** Installiert wird mit Docker Compose.',
      skip: 'Beachten Sie: Die neuesten Segmentierungsmodelle fehlen in der freien Ausgabe, und wegen veröffentlichter [Sicherheitshinweise](https://github.com/cvat-ai/cvat/security/advisories) sollte Version 2.87.0 oder neuer laufen.',
    },
    {
      slug: 'geti',
      role: 'Bildmodelle labeln, trainieren, ausführen',
      bestFor: 'Vom Foto zum Modell',
      why: '**Geti ist eine Open-Source-Plattform, um Bilder zu labeln, ein Bildmodell zu trainieren und auf eigener Hardware auszuführen.** Die Dokumentation verlangt 8 CPU-Threads, 16 GB RAM und 40 GB Speicherplatz.',
      skip: 'Beachten Sie: Die [Installationsanleitung](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md) beschreibt keine eingebaute Anmeldung und standardmäßig Lauschen auf allen Netzwerkschnittstellen; einige Modelle haben eigene Lizenzen, darunter AGPL.',
    },
    {
      slug: 'fiftyone',
      role: 'Vorhandene Datensätze sichten und prüfen',
      bestFor: 'Annotationsfehler finden',
      why: '**FiftyOne ist ein Tool, um Datensätze zu durchsuchen, Modellvorhersagen zu vergleichen und Annotationsfehler zu finden.** Der [Annotationsleitfaden](https://docs.voxel51.com/user_guide/annotation.html) beschreibt die eingebaute Bearbeitung als gedacht für gelegentliche Korrekturen.',
      skip: 'Beachten Sie: Nutzungstracking ist ab Werk an und lässt sich mit FIFTYONE_DO_NOT_TRACK abschalten; die CVAT-Anbindung zeigt auf einen gehosteten Server, bis Sie das ändern.',
    },
    {
      slug: 'sleap',
      role: 'Posenverfolgung bei Tieren',
      bestFor: 'Videos der Verhaltensforschung',
      why: '**SLEAP verfolgt Tierposen: wenige Bilder labeln, trainieren, vorhersagen, korrigieren.** Es ist kostenlos unter der BSD-3-Clause-Clear-Lizenz, die keine Patentrechte gewährt.',
      skip: 'Beachten Sie: Installiert wird im Terminal, und ein Nutzungsping ist ab Werk an, wie die [Einstellungsdatei](https://github.com/talmolab/sleap/blob/develop/sleap/prefs.py) zeigt.',
    },
    {
      slug: 'cellpose',
      role: 'Masken für Zellen und Zellkerne',
      bestFor: 'Mikroskopiebilder',
      why: '**Cellpose zeichnet Masken um Zellen und Kerne, lässt sie im Fenster korrigieren und trainiert mit Ihren Korrekturen nach.** Installiert wird über Python; nötig sind mindestens 8 GB RAM.',
      skip: 'Beachten Sie: Laut [Projektseite](https://github.com/MouseLand/cellpose) wurden die Modelle mit nichtkommerziell lizenzierten Daten trainiert; prüfen Sie das vor kommerzieller Nutzung.',
    },
  ],
  table: {
    title: 'Die Favoriten nebeneinander',
    text: 'Plattformen, Preis, Lizenz und letztes Update aus dem Verzeichniseintrag jeder App.',
  },
  how: {
    title: 'So wählen Sie',
    items: [
      '**Datentyp.** Bilder, Video, Text, Audio, 3D oder Wissenschaftsbilder grenzen die Auswahl schnell ein.',
      '**Personen.** Eine Person kommt mit einem Desktop-Programm aus; ein Team braucht Konten und Prüfschritte.',
      '**Modellhilfe.** Vorschläge sparen Klicks, müssen aber von einem Menschen geprüft werden.',
      '**Export.** Das Format muss zu Ihrem Trainingswerkzeug passen.',
    ],
  },
  all: {
    title: 'Alle {N} Labeling-Tools dieser Liste',
    text: 'Verzeichniseinträge der Kategorie Datenlabeling. Einträge ohne aktuelles Update tragen eine Warnung.',
  },
  method: {
    title: 'So haben wir ausgewählt',
    content: [
      'Ein Favorit braucht eine eigene PromptQuorum-Rezension, Betrieb auf eigenem Rechner oder Server und ein Update in den letzten drei Monaten. Die Auswahl ist redaktionell für verschiedene Aufgaben, keine gemessene Rangliste.',
      'Die Angaben stammen aus der Rezension jeder App und den dort verlinkten Herstellerseiten, geprüft bis zum 2. Januar 2027. PromptQuorum hat diese Tools weder ausgeführt noch gebenchmarkt und macht keine Aussage zu Labelqualität oder Tempo.',
    ],
  },
  mistakes: {
    title: 'Häufige Fehler',
    items: [
      '**Vorschläge ungeprüft übernehmen.** Der Entwurf eines Modells kann Fehler enthalten, die sich durch den ganzen Satz ziehen.',
      '**Ohne Labeling-Regeln starten.** Halten Sie vor dem ersten Stapel fest, was jede Klasse bedeutet.',
      '**Personen ohne Grundlage labeln.** Prüfen Sie Datenschutz- und Einwilligungsregeln für Bilder, Stimmen und Texte über Personen. Diese Seite ist allgemeine Information, keine Rechtsberatung.',
      '**Einen Labeling-Server ins Internet öffnen.** Halten Sie ihn hinter einer Anmeldung und aktuell. Dies ist keine Sicherheitsberatung.',
    ],
  },
  faq: {
    title: 'Häufige Fragen',
    faqs: [
      {
        q: 'Bleiben meine Daten auf meinem Rechner?',
        a: 'Lokale Installationen behalten die Dateien bei Ihnen, manche Tools senden aber Nutzungsstatistik oder verbinden sich mit eingestellten Diensten. Siehe den Hinweis beim jeweiligen Favoriten.',
      },
      {
        q: 'Welches Tool eignet sich für Textlabeling?',
        a: 'Label Studio ist hier der Favorit für Text, zusammen mit Audio und Bildern.',
      },
      {
        q: 'Sind die Tools kostenlos?',
        a: 'Mehrere sind Open Source. Labelme verkauft zusätzlich eine Standalone-App, manche Projekte haben Bezahlversionen. Die Tabelle zeigt Preis und Lizenz.',
      },
      {
        q: 'Brauche ich eine Grafikkarte?',
        a: 'Manuelles Labeling meist nicht. Modellvorschläge und Training laufen damit schneller.',
      },
      {
        q: 'Kann ich die Labels zum Feintuning nutzen?',
        a: 'Ja, wenn das Exportformat zum Trainingswerkzeug passt und Sie die Rechte an den Daten haben.',
      },
      {
        q: 'Verdient PromptQuorum an diesen Links?',
        a: 'PromptQuorum hat zum Zeitpunkt der Erstellung keine Affiliate-Beziehung zu den Tools auf dieser Seite, und kein Link bringt eine Provision.',
      },
    ],
  },
  sources: {
    title: 'Quellen',
    items: [
      'Die Rezension jeder App und die beim Favoriten verlinkten Herstellerseiten, geprüft bis zum 2. Januar 2027.',
      '[PromptQuorum-Verzeichnis lokaler KI-Apps](/directory): die Einträge, die diese Seite liest.',
    ],
  },
  related: {
    title: 'Weiterführende Artikel',
    items: [
      '[Tools für Training und Betrieb lokaler LLMs im Vergleich](/power-local-llm/local-llm-train-operate-compared): was man mit dem fertigen Datensatz macht.',
      '[Lokale LLMs mit LoRA feintunen](/local-llms/fine-tuning-local-llms-lora): wie das Training Ihre Beispiele nutzt.',
      '[Verzeichnis lokaler KI-Apps](/directory): weitere lokale KI-Werkzeuge.',
    ],
  },
  breadcrumbHome: 'Startseite',
  aboutTerms: [
    'Datenlabeling',
    'Bildannotation',
    'Datensätze',
  ],
  labels: base.labels,
}
