import type { ListCopy } from '../../list-spec'
import { copy as ref } from '../best-local-ai-photo-libraries/de'

export const copy: ListCopy = {
  title: 'Beste lokale KI-Lebenslauf-Builder: 3 Empfehlungen zum Schreiben und Anpassen',
  seoTitle: 'Lebenslauf mit lokaler KI: 3 Empfehlungen mit Ollama',
  metaDescription: 'Lebenslauf mit lokalem Modell erstellen und anpassen: Reactive Resume, Resume Matcher und Dossier nach Zweck, Plattformen, Lizenz und Datenfluss.',
  twitterDescription: 'Drei kostenlose Lebenslauf-Werkzeuge, die über Ollama mit lokalem Modell arbeiten, und welches Sie wählen sollten.',
  intro: 'Wählen Sie {app:reactive-resume} zum Gestalten und Schreiben, {app:resume-matcher} zum Anpassen an jede Stellenanzeige und {app:dossier}, um die gesamte Jobsuche an einem Ort zu führen. Alle drei sind kostenlos, quelloffen und können über Ollama ein Modell auf Ihrem eigenen Computer nutzen. Preis, Plattformen, Lizenz und letztes Update stammen aus dem Verzeichniseintrag jeder App; die Tabelle am Ende führt alle {N} Lebenslauf-Werkzeuge unseres Verzeichnisses auf.',
  audience: 'Bewerberinnen und Bewerber, die KI-Hilfe bei Lebenslauf oder Anschreiben möchten und den Text auf dem eigenen Computer behalten wollen',
  readTime: '6 Min. Lesezeit',
  primaryTerm: 'Lebenslauf mit lokaler KI',
  targetKeywords: ['lebenslauf erstellen ki lokal', 'lebenslauf builder ollama', 'lebenslauf tool selbst hosten', 'open source lebenslauf ki', 'kostenloser ki lebenslauf ohne cloud', 'anschreiben lokale ki', 'lebenslauf offline erstellen'],
  leadAnswerBlock: '**Für die meisten ist Reactive Resume der beste lokale KI-Lebenslauf-Builder zum Schreiben und Gestalten. Resume Matcher passt einen Stammlebenslauf an jede Anzeige an, Dossier hält Anpassung, Anschreiben und Bewerbungsübersicht zusammen.**',
  quickAnswer: {
    question: 'Welcher ist der beste lokale KI-Lebenslauf-Builder?',
    answer: 'Für den Lebenslauf selbst empfehlen wir Reactive Resume mit Vorlagen und Export als PDF oder Word. Zum Anpassen an eine Anzeige Resume Matcher, zum Verwalten der gesamten Jobsuche Dossier. Alle können über Ollama ein lokales Modell nutzen.',
    bullets: [
      'Schreiben und gestalten: Reactive Resume (kostenlos, MIT; online, iOS, Android oder selbst gehostet).',
      'An jede Anzeige anpassen: Resume Matcher (kostenlos, Apache-2.0; Sie betreiben es selbst).',
      'Jobsuche führen: Dossier (kostenlos, AGPL-3.0; Windows, Linux oder selbst gehostet).',
      'Damit der Text bei Ihnen bleibt: selbst hosten und ein lokales Modell verbinden.',
    ],
  },
  tldr: {
    title: 'Zusammenfassung',
    one: 'Reactive Resume erstellt den Lebenslauf, Resume Matcher passt ihn an Anzeigen an und Dossier verwaltet die ganze Suche; alle drei können ein lokales Modell nutzen.',
    plain: 'Ein lokaler KI-Lebenslauf-Builder hilft beim Schreiben oder Anpassen mit einem Sprachmodell auf Ihrem eigenen Computer, sodass der Text nicht an einen Cloud-KI-Dienst gehen muss. Das gilt nur, wenn Sie die App selbst betreiben und ein lokales Modell verbinden.',
    items: [
      'Schreiben, Vorlagen und Export: {app:reactive-resume}.',
      'Ein Stammlebenslauf, eine angepasste Kopie je Anzeige: {app:resume-matcher}.',
      'Angepasste Unterlagen plus Bewerbungsübersicht: {app:dossier}.',
      'Bei einem Cloud-Anbieter geht Ihr Lebenslauftext an diesen Anbieter.',
    ],
  },
  which: {
    title: 'Welches Werkzeug für welche Aufgabe',
    text: '**Wählen Sie nach der Aufgabe, die Sie am meisten Zeit kostet.** Jede Zeile nennt die App, die Sie zuerst ausprobieren sollten.',
    items: [
      '**Einen ansprechenden Lebenslauf neu erstellen:** {app:reactive-resume}.',
      '**Einen vorhandenen Lebenslauf an viele Anzeigen anpassen:** {app:resume-matcher}.',
      '**Anzeigen, Unterlagen und Bewerbungsstand zusammenhalten:** {app:dossier}.',
      '**Im Browser oder am Handy ohne eigenen Server:** {app:reactive-resume} hat einen gehosteten Dienst; dieser speichert Ihre Dokumente auf Servern des Betreibers.',
    ],
  },
  picks: [
    {
      slug: 'reactive-resume',
      role: 'Lebenslauf- und Anschreiben-Builder mit Vorlagen',
      bestFor: 'Lebenslauf schreiben und gestalten',
      why: '**Reactive Resume ist ein kostenloser Builder für Lebenslauf und Anschreiben unter MIT-Lizenz.** Die [README](https://github.com/reactive-resume/reactive-resume) nennt Live-PDF-Vorschau, 18 Vorlagen, Export als PDF, Word, Markdown und JSON, Keyword-Prüfung gegen Stellenanzeigen und eine Bewerbungsübersicht. Der KI-Assistent ist optional und kann Ollama oder einen anderen von Ihnen verbundenen Anbieter nutzen.',
      skip: 'Nichts für Sie, wenn die KI schon eingebaut sein soll: Das Modell verbinden Sie selbst. Für die lokale Nutzung hosten Sie selbst, denn die [Datenschutzerklärung](https://docs.rxresu.me/legal/privacy-policy) (gelesen am 23. Dezember 2026) beschreibt einen gehosteten Dienst, der Konto und Dokumente speichert.',
    },
    {
      slug: 'resume-matcher',
      role: 'Einen Lebenslauf an jede Anzeige anpassen',
      bestFor: 'Anpassen an viele Anzeigen',
      why: '**Resume Matcher schreibt für jede Bewerbung eine Kopie Ihres Stammlebenslaufs um.** Laut [Repository](https://github.com/srbhr/Resume-Matcher) erstellt es auch Anschreiben und exportiert PDF. Die [Versionshinweise zu 1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0) beschreiben eine Faktenprüfung, die Umformulierungen verwirft, in denen eine Zahl, ein Name, ein Werkzeug oder eine Fähigkeit hinzukommt oder fehlt.',
      skip: 'Nichts für Sie, wenn Sie weder Docker nutzen noch aus dem Quellcode starten möchten. Laut [Artikel des Herstellers](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/) (gelesen am 2. Januar 2027) werden die Inhalte unverschlüsselt auf Ihrem Rechner gespeichert, und ein Cloud-Anbieter erhält den gesamten Lebenslauf samt Kontaktdaten.',
    },
    {
      slug: 'dossier',
      role: 'Arbeitsplatz für die Jobsuche mit angepassten Unterlagen',
      bestFor: 'Die gesamte Jobsuche führen',
      why: '**Dossier entwirft angepasste Lebensläufe und Anschreiben und verfolgt Ihre Bewerbungen.** Laut [Projekt](https://github.com/AienTech/dossier) zeigt es, welche Anforderungen einer Anzeige Ihr Profil abdeckt, und schreibt nur mit Angaben aus Ihrem Profil. Es arbeitet mit Ollama oder LM Studio.',
      skip: 'Nichts für Sie, wenn Sie eine Mac-Desktop-App oder eine deutsche Oberfläche brauchen: Die Desktop-App gibt es für Windows und Linux, die Oberfläche ist englisch. Bei einem gehosteten Modell [sendet der Lebenslauf-Import den gesamten Dateitext](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) dorthin.',
    },
  ],
  table: { title: 'Die 3 Empfehlungen im Vergleich', text: ref.table.text },
  how: {
    title: 'So wählen Sie aus',
    items: [
      '**Legen Sie fest, wohin der Text darf.** Vollständig lokal heißt: App selbst betreiben und Ollama oder einen anderen lokalen Server verbinden.',
      '**Prüfen Sie Ihren Computer.** Der [Anbieter-Leitfaden von Dossier](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider) schlägt ein 7B-Modell mit etwa 6 GB Speicher vor und bezeichnet die Vorschläge als noch nicht gemessen.',
      '**Prüfen Sie das benötigte Exportformat.** Manche Bewerbungsportale verlangen Word statt PDF.',
      '**Lesen Sie jede KI-Änderung.** Prüfen Sie Daten, Arbeitgeber, Zahlen und Fähigkeiten vor dem Versenden.',
    ],
  },
  all: { title: 'Alle Lebenslauf-Werkzeuge im Verzeichnis', text: 'Die Tabelle führt alle {N} Lebenslauf-Werkzeuge mit PromptQuorum-Rezension in alphabetischer Reihenfolge auf.' },
  method: {
    title: ref.method.title,
    content: [
      'Preis, Lizenz, Plattformen, Ausführungsort und Datum des letzten Updates stehen einmal im Verzeichniseintrag der App. Diese Seite liest sie von dort.',
      'Die Empfehlungen folgen der Website, der README oder der Dokumentation des Herstellers und richten sich nach der Aufgabe, für die jede App gebaut ist. PromptQuorum hat diese Apps weder installiert noch getestet und macht deshalb keine Aussage zu Textqualität, Ergebnissen in Bewerbersoftware oder Geschwindigkeit.',
      'Eine App erscheint nur mit eigener PromptQuorum-Rezension. Die Empfehlungen sind nicht gegeneinander gerankt.',
    ],
  },
  mistakes: {
    title: ref.mistakes.title,
    items: [
      '**Eine kostenlose App mit einem lokalen Modell gleichsetzen.** Wohin Ihr Text geht, entscheidet das verbundene Modell.',
      '**KI-Text ungelesen versenden.** Ein Modell kann Fähigkeiten oder Zahlen ergänzen, die nicht stimmen.',
      '**Ein selbst gehostetes Werkzeug offen ins Internet stellen.** Resume Matcher hat laut [Hinweisen zu 1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0) keine Anmeldung; lassen Sie es auf dem eigenen Rechner.',
    ],
  },
  faq: {
    title: ref.faq.title,
    faqs: [
      { q: 'Welcher ist der beste lokale KI-Lebenslauf-Builder?', a: 'Reactive Resume zum Erstellen und Gestalten, Resume Matcher zum Anpassen an Stellenanzeigen und Dossier zum Verwalten der Jobsuche. Entscheidend ist, welche dieser Aufgaben Sie am meisten brauchen.' },
      { q: 'Kann ich einen Lebenslauf mit KI schreiben, ohne ihn in eine Cloud hochzuladen?', a: 'Ja. Betreiben Sie eine dieser Apps auf eigenem Computer oder Server und verbinden Sie ein lokales Modell, etwa über Ollama. Bei einem Cloud-Anbieter oder gehosteten Dienst verlässt der Text Ihren Rechner.' },
      { q: 'Sind diese Lebenslauf-Werkzeuge kostenlos?', a: 'Alle drei sind als kostenlos und quelloffen erfasst. Ein eigener Server oder ein kostenpflichtiger KI-Anbieter kann Geld kosten.' },
      { q: 'Welches lokale Modell brauche ich?', a: 'Der Hersteller von Resume Matcher führt Llama 3.2 als eine Ollama-Option auf, der Anbieter-Leitfaden von Dossier schlägt qwen2.5:7b mit etwa 6 GB Speicher vor. Beides ist kein von PromptQuorum getestetes Minimum.' },
      { q: 'Bringt mich ein KI-Lebenslauf durch die Bewerbersoftware?', a: 'Das kann kein Werkzeug versprechen. Keyword-Prüfungen zeigen Lücken zwischen Lebenslauf und Anzeige; die Entscheidung trifft der Arbeitgeber.' },
    ],
  },
  sources: {
    title: ref.sources.title,
    items: [
      '[README von Reactive Resume](https://github.com/reactive-resume/reactive-resume): Funktionen, Lizenz und KI-Anbieter.',
      '[Repository von Resume Matcher](https://github.com/srbhr/Resume-Matcher): Funktionen, Einrichtung und Lizenz.',
      '[Repository von Dossier](https://github.com/AienTech/dossier): Funktionen, Plattformen und Datenschutzhinweise.',
    ],
  },
  related: {
    title: ref.related.title,
    items: [
      '[Lokale KI zum Schreiben, für E-Mail und Dokumente im Vergleich](/power-local-llm/local-ai-writing-document-apps-compared): Funktionstabelle der Schreibwerkzeuge.',
      '[Rezension zu Reactive Resume](/power-local-llm/reactive-resume-review): Einrichtung, Datenschutz und Grenzen.',
      '[Rezension zu Resume Matcher](/power-local-llm/resume-matcher-review): Datenfluss und Einrichtung.',
      '[Rezension zu Dossier](/power-local-llm/dossier-review): vor der Installation prüfen.',
    ],
  },
  breadcrumbHome: ref.breadcrumbHome,
  aboutTerms: ['Lebenslauf', 'Lokale KI', 'Ollama'],
  labels: ref.labels,
}
