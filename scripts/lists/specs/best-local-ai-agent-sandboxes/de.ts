import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/de'

export const copy: ListCopy = {
  title: 'Beste lokale Sandboxes für KI-Agenten: klare Grenzen am eigenen Rechner',
  seoTitle: 'Lokale Sandboxes für KI-Agenten auf dem eigenen Rechner',
  metaDescription: 'KI-Agenten klare Grenzen setzen: nono, Agent Safehouse, sandboxd und ToolHive im Vergleich nach Plattform, Lizenz, Isolationsart und letztem Update.',
  twitterDescription: 'Vier Werkzeuge, die KI-Agenten und ihren Tool-Servern auf dem eigenen Rechner Grenzen setzen, mit Plattform, Lizenz und Einschränkungen laut Hersteller.',
  intro: 'Vier Werkzeuge decken die wichtigsten Wege ab, einem KI-Agenten auf dem eigenen Rechner Grenzen zu setzen: {app:nono}, {app:agent-safehouse}, {app:sandboxd} und {app:toolhive}. Zwei umschließen den Agenten, den Sie schon nutzen, eines führt Agentenaufträge in Containern aus, und eines steckt die aufgerufenen Tool-Server in Container. Die Tabelle am Ende zeigt alle {N} Einträge dieser Liste.',
  audience: 'Alle, die KI-Agenten auf dem eigenen Rechner oder Server Befehle ausführen oder Tools aufrufen lassen',
  readTime: '6 Min. Lesezeit',
  primaryTerm: 'Sandbox für KI-Agenten',
  targetKeywords: ['sandbox für ki agenten', 'ki agent sandbox', 'lokale ki sandbox', 'claude code sandbox mac', 'coding agent in sandbox ausführen', 'mcp server isolieren', 'open source agent sandbox'],
  leadAnswerBlock: '**Für einen Coding-Agenten, den Sie schon nutzen, beginnen Sie mit nono unter Mac oder Linux oder mit Agent Safehouse am Mac.** Für Agentenaufträge in Containern passt sandboxd, für MCP-Tool-Server ToolHive.',
  quickAnswer: {
    question: 'Was ist die beste lokale Sandbox für einen KI-Agenten?',
    answer: 'Das hängt davon ab, was Sie einzäunen wollen. nono und Agent Safehouse umschließen einen vorhandenen Agenten, sandboxd führt Aufträge und App-Builds in Containern aus, ToolHive startet MCP-Server in Containern.',
    bullets: [
      'Agent unter Mac oder Linux mit Netzwerkregeln und Schlüssel-Proxy: nono.',
      'Ein einzelnes Mac-Skript, das bei „alles verboten“ beginnt: Agent Safehouse.',
      'Agentenaufträge und App-Bau in getrennten Containern: sandboxd.',
      'MCP-Tool-Server in Containern: ToolHive.',
    ],
  },
  tldr: {
    title: 'Zusammenfassung',
    one: 'Vier Werkzeuge, die den Zugriff von KI-Agenten und Tool-Servern begrenzen, ausgewählt nach Methode, Plattform und Lizenz.',
    plain: 'Eine Sandbox ist ein Zaun um ein Programm. Sie legen fest, welche Ordner, Websites und Schlüssel es nutzen darf, und Betriebssystem oder Container setzen das durch. Eine Sandbox begrenzt Schäden, macht einen riskanten Agenten aber nicht sicher; lesen Sie daher, was jede offen lässt.',
    items: [
      'Hüllen für Ihren vorhandenen Agenten: {app:nono} und {app:agent-safehouse}.',
      'Container für Agentenaufträge: {app:sandboxd}. Container für Tool-Server: {app:toolhive}.',
      'Prüfen Sie bei jeder Sandbox den Netzwerk-Standard, bevor Sie sich darauf verlassen.',
      'PromptQuorum hat diese Werkzeuge weder ausgeführt noch auditiert.',
    ],
  },
  which: {
    title: 'Welche Sandbox zu Ihrem Setup passt',
    text: 'Beginnen Sie damit, was Sie einzäunen wollen.',
    items: [
      'Ein Coding-Agent im Terminal unter Linux: {app:nono}.',
      'Ein Coding-Agent oder Desktop-Client am Mac: {app:agent-safehouse} oder {app:nono}.',
      'Geplante Agenten und kleine App-Builds auf einem Server: {app:sandboxd}.',
      'MCP-Server von Dritten für Ihren KI-Client: {app:toolhive}.',
    ],
  },
  picks: [
    { slug: 'nono', role: 'Kernel-Regeln für Dateien, Netzwerk und Schlüssel', bestFor: 'Agenten unter Mac oder Linux',
      why: '**nono ist eine Apache-2.0-lizenzierte Sandbox, die einen Befehl umschließt und Datei- und Netzwerkregeln im Kernel durchsetzt.** Die [Dokumentation](https://github.com/nolabs-ai/nono) nennt macOS, Linux und Windows über WSL2, einen Proxy, der API-Schlüssel außerhalb hält, Sitzungsprotokolle und das Zurückrollen von Dateiänderungen.',
      skip: 'Beachten Sie: Das Netzwerk ist offen, bis Sie `--block-net` oder eine Domainliste setzen, und laut [Sicherheitsmodell](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx) ist nono keine virtuelle Maschine.' },
    { slug: 'agent-safehouse', role: 'Ein Mac-Skript, das alles zunächst verbietet', bestFor: 'Schlankes Setup am Mac',
      why: '**Agent Safehouse ist ein kostenloses Apache-2.0-Skript, das Coding-Agenten in einer macOS-Sandbox ausführt, die laut [Website](https://agent-safehouse.dev) mit „alles verboten“ beginnt.** Es hat Profile für Claude Code, Codex, OpenCode, Aider, Goose und Gemini CLI und lässt sich mit Homebrew installieren.',
      skip: 'Beachten Sie: nur macOS, das Netzwerk ist standardmäßig offen, und das [README](https://github.com/eugene1g/agent-safehouse) nennt es eine Härtungsschicht, keine perfekte Sicherheitsgrenze.' },
    { slug: 'sandboxd', role: 'Container für Agentenaufträge und App-Builds', bestFor: 'Selbst gehosteter Agentenserver',
      why: '**sandboxd ist eine MIT-lizenzierte Engine, die laut [Repository](https://github.com/tastyeffectco/sandboxd) jeden Auftrag und jede App in einem eigenen Container auf Ihrem Rechner ausführt.** Dazu kommen eine Web-Konsole, geplante Agenten und ein Proxy, der Modellschlüssel außerhalb der Sandbox ergänzt.',
      skip: 'Beachten Sie: Die Engine bindet den Docker-Socket ein, und laut Projekt ist die API-Anmeldung standardmäßig aus, die Trennung erfolgt über Container und ausgehender Netzverkehr ist offen.' },
    { slug: 'toolhive', role: 'Container für die MCP-Server Ihrer Agenten', bestFor: 'Tool-Server isolieren',
      why: '**ToolHive ist ein Apache-2.0-Werkzeug von Stacklok, das jeden MCP-Server in einem Container startet und mit Ihrem KI-Client verbindet.** Laut [Dokumentation](https://docs.stacklok.com/toolhive/guides-ui/network-isolation) ist die Netzwerkisolation für lokale Server standardmäßig an und erfasst HTTP- und HTTPS-Verkehr.',
      skip: 'Beachten Sie: Eingezäunt werden die Tool-Server, nicht der Agent; Docker, Podman oder Ähnliches ist nötig, und laut [README der Desktop-App](https://github.com/stacklok/toolhive-studio#privacy-and-telemetry) ist die Fehler-Telemetrie an, bis Sie sie abschalten.' },
  ],
  table: { title: 'Die Favoriten nebeneinander', text: 'Plattformen, Preis, Lizenz und letztes Update aus dem Verzeichniseintrag jedes Werkzeugs.' },
  how: {
    title: 'So wählen Sie',
    items: [
      '**Was eingezäunt wird.** Der Agent selbst, ein ganzer Auftrag oder nur die Tool-Server.',
      '**Netzwerk-Standard.** Klären Sie, ob ausgehender Verkehr gesperrt oder offen ist, bevor Sie sich darauf verlassen.',
      '**Schlüssel.** Prüfen Sie, ob der Agent API-Schlüssel lesen kann oder nur über einen Proxy nutzt.',
      '**Grenze.** Prozessregeln und Container sind schlanker als eine virtuelle Maschine und trennen schwächer.',
    ],
  },
  all: { title: 'Alle {N} Sandbox-Werkzeuge dieser Liste', text: 'Als Sandboxing markierte Verzeichniseinträge, dazu ToolHive für Tool-Server. Einträge ohne aktuelles Update tragen eine Warnung.' },
  method: {
    title: 'So haben wir ausgewählt',
    content: [
      'Ein Favorit braucht eine eigene PromptQuorum-Rezension, einen dokumentierten Weg, den Zugriff eines Agenten oder seiner Tools auf dem eigenen Rechner zu begrenzen, und ein Update in den letzten drei Monaten. Die Auswahl ist redaktionell für verschiedene Aufgaben, keine gemessene Rangliste.',
      'Die Angaben stammen aus der Rezension jedes Werkzeugs und den dort verlinkten Herstellerseiten, gelesen zwischen dem 25. Dezember 2026 und dem 2. Januar 2027. PromptQuorum hat diese Werkzeuge weder ausgeführt noch angegriffen oder auditiert und macht keine Aussage zur Stärke einer Sandbox.',
    ],
  },
  mistakes: {
    title: 'Häufige Fehler',
    items: [
      '**Annehmen, das Netzwerk sei gesperrt.** Mehrere Werkzeuge lassen ausgehenden Verkehr zu, bis Sie ihn einschränken.',
      '**Den ganzen Benutzerordner freigeben.** Öffnen Sie nur den Projektordner, den die Aufgabe braucht.',
      '**Eine Sandbox als Garantie sehen.** Sie verkleinert den möglichen Schaden; Backups und Prüfung der Änderungen bleiben wichtig.',
      '**Einen Agentenserver ohne Zugriffsschutz ins Netz stellen.** Schalten Sie zuerst die Anmeldung ein. Diese Seite ist allgemeine Information, keine Sicherheitsberatung.',
    ],
  },
  faq: {
    title: 'Häufige Fragen',
    faqs: [
      { q: 'Brauche ich eine Sandbox bei einem lokalen Modell?', a: 'Die Sandbox betrifft, was der Agent tun kann, nicht wo das Modell läuft. Auch mit lokalem Modell kann ein Agent Dateien löschen oder Websites aufrufen.' },
      { q: 'Ist ein Container so stark wie eine virtuelle Maschine?', a: 'Nein. Ein Container teilt den Kernel des Hosts. Eine virtuelle Maschine mit eigenem Kernel trennt stärker.' },
      { q: 'Welche laufen unter Windows?', a: 'ToolHive hat eine Windows-Desktop-App, sandboxd eine Windows-Vorabversion, und nono läuft über WSL2. Agent Safehouse ist für macOS.' },
      { q: 'Sind sie kostenlos?', a: 'nono und Agent Safehouse sind als kostenlos geführt. sandboxd und ToolHive sind Freemium mit Bezahlangeboten neben dem Open-Source-Kern.' },
      { q: 'Enthalten die Werkzeuge ein KI-Modell?', a: 'nono und Agent Safehouse umschließen einen Agenten, den Sie schon haben. sandboxd und ToolHive verbinden sich mit Modellen oder Clients, die Sie einrichten oder wählen.' },
      { q: 'Verdient PromptQuorum an diesen Links?', a: 'PromptQuorum hat zum Zeitpunkt der Erstellung keine Affiliate-Beziehung zu den Werkzeugen auf dieser Seite, und kein Link bringt eine Provision.' },
    ],
  },
  sources: {
    title: 'Quellen',
    items: [
      'Die Rezension jedes Werkzeugs und die beim Favoriten verlinkten Herstellerseiten, gelesen zwischen dem 25. Dezember 2026 und dem 2. Januar 2027.',
      '[PromptQuorum-Verzeichnis lokaler KI-Apps](/directory): die Einträge, die diese Seite liest.',
    ],
  },
  related: {
    title: 'Weiterführende Artikel',
    items: [
      '[Lokale KI-Agenten im Vergleich](/power-local-llm/local-ai-agents-compared): die Agenten, die Sie einzäunen könnten.',
      '[Beste lokale Terminal-Coding-Agenten](/power-local-llm/best-local-terminal-coding-agents): Coding-Agenten für Ihr Terminal.',
      '[Beste lokale MCP-Server](/power-local-llm/best-local-mcp-servers): Tool-Server für Ihren KI-Client.',
    ],
  },
  breadcrumbHome: 'Startseite',
  aboutTerms: ['KI-Agenten', 'Sandboxing', 'Lokale KI'],
  labels: base.labels,
}
