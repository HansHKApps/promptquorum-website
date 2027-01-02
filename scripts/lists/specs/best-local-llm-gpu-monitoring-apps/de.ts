import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/de'

export const copy: ListCopy = {
  title: 'Beste GPU-Monitore für lokale LLMs: sehen, was Ihre Hardware leistet',
  seoTitle: 'GPU- und Systemmonitore für lokale LLMs im Vergleich',
  metaDescription: 'GPU- und Speichernutzung bei lokalen Modellen sehen: SiliconScope, LLM Radar und 1Panel nach Plattform, Preis, Lizenz, Anzeigen und letztem Update.',
  twitterDescription: 'Drei Apps, die GPU, Speicher und Systemlast bei lokalen LLMs zeigen, auf Apple-Silicon-Macs und Linux-Servern, mit Plattform, Preis und Lizenz.',
  intro: 'Drei Apps im Verzeichnis zeigen, was Ihre Hardware tut, während lokale Modelle laufen: {app:siliconscope}, {app:llm-radar} und {app:1panel}. Zwei sind für Macs mit Apple Silicon, eine ist ein Browser-Panel für Linux-Server. Die Mac-Apps führen selbst keine Modelle aus; das Server-Panel installiert die Programme, die das tun. Die Tabelle am Ende zeigt alle {N} Einträge dieser Liste.',
  audience: 'Alle, die lokale LLMs betreiben und GPU, Speicher und Systemlast sehen wollen',
  readTime: '5 Min. Lesezeit',
  primaryTerm: 'GPU-Monitor für lokale LLMs',
  targetKeywords: [
    'gpu monitor lokale llm',
    'vram anzeige llm',
    'mac gpu monitor ollama',
    'apple silicon llm monitor',
    'nvidia gpu überwachung linux server ollama',
    'speicherverbrauch modell mac',
    'lokale ki systemmonitor',
  ],
  leadAnswerBlock: '**Auf einem Mac mit Apple Silicon beginnen Sie mit SiliconScope für Chip- und Speicherwerte oder mit LLM Radar, um Apps mit geladenen Modellen zu sehen.** Auf einem Linux-Server mit NVIDIA-Karte zeigt 1Panel die GPU-Nutzung im Browser.',
  quickAnswer: {
    question: 'Welche App überwacht die GPU beim Betrieb lokaler LLMs am besten?',
    answer: 'Das hängt von Ihrem Rechner ab. SiliconScope liest den Chip eines Apple-Silicon-Macs aus, LLM Radar zeigt, welche Mac-Apps ein Modell im Speicher halten, und 1Panel zeigt die NVIDIA-GPU eines Linux-Servers.',
    bullets: [
      'Speicherbandbreite, Rechenlast, Wärme und Leistung am Mac: SiliconScope.',
      'Welche App am Mac welches Modell hält: LLM Radar.',
      'Ein Browser-Panel für einen Linux-Server mit Ollama: 1Panel.',
      'Mehrere Rechner in einem Fenster: SiliconScope mit seinem Agenten.',
    ],
  },
  tldr: {
    title: 'Zusammenfassung',
    one: 'Drei Apps, die die Hardwarelast bei lokaler KI zeigen, ausgewählt nach Plattform und Messinhalt.',
    plain: 'Ein lokales Modell muss in den Speicher passen und von einem Chip berechnet werden. Ein Monitor zeigt, wie voll der Speicher ist, wie ausgelastet die GPU ist und wie warm der Rechner wird, damit Sie eine passende Modellgröße wählen.',
    items: [
      'Werte für Apple Silicon: {app:siliconscope}.',
      'Geladene Modelle je App am Mac: {app:llm-radar}.',
      'Linux-Server-Panel mit GPU-Seite: {app:1panel}.',
      'PromptQuorum hat diese Apps weder ausgeführt noch vermessen.',
    ],
  },
  which: {
    title: 'Welcher Monitor zu Ihrem Rechner passt',
    text: 'Beginnen Sie mit dem Computer, auf dem das Modell läuft.',
    items: [
      'Ein Apple-Silicon-Mac, auf dem ein Modell langsam wirkt: {app:siliconscope}.',
      'Ein Mac, auf dem mehrere Apps Modelle laden: {app:llm-radar}.',
      'Ein Linux-Server, den Sie im Browser verwalten: {app:1panel}.',
      'Eine Linux-GPU-Maschine, die Sie vom Mac aus beobachten: {app:siliconscope} mit Agent.',
    ],
  },
  picks: [
    {
      slug: 'siliconscope',
      role: 'Chip-, Speicher- und Wärmewerte auf Apple Silicon',
      bestFor: 'Engpässe eines Modells sehen',
      why: '**SiliconScope ist ein kostenloser, MIT-lizenzierter Mac-Monitor, dessen [README](https://github.com/kennss/SiliconScope) Werte für CPU, GPU, Neural Engine, Speicherbandbreite, Leistung und Temperatur nennt.** Dazu kommen Karten für lokale KI, die den arbeitenden Rechenteil und das geladene Modell nennen; ein kleiner Agent meldet Werte von einer Linux-NVIDIA-Maschine oder einem anderen Mac.',
      skip: 'Beachten Sie: Die volle App braucht macOS 14 oder neuer auf Apple Silicon und liest private Apple-Schnittstellen, sodass ein macOS-Update die Anzeigen ändern kann.',
    },
    {
      slug: 'llm-radar',
      role: 'Welche Mac-Apps ein Modell im Speicher halten',
      bestFor: 'Vergessene Modelle finden',
      why: '**LLM Radar ist eine Mac-Menüleisten-App, die laut [Hersteller](https://llm-radar-eta.vercel.app) zeigt, welche lokalen KI-Apps ein Modell halten, wie viel Speicher jedes braucht und wie lange es untätig ist.** Die Überwachung ist kostenlos, eine einmalige Pro-Lizenz ergänzt das Löschen von Modelldateien.',
      skip: 'Beachten Sie: Die App ist Closed Source, und laut [Datenschutzerklärung](https://llm-radar-eta.vercel.app/#privacy) sind Nutzungsstatistik und Absturzberichte an, bis Sie sie abschalten.',
    },
    {
      slug: '1panel',
      role: 'GPU-Seite in einem Linux-Server-Panel',
      bestFor: 'NVIDIA-Server im Browser',
      why: '**1Panel ist ein GPL-3.0-Server-Panel für Linux, dessen [GPU-Seite](https://1panel.pro/docs/v2/user_manual/ai/gpu/) NVIDIA-Karten anzeigt, ausgelesen über nvidia-smi.** Dasselbe Panel installiert Ollama und verwaltet Modelle und Container.',
      skip: 'Beachten Sie: Es ist ein vollständiges Server-Panel, dessen Anmeldung Zugriff auf den Server gibt; halten Sie es aktuell und nicht offen im Internet. Einige KI-Funktionen brauchen eine Bezahlversion.',
    },
  ],
  table: {
    title: 'Die Favoriten nebeneinander',
    text: 'Plattformen, Preis, Lizenz und letztes Update aus dem Verzeichniseintrag jeder App.',
  },
  how: {
    title: 'So wählen Sie',
    items: [
      '**Plattform.** Zwei Favoriten sind für Apple-Silicon-Macs, einer läuft auf Linux-Servern.',
      '**Frage.** Entscheiden Sie, ob Sie Chip-Werte, eine Liste geladener Modelle oder eine Serverübersicht wollen.',
      '**Blickort.** Menüleiste, Desktopfenster oder Browser auf einem anderen Rechner.',
      '**Daten.** Prüfen Sie, was die App sendet und was sich abschalten lässt.',
    ],
  },
  all: {
    title: 'Alle {N} Monitoring-Apps dieser Liste',
    text: 'Für GPU-Monitoring markierte Verzeichniseinträge. Einträge ohne aktuelles Update tragen eine Warnung.',
  },
  method: {
    title: 'So haben wir ausgewählt',
    content: [
      'Ein Favorit braucht eine eigene PromptQuorum-Rezension, eine dokumentierte Anzeige von GPU- oder Modellspeicher und ein Update in den letzten drei Monaten. Die Auswahl ist redaktionell für verschiedene Rechner, keine gemessene Rangliste.',
      'Die Angaben stammen aus der Rezension jeder App und den dort verlinkten Herstellerseiten, gelesen zwischen dem 17. Dezember 2026 und dem 2. Januar 2027. PromptQuorum hat diese Apps nicht ausgeführt und macht keine Aussage zur Genauigkeit der Werte.',
    ],
  },
  mistakes: {
    title: 'Häufige Fehler',
    items: [
      '**Nur auf die GPU-Prozente schauen.** Speicherbelegung und Bandbreite können ein Modell bremsen, während die GPU untätig wirkt.',
      '**Geladene Modelle vergessen.** Ein Modell kann im Speicher bleiben, nachdem Sie aufgehört haben zu chatten.',
      '**Ein knapp passendes Modell laden.** Lassen Sie Platz für Kontext und Betriebssystem.',
      '**Ein Server-Panel offen ins Internet stellen.** Beschränken Sie zuerst den Zugriff. Diese Seite ist allgemeine Information, keine Sicherheitsberatung.',
    ],
  },
  faq: {
    title: 'Häufige Fragen',
    faqs: [
      {
        q: 'Brauche ich einen Monitor für ein lokales Modell?',
        a: 'Nein. Ein Monitor hilft zu sehen, warum ein Modell langsam ist oder nicht passt und welches Programm Speicher belegt.',
      },
      {
        q: 'Und unter Windows?',
        a: 'Die Favoriten hier sind für Macs und Linux-Server. Der Agent von SiliconScope kann laut Dokumentation auch von einem Windows-PC mit weniger Werten berichten.',
      },
      {
        q: 'Sind die Apps kostenlos?',
        a: 'SiliconScope ist als kostenlos geführt. LLM Radar und 1Panel sind Freemium, mit Bezahlfunktionen neben kostenloser Überwachung.',
      },
      {
        q: 'Enthält ein Monitor ein KI-Modell?',
        a: 'SiliconScope und LLM Radar beobachten Modelle, die andere Apps ausführen. 1Panel installiert und verwaltet Programme wie Ollama, die sie ausführen.',
      },
      {
        q: 'Wie viel Speicher braucht ein Modell?',
        a: 'Das hängt von Modellgröße und Quantisierung ab. Ein Monitor zeigt, was ein geladenes Modell auf Ihrem Rechner belegt.',
      },
      {
        q: 'Verdient PromptQuorum an diesen Links?',
        a: 'PromptQuorum hat zum Zeitpunkt der Erstellung keine Affiliate-Beziehung zu den Apps auf dieser Seite, und kein Link bringt eine Provision.',
      },
    ],
  },
  sources: {
    title: 'Quellen',
    items: [
      'Die Rezension jeder App und die beim Favoriten verlinkten Herstellerseiten, gelesen zwischen dem 17. Dezember 2026 und dem 2. Januar 2027.',
      '[PromptQuorum-Verzeichnis lokaler KI-Apps](/directory): die Einträge, die diese Seite liest.',
    ],
  },
  related: {
    title: 'Weiterführende Artikel',
    items: [
      '[Lokale LLM-Laufzeit- und Serving-Tools im Vergleich](/power-local-llm/local-llm-run-serve-compared): die Programme, deren Last Sie beobachten.',
      '[Beste lokale Inferenz-Engines](/power-local-llm/best-local-inference-engines): was das Modell ausführt.',
      '[Verzeichnis lokaler KI-Apps](/directory): weitere lokale KI-Werkzeuge.',
    ],
  },
  breadcrumbHome: 'Startseite',
  aboutTerms: [
    'GPU-Monitoring',
    'Lokales LLM',
    'VRAM',
  ],
  labels: base.labels,
}
