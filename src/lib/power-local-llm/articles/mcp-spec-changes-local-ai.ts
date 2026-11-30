// MCP 2026-07-28: what changed and what it means for local AI users
// Slug: mcp-spec-changes-local-ai
// Sources (all read 2026-11-30): modelcontextprotocol.io 2026-07-28 changelog, transports, versioning, deprecated, Tasks overview;
// vendor docs listed in the Sources section. Client behaviour against 2026-07-28 was NOT tested; only the official TypeScript client 2.4.0
// was tested against our own server (scripts/test-mcp-spec.ts on feat/mcp-spec-2026-07-28). JSON-LD comes from page-helpers.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-30',
    dateModified: '2026-11-30',
    next_refresh_due: '2027-05-30',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/mcp-spec-changes-local-ai-hero-en.webp',
    title: 'MCP 2026-07-28: What Changed and What It Means for Local AI Users',
    seoTitle: 'MCP 2026-07-28: What Has Changed for Local AI Users',
    intro: 'The 2026-07-28 revision of the Model Context Protocol (MCP) removes the connection handshake and protocol sessions. This page lists the changes, explains the Tasks extension, and shows what they mean if you connect a local AI app or Claude to an MCP server.',
    metaDescription: 'MCP 2026-07-28 removes the handshake and sessions and moves Tasks to an extension. What changes for local AI apps and Claude, and what our server does.',
    audience: 'People who connect local AI apps or Claude to MCP servers, and people who run a small MCP server.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MCP 2026-07-28',
    targetKeywords: [
      'mcp 2026-07-28',
      'mcp spec changes',
      'mcp stateless',
      'mcp tasks extension',
      'server/discover',
    ],
    leadAnswerBlock: 'PromptQuorum runs its own free, public MCP server: [see its tools and how to connect](/mcp-stats). **MCP 2026-07-28 makes the protocol stateless: the `initialize` handshake and protocol sessions are gone, and each request states its own protocol version. If your client or server supports only one of the two styles, check that the other side still speaks it.**',
    quickAnswerTop: {
      en: {
        question: 'What changed in MCP 2026-07-28?',
        answer: 'The handshake and protocol-level sessions were removed. Every request now carries the protocol version and client capabilities, servers must answer server/discover, and Tasks moved into an optional extension.',
        bullets: [
          'No initialize handshake and no Mcp-Session-Id.',
          'New required method: server/discover.',
          'Roots, Sampling and Logging are deprecated.',
        ],
        updatedDate: '2026-11',
      },
    },
    toc: [
      {
        label: 'Key Takeaways',
        anchor: 'tldr',
      },
      {
        label: 'What Changed',
        anchor: 'what-changed',
      },
      {
        label: 'What Tasks Are',
        anchor: 'tasks',
      },
      {
        label: 'Connecting Local AI Apps and Claude',
        anchor: 'clients',
      },
      {
        label: 'What the PromptQuorum Server Does',
        anchor: 'promptquorum-server',
      },
      {
        label: 'Frequently Asked Questions',
        anchor: 'faq',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'Related Reading',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Key Takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MCP 2026-07-28 replaces the connection handshake with self-contained requests.',
          },
          {
            type: 'plain-terms',
            text: 'Older MCP connections began with a greeting that both sides remembered. In the new version each request explains itself, so a server does not have to remember you.',
          },
        ],
        items: [
          'Requests carry the protocol version and client capabilities in a `_meta` field.',
          'Servers that need to remember something between calls pass an explicit ID as a normal tool argument.',
          'Tasks is now an optional extension for work that takes long.',
          'Servers may serve old and new clients on the same address.',
        ],
      },
      whatChanged: {
        id: 'what-changed',
        title: 'What Changed',
        content: [
          '**The comparison below sets MCP 2026-07-28 against the previous revision, 2025-11-25, as described in the official changelog.**',
        ],
        columns: [
          'Topic',
          '2025-11-25 and earlier',
          '2026-07-28',
        ],
        rows: [
          {
            Topic: 'Connection start',
            '2025-11-25 and earlier': '`initialize` handshake',
            '2026-07-28': 'No handshake',
          },
          {
            Topic: 'Sessions',
            '2025-11-25 and earlier': '`Mcp-Session-Id` header',
            '2026-07-28': 'No protocol sessions',
          },
          {
            Topic: 'Version and capabilities',
            '2025-11-25 and earlier': 'Agreed once at the start',
            '2026-07-28': 'Sent with every request',
          },
          {
            Topic: 'Server information',
            '2025-11-25 and earlier': 'Returned by `initialize`',
            '2026-07-28': '`server/discover`',
          },
          {
            Topic: 'HTTP headers',
            '2025-11-25 and earlier': 'No method or name headers',
            '2026-07-28': '`Mcp-Method`, `Mcp-Name`',
          },
          {
            Topic: 'Change notifications',
            '2025-11-25 and earlier': 'HTTP GET stream',
            '2026-07-28': '`subscriptions/listen`',
          },
          {
            Topic: 'Caching hints',
            '2025-11-25 and earlier': 'None required',
            '2026-07-28': '`ttlMs`, `cacheScope`',
          },
          {
            Topic: 'Unknown resource',
            '2025-11-25 and earlier': 'Error `-32002`',
            '2026-07-28': 'Error `-32602`',
          },
          {
            Topic: 'Tasks',
            '2025-11-25 and earlier': 'Experimental, in the core',
            '2026-07-28': 'Optional extension',
          },
        ],
        note: 'Also removed: `ping`, `logging/setLevel` and resuming a broken stream. Roots, Sampling, Logging, the HTTP+SSE transport and Dynamic Client Registration are listed as deprecated.',
      },
      tasks: {
        id: 'tasks',
        title: 'What Tasks Are and When a Server Needs Them',
        content: [
          '**Tasks let a server answer with a task handle instead of blocking until the work is finished.** The client then polls with `tasks/get`, can send input with `tasks/update`, and can stop it with `tasks/cancel`.',
          'A server needs Tasks when a tool call can run for a long time or must wait for a person; the official overview names CI pipelines, batch processing and human approvals. A server whose tools only look up data and answer at once gains little from it.',
          'Tasks is the extension `io.modelcontextprotocol/tasks`. It is used only when both client and server declare it.',
        ],
      },
      clients: {
        id: 'clients',
        title: 'What It Means for Ollama, LM Studio and Claude',
        content: [
          '**Check your client\'s own documentation for 2026-07-28 support; a server that keeps the older handshake still works with older clients.** The table reflects vendor documentation read on 30 November 2026. We did not test these apps against the new revision.',
        ],
        columns: [
          'Client',
          'How you add a remote server',
          '2026-07-28 in its docs',
        ],
        rows: [
          {
            Client: 'Claude (web, Desktop)',
            'How you add a remote server': 'Customize, Connectors, Add custom connector',
            '2026-07-28 in its docs': 'Not stated',
          },
          {
            Client: 'Claude Code',
            'How you add a remote server': '`claude mcp add --transport http`',
            '2026-07-28 in its docs': 'Stated for its v2 runtime',
          },
          {
            Client: 'ChatGPT (web)',
            'How you add a remote server': 'Plugins page, Add custom MCP server',
            '2026-07-28 in its docs': 'Not stated',
          },
          {
            Client: 'LM Studio 0.3.17+',
            'How you add a remote server': 'Edit `mcp.json`',
            '2026-07-28 in its docs': 'Not stated',
          },
          {
            Client: 'Ollama with ollmcp',
            'How you add a remote server': '`ollmcp mcp add --transport http`',
            '2026-07-28 in its docs': 'Not stated',
          },
        ],
        note: 'The Ollama documentation pages we read do not describe Ollama as an MCP client, so this route uses the open-source bridge [mcp-client-for-ollama](https://github.com/jonigl/mcp-client-for-ollama). The older [MCPHost](https://github.com/mark3labs/mcphost) bridge is archived. Anthropic says custom connectors are available on Free and paid plans, with Free limited to one.',
      },
      pqServer: {
        id: 'promptquorum-server',
        title: 'What the PromptQuorum Server Implements and Skips',
        content: [
          '**The public PromptQuorum MCP server at `https://www.promptquorum.com/api/mcp` accepts MCP 2026-07-28 requests and older `initialize`-based clients.** It needs no sign-in and allows 120 requests per minute per IP address.',
        ],
        columns: [
          'Feature',
          'Status',
        ],
        rows: [
          {
            Feature: '`server/discover` and `resultType`',
            Status: 'Implemented',
          },
          {
            Feature: '`ttlMs` and `cacheScope`',
            Status: 'Implemented, public data',
          },
          {
            Feature: '`Mcp-Method` and `Mcp-Name` checks',
            Status: 'Implemented for new requests',
          },
          {
            Feature: 'Older `initialize` clients',
            Status: 'Still supported',
          },
          {
            Feature: 'Tasks extension',
            Status: 'Skipped: tools answer directly',
          },
          {
            Feature: '`subscriptions/listen`',
            Status: 'Skipped: no change notices',
          },
          {
            Feature: 'Roots, Sampling, Logging',
            Status: 'Skipped: deprecated',
          },
        ],
        note: 'On 30 November 2026 we tested both styles against a local build of our server on a Mac (Apple Silicon) with the official TypeScript client library, version 2.4.0. See the [live tool list and usage figures](/mcp-stats).',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do old MCP clients stop working?',
            a: 'Not by itself. A server may serve both styles on one address. A server that supports only the new revision will not accept the old handshake, so it depends on the server.',
          },
          {
            q: 'Does MCP 2026-07-28 change local stdio servers?',
            a: 'Yes, the protocol change is not limited to HTTP. The specification tells clients on stdio to probe with server/discover first and fall back if the server is older.',
          },
          {
            q: 'What is server/discover?',
            a: 'A method every 2026-07-28 server must implement. It returns the supported protocol versions and capabilities. Clients may call it but do not have to.',
          },
          {
            q: 'Is MCP now unable to remember anything?',
            a: 'No. The protocol no longer keeps a session, but a server can issue its own ID that the model passes back as a normal tool argument.',
          },
          {
            q: 'Do I need to change my LM Studio configuration?',
            a: 'The LM Studio page we read describes the same mcp.json file and does not mention the new revision. We did not test the app against it.',
          },
          {
            q: 'Is Sampling gone?',
            a: 'It is deprecated, not yet removed. The specification gives the first revision released on or after 28 July 2027 as the earliest removal point for Roots, Sampling and Logging.',
          },
          {
            q: 'Does PromptQuorum use Tasks?',
            a: 'No. Its tools return their result directly, so there is no long-running work to track.',
          },
          {
            q: 'Is the PromptQuorum MCP server free?',
            a: 'Yes. It is public, read-only and needs no sign-in. A limit of 120 requests per minute per IP address applies. Your AI client may have its own price.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[MCP 2026-07-28 — official list of changes](https://modelcontextprotocol.io/specification/2026-07-28/changelog) — checked 30 November 2026.',
          '[MCP 2026-07-28 — release announcement](https://blog.modelcontextprotocol.io/posts/2026-07-28/) — checked 30 November 2026.',
          '[MCP 2026-07-28 — HTTP transport rules](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) — checked 30 November 2026.',
          '[MCP 2026-07-28 — deprecated features](https://modelcontextprotocol.io/specification/2026-07-28/deprecated) — checked 30 November 2026.',
          '[MCP 2026-07-28 — Tasks extension](https://modelcontextprotocol.io/extensions/tasks/overview) — checked 30 November 2026.',
          '[Claude custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) — checked 30 November 2026.',
          '[Claude Code MCP](https://code.claude.com/docs/en/mcp) — checked 30 November 2026.',
          '[ChatGPT custom MCP server](https://developers.openai.com/api/docs/guides/developer-mode) — checked 30 November 2026.',
          '[LM Studio MCP](https://lmstudio.ai/docs/app/mcp) — checked 30 November 2026.',
          '[Ollama docs](https://docs.ollama.com/integrations) — checked 30 November 2026.',
          '[mcp-client-for-ollama](https://github.com/jonigl/mcp-client-for-ollama) — checked 30 November 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[MCP usage and tools](/mcp-stats) — live figures and the tool list of our server.',
          '[Local AI Agents with MCP](/power-local-llm/local-ai-agents-with-mcp) — connect Ollama to MCP servers.',
          '[LocalMCP Review](/power-local-llm/localmcp-review) — a Mac app that runs a local MCP server.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-30',
    dateModified: '2026-11-30',
    next_refresh_due: '2027-05-30',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/mcp-spec-changes-local-ai-hero-de.webp',
    title: 'MCP 2026-07-28: Was sich ändert und was das für lokale KI bedeutet',
    seoTitle: 'MCP 2026-07-28: Was sich für lokale KI-Nutzer ändert',
    intro: 'Die Revision 2026-07-28 des Model Context Protocol (MCP) entfernt den Verbindungs-Handshake und die Protokollsitzungen. Diese Seite listet die Änderungen auf, erklärt die Erweiterung Tasks und zeigt, was das bedeutet, wenn Sie eine lokale KI-App oder Claude mit einem MCP-Server verbinden.',
    metaDescription: 'MCP 2026-07-28 streicht Handshake und Sitzungen und lagert Tasks aus. Was sich für lokale KI-Apps und Claude ändert und was unser MCP-Server umsetzt.',
    audience: 'Personen, die lokale KI-Apps oder Claude mit MCP-Servern verbinden oder einen kleinen MCP-Server betreiben.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MCP 2026-07-28',
    targetKeywords: [
      'mcp 2026-07-28',
      'mcp spezifikation änderungen',
      'mcp zustandslos',
      'mcp tasks erweiterung',
      'server/discover',
    ],
    leadAnswerBlock: 'PromptQuorum betreibt einen eigenen kostenlosen, öffentlichen MCP-Server: [Tools und Verbindung ansehen](/de/mcp-stats). **MCP 2026-07-28 macht das Protokoll zustandslos: Der `initialize`-Handshake und die Protokollsitzungen entfallen, und jede Anfrage nennt ihre Protokollversion selbst. Unterstützt Ihr Client oder Server nur einen der beiden Stile, prüfen Sie, ob die Gegenseite ihn noch spricht.**',
    quickAnswerTop: {
      de: {
        question: 'Was hat sich mit MCP 2026-07-28 geändert?',
        answer: 'Handshake und Protokollsitzungen wurden entfernt. Jede Anfrage enthält jetzt Protokollversion und Client-Fähigkeiten, Server müssen server/discover beantworten, und Tasks ist eine optionale Erweiterung.',
        bullets: [
          'Kein initialize-Handshake und keine Mcp-Session-Id.',
          'Neue Pflichtmethode: server/discover.',
          'Roots, Sampling und Logging sind abgekündigt.',
        ],
        updatedDate: '2026-11',
      },
    },
    toc: [
      {
        label: 'Zusammenfassung',
        anchor: 'tldr',
      },
      {
        label: 'Was sich geändert hat',
        anchor: 'what-changed',
      },
      {
        label: 'Was Tasks sind',
        anchor: 'tasks',
      },
      {
        label: 'Lokale KI-Apps und Claude verbinden',
        anchor: 'clients',
      },
      {
        label: 'Was der PromptQuorum-Server umsetzt',
        anchor: 'promptquorum-server',
      },
      {
        label: 'Häufig gestellte Fragen',
        anchor: 'faq',
      },
      {
        label: 'Quellen',
        anchor: 'sources',
      },
      {
        label: 'Weiterführende Artikel',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MCP 2026-07-28 ersetzt den Verbindungs-Handshake durch in sich vollständige Anfragen.',
          },
          {
            type: 'plain-terms',
            text: 'Ältere MCP-Verbindungen begannen mit einer Begrüßung, die sich beide Seiten merkten. In der neuen Version erklärt sich jede Anfrage selbst, sodass sich der Server nichts über Sie merken muss.',
          },
        ],
        items: [
          'Anfragen übertragen Protokollversion und Client-Fähigkeiten im Feld `_meta`.',
          'Server, die sich zwischen Aufrufen etwas merken müssen, übergeben eine ausdrückliche ID als normales Tool-Argument.',
          'Tasks ist jetzt eine optionale Erweiterung für lang laufende Arbeiten.',
          'Server dürfen alte und neue Clients unter derselben Adresse bedienen.',
        ],
      },
      whatChanged: {
        id: 'what-changed',
        title: 'Was sich geändert hat',
        content: [
          '**Der Vergleich stellt MCP 2026-07-28 der vorherigen Revision 2025-11-25 gegenüber, wie im offiziellen Änderungsprotokoll beschrieben.**',
        ],
        columns: [
          'Thema',
          'Bis 2025-11-25',
          '2026-07-28',
        ],
        rows: [
          {
            Thema: 'Verbindungsaufbau',
            'Bis 2025-11-25': '`initialize`-Handshake',
            '2026-07-28': 'Kein Handshake',
          },
          {
            Thema: 'Sitzungen',
            'Bis 2025-11-25': 'Header `Mcp-Session-Id`',
            '2026-07-28': 'Keine Protokollsitzungen',
          },
          {
            Thema: 'Version und Fähigkeiten',
            'Bis 2025-11-25': 'Einmal zu Beginn vereinbart',
            '2026-07-28': 'In jeder Anfrage',
          },
          {
            Thema: 'Serverinformationen',
            'Bis 2025-11-25': 'Antwort auf `initialize`',
            '2026-07-28': '`server/discover`',
          },
          {
            Thema: 'HTTP-Header',
            'Bis 2025-11-25': 'Ohne Methoden-/Namens-Header',
            '2026-07-28': '`Mcp-Method`, `Mcp-Name`',
          },
          {
            Thema: 'Änderungsmeldungen',
            'Bis 2025-11-25': 'HTTP-GET-Stream',
            '2026-07-28': '`subscriptions/listen`',
          },
          {
            Thema: 'Cache-Hinweise',
            'Bis 2025-11-25': 'Nicht vorgeschrieben',
            '2026-07-28': '`ttlMs`, `cacheScope`',
          },
          {
            Thema: 'Unbekannte Ressource',
            'Bis 2025-11-25': 'Fehler `-32002`',
            '2026-07-28': 'Fehler `-32602`',
          },
          {
            Thema: 'Tasks',
            'Bis 2025-11-25': 'Experimentell, im Kern',
            '2026-07-28': 'Optionale Erweiterung',
          },
        ],
        note: 'Ebenfalls entfernt: `ping`, `logging/setLevel` und das Fortsetzen eines abgebrochenen Streams. Roots, Sampling, Logging, der Transport HTTP+SSE und Dynamic Client Registration gelten als abgekündigt.',
      },
      tasks: {
        id: 'tasks',
        title: 'Was Tasks sind und wann ein Server sie braucht',
        content: [
          '**Mit Tasks antwortet ein Server mit einer Aufgabenkennung, statt zu blockieren, bis die Arbeit fertig ist.** Der Client fragt dann mit `tasks/get` nach, kann mit `tasks/update` Eingaben senden und die Aufgabe mit `tasks/cancel` abbrechen.',
          'Ein Server braucht Tasks, wenn ein Tool-Aufruf lange läuft oder auf einen Menschen warten muss; die offizielle Übersicht nennt CI-Pipelines, Stapelverarbeitung und menschliche Freigaben. Ein Server, dessen Tools nur Daten nachschlagen und sofort antworten, gewinnt dadurch wenig.',
          'Tasks ist die Erweiterung `io.modelcontextprotocol/tasks`. Sie wird nur genutzt, wenn Client und Server sie angeben.',
        ],
      },
      clients: {
        id: 'clients',
        title: 'Was das für Ollama, LM Studio und Claude bedeutet',
        content: [
          '**Prüfen Sie in der Dokumentation Ihres Clients, ob er 2026-07-28 unterstützt; ein Server, der den alten Handshake beibehält, funktioniert weiter mit älteren Clients.** Die Tabelle beruht auf Anbieterdokumentation, gelesen am 30. November 2026. Wir haben diese Apps nicht mit der neuen Revision getestet.',
        ],
        columns: [
          'Client',
          'Remote-Server hinzufügen',
          '2026-07-28 in der Doku',
        ],
        rows: [
          {
            Client: 'Claude (Web, Desktop)',
            'Remote-Server hinzufügen': 'Customize, Connectors, Add custom connector',
            '2026-07-28 in der Doku': 'Nicht angegeben',
          },
          {
            Client: 'Claude Code',
            'Remote-Server hinzufügen': '`claude mcp add --transport http`',
            '2026-07-28 in der Doku': 'Für die v2-Laufzeit genannt',
          },
          {
            Client: 'ChatGPT (Web)',
            'Remote-Server hinzufügen': 'Seite Plugins, Add custom MCP server',
            '2026-07-28 in der Doku': 'Nicht angegeben',
          },
          {
            Client: 'LM Studio 0.3.17+',
            'Remote-Server hinzufügen': '`mcp.json` bearbeiten',
            '2026-07-28 in der Doku': 'Nicht angegeben',
          },
          {
            Client: 'Ollama mit ollmcp',
            'Remote-Server hinzufügen': '`ollmcp mcp add --transport http`',
            '2026-07-28 in der Doku': 'Nicht angegeben',
          },
        ],
        note: 'Die von uns gelesenen Ollama-Dokumentationsseiten beschreiben Ollama nicht als MCP-Client, daher nutzt dieser Weg die Open-Source-Brücke [mcp-client-for-ollama](https://github.com/jonigl/mcp-client-for-ollama). Die ältere Brücke [MCPHost](https://github.com/mark3labs/mcphost) ist archiviert. Laut Anthropic gibt es eigene Connectors in Free- und Bezahltarifen, bei Free ist es einer.',
      },
      pqServer: {
        id: 'promptquorum-server',
        title: 'Was der PromptQuorum-Server umsetzt und weglässt',
        content: [
          '**Der öffentliche PromptQuorum-MCP-Server unter `https://www.promptquorum.com/api/mcp` nimmt Anfragen nach MCP 2026-07-28 und ältere Clients mit `initialize` an.** Er verlangt keine Anmeldung und erlaubt 120 Anfragen pro Minute und IP-Adresse.',
        ],
        columns: [
          'Funktion',
          'Status',
        ],
        rows: [
          {
            Funktion: '`server/discover` und `resultType`',
            Status: 'Umgesetzt',
          },
          {
            Funktion: '`ttlMs` und `cacheScope`',
            Status: 'Umgesetzt, öffentliche Daten',
          },
          {
            Funktion: 'Prüfung von `Mcp-Method`/`Mcp-Name`',
            Status: 'Umgesetzt für neue Anfragen',
          },
          {
            Funktion: 'Ältere `initialize`-Clients',
            Status: 'Weiter unterstützt',
          },
          {
            Funktion: 'Erweiterung Tasks',
            Status: 'Weggelassen: direkte Antworten',
          },
          {
            Funktion: '`subscriptions/listen`',
            Status: 'Weggelassen: keine Meldungen',
          },
          {
            Funktion: 'Roots, Sampling, Logging',
            Status: 'Weggelassen: abgekündigt',
          },
        ],
        note: 'Beide Stile haben wir am 30. November 2026 mit der offiziellen TypeScript-Client-Bibliothek, Version 2.4.0, gegen einen lokalen Build unseres Servers auf einem Mac (Apple Silicon) getestet. Siehe die [Tool-Liste und aktuellen Nutzungszahlen](/de/mcp-stats).',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktionieren alte MCP-Clients nicht mehr?',
            a: 'Nicht automatisch. Ein Server darf beide Stile unter einer Adresse bedienen. Ein Server nur für die neue Revision nimmt den alten Handshake nicht an; es kommt also auf den Server an.',
          },
          {
            q: 'Betrifft MCP 2026-07-28 auch lokale stdio-Server?',
            a: 'Ja, die Änderung gilt nicht nur für HTTP. Laut Spezifikation fragen Clients über stdio zuerst server/discover ab und weichen bei älteren Servern auf den alten Weg aus.',
          },
          {
            q: 'Was ist server/discover?',
            a: 'Eine Methode, die jeder Server nach 2026-07-28 anbieten muss. Sie liefert unterstützte Protokollversionen und Fähigkeiten. Clients dürfen sie aufrufen, müssen aber nicht.',
          },
          {
            q: 'Kann sich MCP jetzt nichts mehr merken?',
            a: 'Doch. Das Protokoll führt keine Sitzung mehr, aber ein Server kann eine eigene ID vergeben, die das Modell als normales Tool-Argument zurückgibt.',
          },
          {
            q: 'Muss ich meine LM-Studio-Konfiguration ändern?',
            a: 'Die von uns gelesene LM-Studio-Seite beschreibt dieselbe Datei mcp.json und erwähnt die neue Revision nicht. Wir haben die App nicht damit getestet.',
          },
          {
            q: 'Ist Sampling verschwunden?',
            a: 'Es ist abgekündigt, aber noch nicht entfernt. Als frühesten Entfernungszeitpunkt für Roots, Sampling und Logging nennt die Spezifikation die erste Revision ab dem 28. Juli 2027.',
          },
          {
            q: 'Nutzt PromptQuorum Tasks?',
            a: 'Nein. Die Tools liefern ihr Ergebnis direkt, es gibt also keine lange laufende Arbeit zu verfolgen.',
          },
          {
            q: 'Ist der PromptQuorum-MCP-Server kostenlos?',
            a: 'Ja. Er ist öffentlich, schreibgeschützt und ohne Anmeldung nutzbar. Es gilt ein Limit von 120 Anfragen pro Minute und IP-Adresse. Ihr KI-Client kann eigene Kosten haben.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[MCP 2026-07-28 — offizielle Änderungsliste](https://modelcontextprotocol.io/specification/2026-07-28/changelog) — geprüft am 30. November 2026.',
          '[MCP 2026-07-28 — Ankündigung der Version](https://blog.modelcontextprotocol.io/posts/2026-07-28/) — geprüft am 30. November 2026.',
          '[MCP 2026-07-28 — Regeln für den HTTP-Transport](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) — geprüft am 30. November 2026.',
          '[MCP 2026-07-28 — abgekündigte Funktionen](https://modelcontextprotocol.io/specification/2026-07-28/deprecated) — geprüft am 30. November 2026.',
          '[MCP 2026-07-28 — Erweiterung Tasks](https://modelcontextprotocol.io/extensions/tasks/overview) — geprüft am 30. November 2026.',
          '[Claude custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) — geprüft am 30. November 2026.',
          '[Claude Code MCP](https://code.claude.com/docs/en/mcp) — geprüft am 30. November 2026.',
          '[ChatGPT custom MCP server](https://developers.openai.com/api/docs/guides/developer-mode) — geprüft am 30. November 2026.',
          '[LM Studio MCP](https://lmstudio.ai/docs/app/mcp) — geprüft am 30. November 2026.',
          '[Ollama docs](https://docs.ollama.com/integrations) — geprüft am 30. November 2026.',
          '[mcp-client-for-ollama](https://github.com/jonigl/mcp-client-for-ollama) — geprüft am 30. November 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[MCP-Nutzung und Tools](/de/mcp-stats) — aktuelle Zahlen und Tool-Liste unseres Servers.',
          '[Lokale KI-Agenten mit MCP](/de/power-local-llm/local-ai-agents-with-mcp) — Ollama mit MCP-Servern verbinden.',
          '[LocalMCP im Test](/de/power-local-llm/localmcp-review) — eine Mac-App mit lokalem MCP-Server.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-30',
    dateModified: '2026-11-30',
    next_refresh_due: '2027-05-30',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/mcp-spec-changes-local-ai-hero-es.webp',
    title: 'MCP 2026-07-28: qué cambió y qué significa para la IA local',
    seoTitle: 'MCP 2026-07-28: qué cambió para usar la IA local',
    intro: 'La revisión 2026-07-28 del Model Context Protocol (MCP) elimina el saludo inicial de conexión y las sesiones del protocolo. Esta página enumera los cambios, explica la extensión Tasks y muestra qué implican si conectas una app de IA local o Claude a un servidor MCP.',
    metaDescription: 'MCP 2026-07-28 elimina el saludo inicial y las sesiones y convierte Tasks en extensión. Qué cambia para tu IA local y Claude y qué hace nuestro servidor.',
    audience: 'Quienes conectan apps de IA local o Claude a servidores MCP, o mantienen un servidor MCP pequeño.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MCP 2026-07-28',
    targetKeywords: [
      'mcp 2026-07-28',
      'cambios especificación mcp',
      'mcp sin estado',
      'extensión tasks mcp',
      'server/discover',
    ],
    leadAnswerBlock: 'PromptQuorum tiene su propio servidor MCP público y gratuito: [ver sus herramientas y cómo conectarse](/es/mcp-stats). **MCP 2026-07-28 hace que el protocolo no tenga estado: desaparecen el saludo `initialize` y las sesiones, y cada solicitud indica su propia versión del protocolo. Si tu cliente o servidor solo admite uno de los dos estilos, comprueba que el otro lado aún lo hable.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué cambió en MCP 2026-07-28?',
        answer: 'Se eliminaron el saludo inicial y las sesiones del protocolo. Cada solicitud incluye ahora la versión y las capacidades del cliente, los servidores deben responder a server/discover y Tasks pasó a ser una extensión opcional.',
        bullets: [
          'Sin saludo initialize ni Mcp-Session-Id.',
          'Nuevo método obligatorio: server/discover.',
          'Roots, Sampling y Logging quedan obsoletos.',
        ],
        updatedDate: '2026-11',
      },
    },
    toc: [
      {
        label: 'Puntos clave',
        anchor: 'tldr',
      },
      {
        label: 'Qué cambió',
        anchor: 'what-changed',
      },
      {
        label: 'Qué son las Tasks',
        anchor: 'tasks',
      },
      {
        label: 'Conectar apps de IA local y Claude',
        anchor: 'clients',
      },
      {
        label: 'Qué hace el servidor de PromptQuorum',
        anchor: 'promptquorum-server',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: 'faq',
      },
      {
        label: 'Fuentes',
        anchor: 'sources',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MCP 2026-07-28 sustituye el saludo de conexión por solicitudes autosuficientes.',
          },
          {
            type: 'plain-terms',
            text: 'Las conexiones MCP anteriores empezaban con un saludo que ambos lados recordaban. En la nueva versión cada solicitud se explica sola, así que el servidor no necesita recordarte.',
          },
        ],
        items: [
          'Las solicitudes llevan la versión del protocolo y las capacidades del cliente en el campo `_meta`.',
          'Los servidores que necesitan recordar algo entre llamadas pasan un ID explícito como un argumento normal de herramienta.',
          'Tasks es ahora una extensión opcional para trabajos largos.',
          'Un servidor puede atender clientes antiguos y nuevos en la misma dirección.',
        ],
      },
      whatChanged: {
        id: 'what-changed',
        title: 'Qué cambió',
        content: [
          '**La comparación enfrenta MCP 2026-07-28 con la revisión anterior, 2025-11-25, según el registro de cambios oficial.**',
        ],
        columns: [
          'Tema',
          'Hasta 2025-11-25',
          '2026-07-28',
        ],
        rows: [
          {
            Tema: 'Inicio de conexión',
            'Hasta 2025-11-25': 'Saludo `initialize`',
            '2026-07-28': 'Sin saludo',
          },
          {
            Tema: 'Sesiones',
            'Hasta 2025-11-25': 'Cabecera `Mcp-Session-Id`',
            '2026-07-28': 'Sin sesiones de protocolo',
          },
          {
            Tema: 'Versión y capacidades',
            'Hasta 2025-11-25': 'Se acuerdan al inicio',
            '2026-07-28': 'En cada solicitud',
          },
          {
            Tema: 'Datos del servidor',
            'Hasta 2025-11-25': 'Respuesta a `initialize`',
            '2026-07-28': '`server/discover`',
          },
          {
            Tema: 'Cabeceras HTTP',
            'Hasta 2025-11-25': 'Sin método ni nombre',
            '2026-07-28': '`Mcp-Method`, `Mcp-Name`',
          },
          {
            Tema: 'Avisos de cambios',
            'Hasta 2025-11-25': 'Flujo HTTP GET',
            '2026-07-28': '`subscriptions/listen`',
          },
          {
            Tema: 'Indicaciones de caché',
            'Hasta 2025-11-25': 'No obligatorias',
            '2026-07-28': '`ttlMs`, `cacheScope`',
          },
          {
            Tema: 'Recurso desconocido',
            'Hasta 2025-11-25': 'Error `-32002`',
            '2026-07-28': 'Error `-32602`',
          },
          {
            Tema: 'Tasks',
            'Hasta 2025-11-25': 'Experimental, en el núcleo',
            '2026-07-28': 'Extensión opcional',
          },
        ],
        note: 'También se eliminan `ping`, `logging/setLevel` y la reanudación de un flujo cortado. Roots, Sampling, Logging, el transporte HTTP+SSE y Dynamic Client Registration figuran como obsoletos.',
      },
      tasks: {
        id: 'tasks',
        title: 'Qué son las Tasks y cuándo las necesita un servidor',
        content: [
          '**Con Tasks, un servidor responde con un identificador de tarea en lugar de bloquear hasta terminar el trabajo.** El cliente consulta con `tasks/get`, puede enviar datos con `tasks/update` y detenerla con `tasks/cancel`.',
          'Un servidor necesita Tasks cuando una llamada puede tardar mucho o debe esperar a una persona; la guía oficial menciona pipelines de CI, procesos por lotes y aprobaciones humanas. Un servidor cuyas herramientas solo consultan datos y responden al momento gana poco.',
          'Tasks es la extensión `io.modelcontextprotocol/tasks`. Solo se usa si cliente y servidor la declaran.',
        ],
      },
      clients: {
        id: 'clients',
        title: 'Qué significa para Ollama, LM Studio y Claude',
        content: [
          '**Revisa en la documentación de tu cliente si admite 2026-07-28; un servidor que conserva el saludo antiguo sigue funcionando con clientes anteriores.** La tabla refleja la documentación de cada proveedor leída el 30 de noviembre de 2026. No probamos estas apps con la nueva revisión.',
        ],
        columns: [
          'Cliente',
          'Cómo añadir un servidor',
          '2026-07-28 en su doc',
        ],
        rows: [
          {
            Cliente: 'Claude (web, Desktop)',
            'Cómo añadir un servidor': 'Customize, Connectors, Add custom connector',
            '2026-07-28 en su doc': 'No se indica',
          },
          {
            Cliente: 'Claude Code',
            'Cómo añadir un servidor': '`claude mcp add --transport http`',
            '2026-07-28 en su doc': 'Indicado para su runtime v2',
          },
          {
            Cliente: 'ChatGPT (web)',
            'Cómo añadir un servidor': 'Página Plugins, Add custom MCP server',
            '2026-07-28 en su doc': 'No se indica',
          },
          {
            Cliente: 'LM Studio 0.3.17+',
            'Cómo añadir un servidor': 'Editar `mcp.json`',
            '2026-07-28 en su doc': 'No se indica',
          },
          {
            Cliente: 'Ollama con ollmcp',
            'Cómo añadir un servidor': '`ollmcp mcp add --transport http`',
            '2026-07-28 en su doc': 'No se indica',
          },
        ],
        note: 'Las páginas de documentación de Ollama que leímos no describen a Ollama como cliente MCP, por eso esta vía usa el puente de código abierto [mcp-client-for-ollama](https://github.com/jonigl/mcp-client-for-ollama). El puente anterior, [MCPHost](https://github.com/mark3labs/mcphost), está archivado. Según Anthropic, los conectores propios están en planes Free y de pago; Free permite uno.',
      },
      pqServer: {
        id: 'promptquorum-server',
        title: 'Qué implementa y qué omite el servidor de PromptQuorum',
        content: [
          '**El servidor MCP público de PromptQuorum en `https://www.promptquorum.com/api/mcp` acepta solicitudes MCP 2026-07-28 y clientes antiguos basados en `initialize`.** No pide inicio de sesión y permite 120 solicitudes por minuto y dirección IP.',
        ],
        columns: [
          'Función',
          'Estado',
        ],
        rows: [
          {
            'Función': '`server/discover` y `resultType`',
            Estado: 'Implementado',
          },
          {
            'Función': '`ttlMs` y `cacheScope`',
            Estado: 'Implementado, datos públicos',
          },
          {
            'Función': 'Control de `Mcp-Method`/`Mcp-Name`',
            Estado: 'En solicitudes nuevas',
          },
          {
            'Función': 'Clientes antiguos con `initialize`',
            Estado: 'Siguen admitidos',
          },
          {
            'Función': 'Extensión Tasks',
            Estado: 'Omitida: respuesta directa',
          },
          {
            'Función': '`subscriptions/listen`',
            Estado: 'Omitida: sin avisos',
          },
          {
            'Función': 'Roots, Sampling, Logging',
            Estado: 'Omitidos: obsoletos',
          },
        ],
        note: 'El 30 de noviembre de 2026 probamos ambos estilos contra una compilación local de nuestro servidor en un Mac (Apple Silicon) con la biblioteca cliente oficial de TypeScript, versión 2.4.0. Consulta la [lista de herramientas y las cifras de uso](/es/mcp-stats).',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Dejan de funcionar los clientes MCP antiguos?',
            a: 'No por sí solo. Un servidor puede atender ambos estilos en una dirección. Uno que solo admita la nueva revisión no aceptará el saludo antiguo, así que depende del servidor.',
          },
          {
            q: '¿MCP 2026-07-28 afecta a los servidores locales stdio?',
            a: 'Sí, el cambio no se limita a HTTP. La especificación indica que por stdio el cliente pruebe primero server/discover y retroceda si el servidor es anterior.',
          },
          {
            q: '¿Qué es server/discover?',
            a: 'Un método que todo servidor 2026-07-28 debe implementar. Devuelve las versiones y capacidades admitidas. El cliente puede llamarlo, pero no está obligado.',
          },
          {
            q: '¿MCP ya no puede recordar nada?',
            a: 'Sí puede. El protocolo ya no mantiene sesión, pero un servidor puede emitir su propio ID, que el modelo devuelve como argumento normal.',
          },
          {
            q: '¿Debo cambiar mi configuración de LM Studio?',
            a: 'La página de LM Studio que leímos describe el mismo archivo mcp.json y no menciona la nueva revisión. No probamos la app con ella.',
          },
          {
            q: '¿Ha desaparecido Sampling?',
            a: 'Está obsoleto, pero aún no eliminado. La especificación fija como momento más temprano para eliminar Roots, Sampling y Logging la primera revisión publicada desde el 28 de julio de 2027.',
          },
          {
            q: '¿PromptQuorum usa Tasks?',
            a: 'No. Sus herramientas devuelven el resultado directamente, así que no hay trabajos largos que seguir.',
          },
          {
            q: '¿Es gratis el servidor MCP de PromptQuorum?',
            a: 'Sí. Es público, de solo lectura y sin inicio de sesión, con un límite de 120 solicitudes por minuto e IP. Tu cliente de IA puede tener su propio precio.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[MCP 2026-07-28 — lista oficial de cambios](https://modelcontextprotocol.io/specification/2026-07-28/changelog) — consultado el 30 de noviembre de 2026.',
          '[MCP 2026-07-28 — anuncio de la versión](https://blog.modelcontextprotocol.io/posts/2026-07-28/) — consultado el 30 de noviembre de 2026.',
          '[MCP 2026-07-28 — reglas del transporte HTTP](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) — consultado el 30 de noviembre de 2026.',
          '[MCP 2026-07-28 — funciones obsoletas](https://modelcontextprotocol.io/specification/2026-07-28/deprecated) — consultado el 30 de noviembre de 2026.',
          '[MCP 2026-07-28 — extensión Tasks](https://modelcontextprotocol.io/extensions/tasks/overview) — consultado el 30 de noviembre de 2026.',
          '[Claude custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) — consultado el 30 de noviembre de 2026.',
          '[Claude Code MCP](https://code.claude.com/docs/en/mcp) — consultado el 30 de noviembre de 2026.',
          '[ChatGPT custom MCP server](https://developers.openai.com/api/docs/guides/developer-mode) — consultado el 30 de noviembre de 2026.',
          '[LM Studio MCP](https://lmstudio.ai/docs/app/mcp) — consultado el 30 de noviembre de 2026.',
          '[Ollama docs](https://docs.ollama.com/integrations) — consultado el 30 de noviembre de 2026.',
          '[mcp-client-for-ollama](https://github.com/jonigl/mcp-client-for-ollama) — consultado el 30 de noviembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Uso y herramientas MCP](/es/mcp-stats) — cifras actuales y lista de herramientas de nuestro servidor.',
          '[Agentes de IA local con MCP](/es/power-local-llm/local-ai-agents-with-mcp) — conecta Ollama con servidores MCP.',
          '[Análisis de LocalMCP](/es/power-local-llm/localmcp-review) — una app de Mac con servidor MCP local.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-30',
    dateModified: '2026-11-30',
    next_refresh_due: '2027-05-30',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/mcp-spec-changes-local-ai-hero-fr.webp',
    title: 'MCP 2026-07-28 : ce qui change pour l’IA locale',
    seoTitle: 'MCP 2026-07-28 : les changements pour l’IA locale',
    intro: 'La révision 2026-07-28 du Model Context Protocol (MCP) supprime la poignée de main de connexion et les sessions de protocole. Cette page liste les changements, explique l’extension Tasks et leur effet si vous reliez une application d’IA locale ou Claude à un serveur MCP.',
    metaDescription: 'MCP 2026-07-28 supprime la poignée de main et les sessions et fait de Tasks une extension. L’effet sur votre IA locale et Claude, et notre serveur.',
    audience: 'Les personnes qui relient des applications d’IA locale ou Claude à des serveurs MCP, ou qui exploitent un petit serveur MCP.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MCP 2026-07-28',
    targetKeywords: [
      'mcp 2026-07-28',
      'changements spécification mcp',
      'mcp sans état',
      'extension tasks mcp',
      'server/discover',
    ],
    leadAnswerBlock: 'PromptQuorum exploite son propre serveur MCP public et gratuit : [voir ses outils et comment s’y connecter](/fr/mcp-stats). **MCP 2026-07-28 rend le protocole sans état : la poignée de main `initialize` et les sessions disparaissent, et chaque requête indique sa version du protocole. Si votre client ou serveur ne gère qu’un des deux styles, vérifiez que l’autre côté le parle encore.**',
    quickAnswerTop: {
      fr: {
        question: 'Qu’est-ce qui change avec MCP 2026-07-28 ?',
        answer: 'La poignée de main et les sessions de protocole sont supprimées. Chaque requête porte désormais la version et les capacités du client, les serveurs doivent répondre à server/discover et Tasks devient une extension facultative.',
        bullets: [
          'Plus de initialize ni de Mcp-Session-Id.',
          'Nouvelle méthode obligatoire : server/discover.',
          'Roots, Sampling et Logging sont dépréciés.',
        ],
        updatedDate: '2026-11',
      },
    },
    toc: [
      {
        label: 'Points clés',
        anchor: 'tldr',
      },
      {
        label: 'Ce qui change',
        anchor: 'what-changed',
      },
      {
        label: 'Que sont les Tasks',
        anchor: 'tasks',
      },
      {
        label: 'Connecter l’IA locale et Claude',
        anchor: 'clients',
      },
      {
        label: 'Ce que fait le serveur PromptQuorum',
        anchor: 'promptquorum-server',
      },
      {
        label: 'Questions fréquemment posées',
        anchor: 'faq',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'À lire aussi',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MCP 2026-07-28 remplace la poignée de main par des requêtes autonomes.',
          },
          {
            type: 'plain-terms',
            text: 'Les anciennes connexions MCP commençaient par un échange que les deux côtés mémorisaient. Désormais chaque requête se suffit à elle-même : le serveur n’a pas à se souvenir de vous.',
          },
        ],
        items: [
          'Les requêtes portent la version du protocole et les capacités du client dans le champ `_meta`.',
          'Un serveur qui doit mémoriser quelque chose transmet un identifiant explicite comme argument d’outil.',
          'Tasks est désormais une extension facultative pour les travaux longs.',
          'Un serveur peut servir anciens et nouveaux clients à la même adresse.',
        ],
      },
      whatChanged: {
        id: 'what-changed',
        title: 'Ce qui change',
        content: [
          '**Le comparatif oppose MCP 2026-07-28 à la révision précédente, 2025-11-25, d’après le journal officiel des changements.**',
        ],
        columns: [
          'Sujet',
          'Jusqu’à 2025-11-25',
          '2026-07-28',
        ],
        rows: [
          {
            Sujet: 'Début de connexion',
            'Jusqu’à 2025-11-25': 'Échange `initialize`',
            '2026-07-28': 'Aucun échange',
          },
          {
            Sujet: 'Sessions',
            'Jusqu’à 2025-11-25': 'En-tête `Mcp-Session-Id`',
            '2026-07-28': 'Plus de sessions',
          },
          {
            Sujet: 'Version et capacités',
            'Jusqu’à 2025-11-25': 'Fixées au départ',
            '2026-07-28': 'Dans chaque requête',
          },
          {
            Sujet: 'Infos du serveur',
            'Jusqu’à 2025-11-25': 'Réponse à `initialize`',
            '2026-07-28': '`server/discover`',
          },
          {
            Sujet: 'En-têtes HTTP',
            'Jusqu’à 2025-11-25': 'Ni méthode ni nom',
            '2026-07-28': '`Mcp-Method`, `Mcp-Name`',
          },
          {
            Sujet: 'Avis de changement',
            'Jusqu’à 2025-11-25': 'Flux HTTP GET',
            '2026-07-28': '`subscriptions/listen`',
          },
          {
            Sujet: 'Indications de cache',
            'Jusqu’à 2025-11-25': 'Non exigées',
            '2026-07-28': '`ttlMs`, `cacheScope`',
          },
          {
            Sujet: 'Ressource inconnue',
            'Jusqu’à 2025-11-25': 'Erreur `-32002`',
            '2026-07-28': 'Erreur `-32602`',
          },
          {
            Sujet: 'Tasks',
            'Jusqu’à 2025-11-25': 'Expérimental, dans le cœur',
            '2026-07-28': 'Extension facultative',
          },
        ],
        note: 'Sont aussi supprimés : `ping`, `logging/setLevel` et la reprise d’un flux interrompu. Roots, Sampling, Logging, le transport HTTP+SSE et Dynamic Client Registration sont dépréciés.',
      },
      tasks: {
        id: 'tasks',
        title: 'Les Tasks et quand un serveur en a besoin',
        content: [
          '**Avec Tasks, un serveur renvoie un identifiant de tâche au lieu de bloquer jusqu’à la fin du travail.** Le client interroge avec `tasks/get`, peut envoyer des données avec `tasks/update` et arrêter avec `tasks/cancel`.',
          'Un serveur en a besoin quand un appel peut durer longtemps ou attendre une personne ; la présentation officielle cite les pipelines CI, les traitements par lots et les validations humaines. Si les outils ne font que lire des données et répondre aussitôt, le gain est faible.',
          'Tasks est l’extension `io.modelcontextprotocol/tasks`. Elle n’est utilisée que si le client et le serveur la déclarent.',
        ],
      },
      clients: {
        id: 'clients',
        title: 'Pour Ollama, LM Studio et Claude',
        content: [
          '**Vérifiez dans la documentation de votre client s’il gère 2026-07-28 ; un serveur qui conserve l’ancien échange fonctionne toujours avec les anciens clients.** Le tableau reflète les documentations lues le 30 novembre 2026. Nous n’avons pas testé ces applications avec la nouvelle révision.',
        ],
        columns: [
          'Client',
          'Ajouter un serveur distant',
          '2026-07-28 dans la doc',
        ],
        rows: [
          {
            Client: 'Claude (web, Desktop)',
            'Ajouter un serveur distant': 'Customize, Connectors, Add custom connector',
            '2026-07-28 dans la doc': 'Non indiqué',
          },
          {
            Client: 'Claude Code',
            'Ajouter un serveur distant': '`claude mcp add --transport http`',
            '2026-07-28 dans la doc': 'Indiqué pour le runtime v2',
          },
          {
            Client: 'ChatGPT (web)',
            'Ajouter un serveur distant': 'Page Plugins, Add custom MCP server',
            '2026-07-28 dans la doc': 'Non indiqué',
          },
          {
            Client: 'LM Studio 0.3.17+',
            'Ajouter un serveur distant': 'Modifier `mcp.json`',
            '2026-07-28 dans la doc': 'Non indiqué',
          },
          {
            Client: 'Ollama avec ollmcp',
            'Ajouter un serveur distant': '`ollmcp mcp add --transport http`',
            '2026-07-28 dans la doc': 'Non indiqué',
          },
        ],
        note: 'Les pages de documentation d’Ollama que nous avons lues ne le décrivent pas comme client MCP ; cette voie utilise donc la passerelle libre [mcp-client-for-ollama](https://github.com/jonigl/mcp-client-for-ollama). L’ancienne passerelle [MCPHost](https://github.com/mark3labs/mcphost) est archivée. Selon Anthropic, les connecteurs personnalisés existent en offre Free et payante, Free étant limité à un.',
      },
      pqServer: {
        id: 'promptquorum-server',
        title: 'Ce que le serveur PromptQuorum gère ou ignore',
        content: [
          '**Le serveur MCP public de PromptQuorum, `https://www.promptquorum.com/api/mcp`, accepte les requêtes MCP 2026-07-28 et les anciens clients fondés sur `initialize`.** Aucune connexion n’est requise ; la limite est de 120 requêtes par minute et par adresse IP.',
        ],
        columns: [
          'Fonction',
          'Statut',
        ],
        rows: [
          {
            Fonction: '`server/discover` et `resultType`',
            Statut: 'Pris en charge',
          },
          {
            Fonction: '`ttlMs` et `cacheScope`',
            Statut: 'Pris en charge, données publiques',
          },
          {
            Fonction: 'Contrôle `Mcp-Method`/`Mcp-Name`',
            Statut: 'Pour les nouvelles requêtes',
          },
          {
            Fonction: 'Anciens clients `initialize`',
            Statut: 'Toujours acceptés',
          },
          {
            Fonction: 'Extension Tasks',
            Statut: 'Écartée : réponses directes',
          },
          {
            Fonction: '`subscriptions/listen`',
            Statut: 'Écarté : aucun avis',
          },
          {
            Fonction: 'Roots, Sampling, Logging',
            Statut: 'Écartés : dépréciés',
          },
        ],
        note: 'Le 30 novembre 2026, nous avons testé les deux styles sur un build local de notre serveur, sur un Mac (Apple Silicon), avec la bibliothèque cliente TypeScript officielle, version 2.4.0. Voir la [liste des outils et les chiffres d’usage](/fr/mcp-stats).',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Les anciens clients MCP cessent-ils de fonctionner ?',
            a: 'Pas d’office. Un serveur peut gérer les deux styles à une même adresse. Un serveur limité à la nouvelle révision refusera l’ancien échange : tout dépend du serveur.',
          },
          {
            q: 'Les serveurs locaux stdio sont-ils concernés ?',
            a: 'Oui, le changement ne se limite pas à HTTP. En stdio, la spécification demande au client de tester d’abord server/discover puis de se rabattre si le serveur est ancien.',
          },
          {
            q: 'Qu’est-ce que server/discover ?',
            a: 'Une méthode que tout serveur 2026-07-28 doit proposer. Elle renvoie les versions et capacités prises en charge. Son appel par le client est facultatif.',
          },
          {
            q: 'MCP ne peut-il plus rien mémoriser ?',
            a: 'Si. Le protocole ne tient plus de session, mais un serveur peut émettre son propre identifiant, que le modèle renvoie comme argument ordinaire.',
          },
          {
            q: 'Dois-je modifier ma configuration LM Studio ?',
            a: 'La page LM Studio lue décrit le même fichier mcp.json sans citer la nouvelle révision. Nous n’avons pas testé l’application avec elle.',
          },
          {
            q: 'Sampling a-t-il disparu ?',
            a: 'Il est déprécié mais pas encore supprimé. Pour Roots, Sampling et Logging, la suppression ne peut intervenir au plus tôt qu’à la première révision publiée à partir du 28 juillet 2027.',
          },
          {
            q: 'PromptQuorum utilise-t-il Tasks ?',
            a: 'Non. Ses outils renvoient directement leur résultat ; il n’y a pas de travail long à suivre.',
          },
          {
            q: 'Le serveur MCP de PromptQuorum est-il gratuit ?',
            a: 'Oui. Il est public, en lecture seule et sans connexion, avec une limite de 120 requêtes par minute et par IP. Votre client d’IA peut avoir son propre tarif.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[MCP 2026-07-28 — liste officielle des changements](https://modelcontextprotocol.io/specification/2026-07-28/changelog) — consulté le 30 novembre 2026.',
          '[MCP 2026-07-28 — annonce de la version](https://blog.modelcontextprotocol.io/posts/2026-07-28/) — consulté le 30 novembre 2026.',
          '[MCP 2026-07-28 — règles du transport HTTP](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) — consulté le 30 novembre 2026.',
          '[MCP 2026-07-28 — fonctions dépréciées](https://modelcontextprotocol.io/specification/2026-07-28/deprecated) — consulté le 30 novembre 2026.',
          '[MCP 2026-07-28 — extension Tasks](https://modelcontextprotocol.io/extensions/tasks/overview) — consulté le 30 novembre 2026.',
          '[Claude custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) — consulté le 30 novembre 2026.',
          '[Claude Code MCP](https://code.claude.com/docs/en/mcp) — consulté le 30 novembre 2026.',
          '[ChatGPT custom MCP server](https://developers.openai.com/api/docs/guides/developer-mode) — consulté le 30 novembre 2026.',
          '[LM Studio MCP](https://lmstudio.ai/docs/app/mcp) — consulté le 30 novembre 2026.',
          '[Ollama docs](https://docs.ollama.com/integrations) — consulté le 30 novembre 2026.',
          '[mcp-client-for-ollama](https://github.com/jonigl/mcp-client-for-ollama) — consulté le 30 novembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Usage et outils MCP](/fr/mcp-stats) — chiffres actuels et liste des outils de notre serveur.',
          '[Agents d’IA locale avec MCP](/fr/power-local-llm/local-ai-agents-with-mcp) — relier Ollama à des serveurs MCP.',
          '[Test de LocalMCP](/fr/power-local-llm/localmcp-review) — une app Mac avec serveur MCP local.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-30',
    dateModified: '2026-11-30',
    next_refresh_due: '2027-05-30',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/mcp-spec-changes-local-ai-hero-ja.webp',
    title: 'MCP 2026-07-28：変更点とローカルAIユーザーへの影響',
    seoTitle: 'MCP 2026-07-28の変更点とローカルAI',
    intro: 'Model Context Protocol（MCP）の2026-07-28版では、接続時のハンドシェイクとプロトコルのセッションが廃止されました。このページでは変更点とTasks拡張を説明し、ローカルAIアプリやClaudeをMCPサーバーにつなぐ場合の影響を示します。',
    metaDescription: 'MCP 2026-07-28はハンドシェイクとセッションを廃止し、Tasksを拡張機能に移しました。ローカルAIアプリやClaudeへの影響と、当サイトのMCPサーバーの対応を解説します。',
    audience: 'ローカルAIアプリやClaudeをMCPサーバーに接続する方、小規模なMCPサーバーを運用する方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MCP 2026-07-28',
    targetKeywords: [
      'mcp 2026-07-28',
      'mcp 仕様変更',
      'mcp ステートレス',
      'mcp tasks 拡張',
      'server/discover',
    ],
    leadAnswerBlock: 'PromptQuorumは独自の無料公開MCPサーバーを運営しています：[ツール一覧と接続方法を見る](/ja/mcp-stats)。**MCP 2026-07-28ではプロトコルがステートレスになりました。`initialize`ハンドシェイクとセッションがなくなり、各リクエストが自分のプロトコルバージョンを示します。クライアントかサーバーが片方の方式にしか対応していない場合は、相手がその方式に対応しているか確認してください。**',
    quickAnswerTop: {
      ja: {
        question: 'MCP 2026-07-28で何が変わりましたか？',
        answer: 'ハンドシェイクとプロトコルのセッションが廃止されました。各リクエストがバージョンとクライアント機能を含み、サーバーはserver/discoverへの応答が必須になり、Tasksは任意の拡張機能になりました。',
        bullets: [
          'initializeもMcp-Session-Idも廃止。',
          'server/discoverが新たに必須。',
          'Roots、Sampling、Loggingは非推奨。',
        ],
        updatedDate: '2026-11',
      },
    },
    toc: [
      {
        label: '重要ポイント',
        anchor: 'tldr',
      },
      {
        label: '変更点',
        anchor: 'what-changed',
      },
      {
        label: 'Tasksとは',
        anchor: 'tasks',
      },
      {
        label: 'ローカルAIアプリとClaudeの接続',
        anchor: 'clients',
      },
      {
        label: 'PromptQuorumサーバーの対応',
        anchor: 'promptquorum-server',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '出典',
        anchor: 'sources',
      },
      {
        label: '関連記事',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MCP 2026-07-28は、接続時のハンドシェイクを自己完結型のリクエストに置き換えます。',
          },
          {
            type: 'plain-terms',
            text: '以前のMCP接続は、双方が内容を記憶する挨拶から始まりました。新版ではリクエストごとに必要な情報がそろうため、サーバーは利用者を記憶する必要がありません。',
          },
        ],
        items: [
          'リクエストは`_meta`フィールドでプロトコルバージョンとクライアント機能を送ります。',
          '呼び出し間で記憶が必要なサーバーは、明示的なIDを通常のツール引数として受け渡します。',
          'Tasksは時間のかかる処理向けの任意の拡張機能になりました。',
          'サーバーは同じアドレスで新旧両方のクライアントに対応できます。',
        ],
      },
      whatChanged: {
        id: 'what-changed',
        title: '変更点',
        content: [
          '**次の表は、公式の変更履歴に基づき、MCP 2026-07-28と直前の2025-11-25版を比較したものです。**',
        ],
        columns: [
          '項目',
          '2025-11-25まで',
          '2026-07-28',
        ],
        rows: [
          {
            '項目': '接続の開始',
            '2025-11-25まで': '`initialize`ハンドシェイク',
            '2026-07-28': 'ハンドシェイクなし',
          },
          {
            '項目': 'セッション',
            '2025-11-25まで': '`Mcp-Session-Id`ヘッダー',
            '2026-07-28': 'プロトコルのセッションなし',
          },
          {
            '項目': 'バージョンと機能',
            '2025-11-25まで': '開始時に一度だけ合意',
            '2026-07-28': 'リクエストごとに送信',
          },
          {
            '項目': 'サーバー情報',
            '2025-11-25まで': '`initialize`の応答',
            '2026-07-28': '`server/discover`',
          },
          {
            '項目': 'HTTPヘッダー',
            '2025-11-25まで': 'メソッド名のヘッダーなし',
            '2026-07-28': '`Mcp-Method`、`Mcp-Name`',
          },
          {
            '項目': '変更通知',
            '2025-11-25まで': 'HTTP GETストリーム',
            '2026-07-28': '`subscriptions/listen`',
          },
          {
            '項目': 'キャッシュ情報',
            '2025-11-25まで': '必須ではない',
            '2026-07-28': '`ttlMs`、`cacheScope`',
          },
          {
            '項目': '存在しないリソース',
            '2025-11-25まで': 'エラー`-32002`',
            '2026-07-28': 'エラー`-32602`',
          },
          {
            '項目': 'Tasks',
            '2025-11-25まで': 'コア内の実験的機能',
            '2026-07-28': '任意の拡張機能',
          },
        ],
        note: '`ping`、`logging/setLevel`、切れたストリームの再開も廃止されました。Roots、Sampling、Logging、HTTP+SSEトランスポート、Dynamic Client Registrationは非推奨です。',
      },
      tasks: {
        id: 'tasks',
        title: 'Tasksとは何か、どんなサーバーに必要か',
        content: [
          '**Tasksを使うと、サーバーは処理の完了を待たせず、タスクの識別子を返せます。** クライアントは`tasks/get`で状況を確認し、`tasks/update`で入力を送り、`tasks/cancel`で中止できます。',
          'ツールの呼び出しに長時間かかる場合や、人の操作を待つ場合に必要です。公式の概要はCIパイプライン、バッチ処理、人による承認を例に挙げています。データを参照してすぐ返すだけのサーバーには利点がほとんどありません。',
          'Tasksは拡張機能`io.modelcontextprotocol/tasks`です。クライアントとサーバーの双方が宣言した場合にのみ使われます。',
        ],
      },
      clients: {
        id: 'clients',
        title: 'Ollama、LM Studio、Claudeへの影響',
        content: [
          '**お使いのクライアントが2026-07-28に対応するかは、そのドキュメントで確認してください。旧ハンドシェイクを残すサーバーは、古いクライアントでも引き続き使えます。** 表は2026年11月30日に確認した各社の資料に基づきます。新版での動作は当サイトでは検証していません。',
        ],
        columns: [
          'クライアント',
          'リモートサーバーの追加方法',
          '資料の2026-07-28記載',
        ],
        rows: [
          {
            'クライアント': 'Claude（Web、Desktop）',
            'リモートサーバーの追加方法': 'Customize、Connectors、Add custom connector',
            '資料の2026-07-28記載': '記載なし',
          },
          {
            'クライアント': 'Claude Code',
            'リモートサーバーの追加方法': '`claude mcp add --transport http`',
            '資料の2026-07-28記載': 'v2ランタイムについて記載あり',
          },
          {
            'クライアント': 'ChatGPT（Web）',
            'リモートサーバーの追加方法': 'Pluginsページ、Add custom MCP server',
            '資料の2026-07-28記載': '記載なし',
          },
          {
            'クライアント': 'LM Studio 0.3.17以降',
            'リモートサーバーの追加方法': '`mcp.json`を編集',
            '資料の2026-07-28記載': '記載なし',
          },
          {
            'クライアント': 'Ollamaとollmcp',
            'リモートサーバーの追加方法': '`ollmcp mcp add --transport http`',
            '資料の2026-07-28記載': '記載なし',
          },
        ],
        note: '確認したOllamaのドキュメントには、OllamaがMCPクライアントであるという説明がありません。そのためオープンソースのブリッジ[mcp-client-for-ollama](https://github.com/jonigl/mcp-client-for-ollama)を使います。以前のブリッジ[MCPHost](https://github.com/mark3labs/mcphost)はアーカイブ済みです。Anthropicによると、カスタムコネクタは無料プランと有料プランで利用でき、無料プランは1件までです。',
      },
      pqServer: {
        id: 'promptquorum-server',
        title: 'PromptQuorumサーバーが対応する機能と省く機能',
        content: [
          '**PromptQuorumの公開MCPサーバー`https://www.promptquorum.com/api/mcp`は、MCP 2026-07-28のリクエストと、`initialize`を使う旧クライアントの両方を受け付けます。** サインインは不要で、IPアドレスごとに毎分120リクエストまでです。',
        ],
        columns: [
          '機能',
          '対応状況',
        ],
        rows: [
          {
            '機能': '`server/discover`と`resultType`',
            '対応状況': '対応',
          },
          {
            '機能': '`ttlMs`と`cacheScope`',
            '対応状況': '対応（公開データ）',
          },
          {
            '機能': '`Mcp-Method`と`Mcp-Name`の検証',
            '対応状況': '新方式のリクエストで対応',
          },
          {
            '機能': '`initialize`を使う旧クライアント',
            '対応状況': '引き続き対応',
          },
          {
            '機能': 'Tasks拡張',
            '対応状況': '非対応：ツールは直接応答',
          },
          {
            '機能': '`subscriptions/listen`',
            '対応状況': '非対応：変更通知なし',
          },
          {
            '機能': 'Roots、Sampling、Logging',
            '対応状況': '非対応：非推奨',
          },
        ],
        note: '2026年11月30日に、公式TypeScriptクライアントライブラリ2.4.0を使い、Mac（Apple Silicon）上の当サーバーのローカルビルドで両方式をテストしました。[ツール一覧と利用状況](/ja/mcp-stats)をご覧ください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '古いMCPクライアントは使えなくなりますか？',
            a: 'それだけで使えなくなるわけではありません。サーバーは1つのアドレスで両方式に対応できます。新版のみのサーバーは旧ハンドシェイクを受け付けないため、サーバー次第です。',
          },
          {
            q: 'ローカルのstdioサーバーにも影響しますか？',
            a: 'はい。変更はHTTPに限りません。仕様では、stdioのクライアントはまずserver/discoverを試し、古いサーバーなら旧方式に切り替えます。',
          },
          {
            q: 'server/discoverとは何ですか？',
            a: '2026-07-28のサーバーに実装が必須のメソッドで、対応バージョンと機能を返します。クライアントの呼び出しは任意です。',
          },
          {
            q: 'MCPは何も記憶できなくなったのですか？',
            a: 'いいえ。プロトコルはセッションを持ちませんが、サーバーは独自のIDを発行でき、モデルはそれを通常のツール引数として返します。',
          },
          {
            q: 'LM Studioの設定を変える必要はありますか？',
            a: '確認したLM Studioのページは同じmcp.jsonを説明しており、新版には触れていません。このアプリは新版では検証していません。',
          },
          {
            q: 'Samplingはなくなりましたか？',
            a: '非推奨ですが、まだ削除されていません。仕様では、Roots、Sampling、Loggingを削除できるのは最短で2027年7月28日以降に公開される最初の版です。',
          },
          {
            q: 'PromptQuorumはTasksを使いますか？',
            a: 'いいえ。ツールは結果を直接返すため、追跡する長時間処理がありません。',
          },
          {
            q: 'PromptQuorumのMCPサーバーは無料ですか？',
            a: 'はい。公開の読み取り専用で、サインインは不要です。IPごとに毎分120リクエストの制限があります。お使いのAIクライアントには別途料金がかかる場合があります。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[MCP 2026-07-28 — 公式の変更一覧](https://modelcontextprotocol.io/specification/2026-07-28/changelog) — 2026年11月30日確認.',
          '[MCP 2026-07-28 — リリース告知](https://blog.modelcontextprotocol.io/posts/2026-07-28/) — 2026年11月30日確認.',
          '[MCP 2026-07-28 — HTTPトランスポートの仕様](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) — 2026年11月30日確認.',
          '[MCP 2026-07-28 — 非推奨機能](https://modelcontextprotocol.io/specification/2026-07-28/deprecated) — 2026年11月30日確認.',
          '[MCP 2026-07-28 — Tasks拡張](https://modelcontextprotocol.io/extensions/tasks/overview) — 2026年11月30日確認.',
          '[Claude custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) — 2026年11月30日確認.',
          '[Claude Code MCP](https://code.claude.com/docs/en/mcp) — 2026年11月30日確認.',
          '[ChatGPT custom MCP server](https://developers.openai.com/api/docs/guides/developer-mode) — 2026年11月30日確認.',
          '[LM Studio MCP](https://lmstudio.ai/docs/app/mcp) — 2026年11月30日確認.',
          '[Ollama docs](https://docs.ollama.com/integrations) — 2026年11月30日確認.',
          '[mcp-client-for-ollama](https://github.com/jonigl/mcp-client-for-ollama) — 2026年11月30日確認.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[MCPの利用状況とツール](/ja/mcp-stats) — 当サーバーの最新の数値とツール一覧。',
          '[MCPで作るローカルAIエージェント](/ja/power-local-llm/local-ai-agents-with-mcp) — OllamaをMCPサーバーにつなぐ。',
          '[LocalMCPレビュー](/ja/power-local-llm/localmcp-review) — ローカルMCPサーバーを動かすMacアプリ。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-30',
    dateModified: '2026-11-30',
    next_refresh_due: '2027-05-30',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/mcp-spec-changes-local-ai-hero-pt.webp',
    title: 'MCP 2026-07-28: o que mudou e o que isso significa para IA local',
    seoTitle: 'MCP 2026-07-28: o que mudou para quem usa IA local',
    intro: 'A revisão 2026-07-28 do Model Context Protocol (MCP) remove o handshake de conexão e as sessões do protocolo. Esta página lista as mudanças, explica a extensão Tasks e mostra o que muda quando você conecta um app de IA local ou o Claude a um servidor MCP.',
    metaDescription: 'O MCP 2026-07-28 remove o handshake e as sessões e transforma Tasks em extensão. Veja o que muda para sua IA local e o Claude e o que nosso servidor faz.',
    audience: 'Quem conecta apps de IA local ou o Claude a servidores MCP, ou mantém um servidor MCP pequeno.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MCP 2026-07-28',
    targetKeywords: [
      'mcp 2026-07-28',
      'mudanças especificação mcp',
      'mcp sem estado',
      'extensão tasks mcp',
      'server/discover',
    ],
    leadAnswerBlock: 'O PromptQuorum tem seu próprio servidor MCP público e gratuito: [veja as ferramentas e como conectar](/pt/mcp-stats). **O MCP 2026-07-28 torna o protocolo sem estado: o handshake `initialize` e as sessões deixam de existir, e cada requisição informa sua própria versão do protocolo. Se o seu cliente ou servidor só aceita um dos dois estilos, confira se o outro lado ainda fala esse estilo.**',
    quickAnswerTop: {
      pt: {
        question: 'O que mudou no MCP 2026-07-28?',
        answer: 'O handshake e as sessões do protocolo foram removidos. Cada requisição agora leva a versão e os recursos do cliente, os servidores precisam responder a server/discover e Tasks virou uma extensão opcional.',
        bullets: [
          'Sem handshake initialize nem Mcp-Session-Id.',
          'Novo método obrigatório: server/discover.',
          'Roots, Sampling e Logging estão obsoletos.',
        ],
        updatedDate: '2026-11',
      },
    },
    toc: [
      {
        label: 'Pontos principais',
        anchor: 'tldr',
      },
      {
        label: 'O que mudou',
        anchor: 'what-changed',
      },
      {
        label: 'O que são Tasks',
        anchor: 'tasks',
      },
      {
        label: 'Como conectar IA local e Claude',
        anchor: 'clients',
      },
      {
        label: 'O que o servidor do PromptQuorum faz',
        anchor: 'promptquorum-server',
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leitura relacionada',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O MCP 2026-07-28 troca o handshake de conexão por requisições autossuficientes.',
          },
          {
            type: 'plain-terms',
            text: 'As conexões MCP antigas começavam com uma apresentação que os dois lados guardavam. Na nova versão cada requisição se explica sozinha, então o servidor não precisa se lembrar de você.',
          },
        ],
        items: [
          'As requisições levam a versão do protocolo e os recursos do cliente no campo `_meta`.',
          'Servidores que precisam lembrar algo entre chamadas passam um ID explícito como argumento comum de ferramenta.',
          'Tasks agora é uma extensão opcional para trabalhos demorados.',
          'Um servidor pode atender clientes antigos e novos no mesmo endereço.',
        ],
      },
      whatChanged: {
        id: 'what-changed',
        title: 'O que mudou',
        content: [
          '**A comparação coloca o MCP 2026-07-28 ao lado da revisão anterior, 2025-11-25, conforme o changelog oficial.**',
        ],
        columns: [
          'Tema',
          'Até 2025-11-25',
          '2026-07-28',
        ],
        rows: [
          {
            Tema: 'Início da conexão',
            'Até 2025-11-25': 'Handshake `initialize`',
            '2026-07-28': 'Sem handshake',
          },
          {
            Tema: 'Sessões',
            'Até 2025-11-25': 'Cabeçalho `Mcp-Session-Id`',
            '2026-07-28': 'Sem sessões de protocolo',
          },
          {
            Tema: 'Versão e recursos',
            'Até 2025-11-25': 'Combinados no início',
            '2026-07-28': 'Em cada requisição',
          },
          {
            Tema: 'Dados do servidor',
            'Até 2025-11-25': 'Resposta ao `initialize`',
            '2026-07-28': '`server/discover`',
          },
          {
            Tema: 'Cabeçalhos HTTP',
            'Até 2025-11-25': 'Sem método nem nome',
            '2026-07-28': '`Mcp-Method`, `Mcp-Name`',
          },
          {
            Tema: 'Avisos de mudança',
            'Até 2025-11-25': 'Stream HTTP GET',
            '2026-07-28': '`subscriptions/listen`',
          },
          {
            Tema: 'Dicas de cache',
            'Até 2025-11-25': 'Não exigidas',
            '2026-07-28': '`ttlMs`, `cacheScope`',
          },
          {
            Tema: 'Recurso desconhecido',
            'Até 2025-11-25': 'Erro `-32002`',
            '2026-07-28': 'Erro `-32602`',
          },
          {
            Tema: 'Tasks',
            'Até 2025-11-25': 'Experimental, no núcleo',
            '2026-07-28': 'Extensão opcional',
          },
        ],
        note: 'Também foram removidos `ping`, `logging/setLevel` e a retomada de um stream interrompido. Roots, Sampling, Logging, o transporte HTTP+SSE e o Dynamic Client Registration constam como obsoletos.',
      },
      tasks: {
        id: 'tasks',
        title: 'O que são Tasks e quando um servidor precisa delas',
        content: [
          '**Com Tasks, o servidor responde com um identificador de tarefa em vez de travar até o trabalho terminar.** O cliente consulta com `tasks/get`, pode enviar dados com `tasks/update` e cancelar com `tasks/cancel`.',
          'Um servidor precisa de Tasks quando uma chamada pode demorar muito ou depende de uma pessoa; a visão geral oficial cita pipelines de CI, processamento em lote e aprovações humanas. Um servidor que só consulta dados e responde na hora ganha pouco com isso.',
          'Tasks é a extensão `io.modelcontextprotocol/tasks`. Só é usada quando cliente e servidor a declaram.',
        ],
      },
      clients: {
        id: 'clients',
        title: 'O que muda para Ollama, LM Studio e Claude',
        content: [
          '**Confira na documentação do seu cliente se ele aceita 2026-07-28; um servidor que mantém o handshake antigo continua funcionando com clientes antigos.** A tabela reflete a documentação de cada fornecedor lida em 30 de novembro de 2026. Não testamos esses apps com a nova revisão.',
        ],
        columns: [
          'Cliente',
          'Como adicionar um servidor',
          '2026-07-28 na doc',
        ],
        rows: [
          {
            Cliente: 'Claude (web, Desktop)',
            'Como adicionar um servidor': 'Customize, Connectors, Add custom connector',
            '2026-07-28 na doc': 'Não informado',
          },
          {
            Cliente: 'Claude Code',
            'Como adicionar um servidor': '`claude mcp add --transport http`',
            '2026-07-28 na doc': 'Citado para o runtime v2',
          },
          {
            Cliente: 'ChatGPT (web)',
            'Como adicionar um servidor': 'Página Plugins, Add custom MCP server',
            '2026-07-28 na doc': 'Não informado',
          },
          {
            Cliente: 'LM Studio 0.3.17+',
            'Como adicionar um servidor': 'Editar `mcp.json`',
            '2026-07-28 na doc': 'Não informado',
          },
          {
            Cliente: 'Ollama com ollmcp',
            'Como adicionar um servidor': '`ollmcp mcp add --transport http`',
            '2026-07-28 na doc': 'Não informado',
          },
        ],
        note: 'As páginas da documentação do Ollama que lemos não o descrevem como cliente MCP, por isso este caminho usa a ponte de código aberto [mcp-client-for-ollama](https://github.com/jonigl/mcp-client-for-ollama). A ponte antiga, [MCPHost](https://github.com/mark3labs/mcphost), está arquivada. Segundo a Anthropic, conectores personalizados existem nos planos Free e pagos; no Free, apenas um.',
      },
      pqServer: {
        id: 'promptquorum-server',
        title: 'O que o servidor do PromptQuorum implementa e deixa de fora',
        content: [
          '**O servidor MCP público do PromptQuorum em `https://www.promptquorum.com/api/mcp` aceita requisições MCP 2026-07-28 e clientes antigos baseados em `initialize`.** Não exige login e permite 120 requisições por minuto por endereço IP.',
        ],
        columns: [
          'Recurso',
          'Situação',
        ],
        rows: [
          {
            Recurso: '`server/discover` e `resultType`',
            'Situação': 'Implementado',
          },
          {
            Recurso: '`ttlMs` e `cacheScope`',
            'Situação': 'Implementado, dados públicos',
          },
          {
            Recurso: 'Checagem de `Mcp-Method`/`Mcp-Name`',
            'Situação': 'Em requisições novas',
          },
          {
            Recurso: 'Clientes antigos com `initialize`',
            'Situação': 'Continuam aceitos',
          },
          {
            Recurso: 'Extensão Tasks',
            'Situação': 'Fora: resposta direta',
          },
          {
            Recurso: '`subscriptions/listen`',
            'Situação': 'Fora: sem avisos',
          },
          {
            Recurso: 'Roots, Sampling, Logging',
            'Situação': 'Fora: obsoletos',
          },
        ],
        note: 'Em 30 de novembro de 2026, testamos os dois estilos em um build local do nosso servidor num Mac (Apple Silicon) com a biblioteca cliente oficial em TypeScript, versão 2.4.0. Veja a [lista de ferramentas e os números de uso](/pt/mcp-stats).',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Clientes MCP antigos param de funcionar?',
            a: 'Não necessariamente. Um servidor pode atender os dois estilos no mesmo endereço. Um que aceite só a nova revisão recusa o handshake antigo, então depende do servidor.',
          },
          {
            q: 'Servidores locais via stdio também mudam?',
            a: 'Sim, a mudança não se limita ao HTTP. A especificação pede que o cliente em stdio teste primeiro server/discover e recue se o servidor for antigo.',
          },
          {
            q: 'O que é server/discover?',
            a: 'Um método que todo servidor 2026-07-28 precisa implementar. Ele retorna versões e recursos aceitos. O cliente pode chamá-lo, mas não é obrigado.',
          },
          {
            q: 'O MCP não consegue mais lembrar nada?',
            a: 'Consegue. O protocolo não mantém sessão, mas o servidor pode emitir um ID próprio, que o modelo devolve como argumento comum.',
          },
          {
            q: 'Preciso mudar a configuração do LM Studio?',
            a: 'A página do LM Studio que lemos descreve o mesmo arquivo mcp.json e não cita a nova revisão. Não testamos o app com ela.',
          },
          {
            q: 'O Sampling acabou?',
            a: 'Está obsoleto, mas ainda não foi removido. Para Roots, Sampling e Logging, a especificação indica como marco mais cedo para remoção a primeira revisão publicada a partir de 28 de julho de 2027.',
          },
          {
            q: 'O PromptQuorum usa Tasks?',
            a: 'Não. As ferramentas devolvem o resultado direto, então não há trabalho longo para acompanhar.',
          },
          {
            q: 'O servidor MCP do PromptQuorum é gratuito?',
            a: 'Sim. É público, somente leitura e sem login, com limite de 120 requisições por minuto por IP. Seu cliente de IA pode ter preço próprio.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[MCP 2026-07-28 — lista oficial de mudanças](https://modelcontextprotocol.io/specification/2026-07-28/changelog) — consultado em 30 de novembro de 2026.',
          '[MCP 2026-07-28 — anúncio da versão](https://blog.modelcontextprotocol.io/posts/2026-07-28/) — consultado em 30 de novembro de 2026.',
          '[MCP 2026-07-28 — regras do transporte HTTP](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) — consultado em 30 de novembro de 2026.',
          '[MCP 2026-07-28 — recursos obsoletos](https://modelcontextprotocol.io/specification/2026-07-28/deprecated) — consultado em 30 de novembro de 2026.',
          '[MCP 2026-07-28 — extensão Tasks](https://modelcontextprotocol.io/extensions/tasks/overview) — consultado em 30 de novembro de 2026.',
          '[Claude custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) — consultado em 30 de novembro de 2026.',
          '[Claude Code MCP](https://code.claude.com/docs/en/mcp) — consultado em 30 de novembro de 2026.',
          '[ChatGPT custom MCP server](https://developers.openai.com/api/docs/guides/developer-mode) — consultado em 30 de novembro de 2026.',
          '[LM Studio MCP](https://lmstudio.ai/docs/app/mcp) — consultado em 30 de novembro de 2026.',
          '[Ollama docs](https://docs.ollama.com/integrations) — consultado em 30 de novembro de 2026.',
          '[mcp-client-for-ollama](https://github.com/jonigl/mcp-client-for-ollama) — consultado em 30 de novembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Uso e ferramentas MCP](/pt/mcp-stats) — números atuais e lista de ferramentas do nosso servidor.',
          '[Agentes de IA local com MCP](/pt/power-local-llm/local-ai-agents-with-mcp) — conecte o Ollama a servidores MCP.',
          '[Análise do LocalMCP](/pt/power-local-llm/localmcp-review) — um app para Mac com servidor MCP local.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-30',
    dateModified: '2026-11-30',
    next_refresh_due: '2027-05-30',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/mcp-spec-changes-local-ai-hero-ar.webp',
    title: 'MCP 2026-07-28: ما الذي تغيّر وماذا يعني لمستخدمي الذكاء الاصطناعي المحلي',
    seoTitle: 'MCP 2026-07-28: التغييرات والذكاء المحلي',
    intro: 'تلغي مراجعة 2026-07-28 من بروتوكول Model Context Protocol (MCP) مصافحة الاتصال وجلسات البروتوكول. تعرض هذه الصفحة التغييرات وتشرح امتداد Tasks وتبيّن أثرها عند ربط تطبيق ذكاء اصطناعي محلي أو Claude بخادم MCP.',
    metaDescription: 'يلغي MCP 2026-07-28 المصافحة والجلسات وينقل Tasks إلى امتداد. تعرّف على أثر ذلك على تطبيقات الذكاء الاصطناعي المحلي وClaude وعلى ما ينفذه خادمنا.',
    audience: 'من يربطون تطبيقات الذكاء الاصطناعي المحلي أو Claude بخوادم MCP، ومن يشغّلون خادم MCP صغيرًا.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MCP 2026-07-28',
    targetKeywords: [
      'mcp 2026-07-28',
      'تغييرات مواصفة mcp',
      'بروتوكول mcp عديم الحالة',
      'امتداد tasks',
      'server/discover',
    ],
    leadAnswerBlock: 'يشغّل PromptQuorum خادم MCP خاصًا به، عامًا ومجانيًا: [اطّلع على أدواته وطريقة الاتصال](/ar/mcp-stats). **يجعل MCP 2026-07-28 البروتوكول عديم الحالة: أُلغيت مصافحة `initialize` وجلسات البروتوكول، وصار كل طلب يذكر إصدار البروتوكول بنفسه. إذا كان عميلك أو خادمك يدعم أسلوبًا واحدًا فقط، فتأكد من أن الطرف الآخر ما زال يدعمه.**',
    quickAnswerTop: {
      ar: {
        question: 'ما الذي تغيّر في MCP 2026-07-28؟',
        answer: 'أُلغيت المصافحة وجلسات البروتوكول. يحمل كل طلب الآن إصدار البروتوكول وقدرات العميل، ويجب على الخوادم الرد على server/discover، وأصبح Tasks امتدادًا اختياريًا.',
        bullets: [
          'لا مصافحة initialize ولا Mcp-Session-Id.',
          'طريقة إلزامية جديدة: server/discover.',
          'أصبحت Roots وSampling وLogging مهملة.',
        ],
        updatedDate: '2026-11',
      },
    },
    toc: [
      {
        label: 'النقاط الرئيسية',
        anchor: 'tldr',
      },
      {
        label: 'ما الذي تغيّر',
        anchor: 'what-changed',
      },
      {
        label: 'ما هي Tasks',
        anchor: 'tasks',
      },
      {
        label: 'ربط تطبيقات الذكاء المحلي وClaude',
        anchor: 'clients',
      },
      {
        label: 'ما ينفذه خادم PromptQuorum',
        anchor: 'promptquorum-server',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
      {
        label: 'المصادر',
        anchor: 'sources',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يستبدل MCP 2026-07-28 مصافحة الاتصال بطلبات مكتفية بذاتها.',
          },
          {
            type: 'plain-terms',
            text: 'كانت اتصالات MCP القديمة تبدأ بتعارف يحفظه الطرفان. في الإصدار الجديد يشرح كل طلب نفسه، فلا يحتاج الخادم إلى تذكّرك.',
          },
        ],
        items: [
          'تحمل الطلبات إصدار البروتوكول وقدرات العميل في حقل `_meta`.',
          'الخوادم التي تحتاج إلى تذكّر شيء بين الاستدعاءات تمرر معرّفًا صريحًا كوسيط عادي للأداة.',
          'أصبح Tasks امتدادًا اختياريًا للأعمال الطويلة.',
          'يمكن للخادم خدمة العملاء القدامى والجدد على العنوان نفسه.',
        ],
      },
      whatChanged: {
        id: 'what-changed',
        title: 'ما الذي تغيّر',
        content: [
          '**يقارن الجدول التالي بين MCP 2026-07-28 والمراجعة السابقة 2025-11-25 وفق سجل التغييرات الرسمي.**',
        ],
        columns: [
          'الموضوع',
          'حتى 2025-11-25',
          '2026-07-28',
        ],
        rows: [
          {
            'الموضوع': 'بدء الاتصال',
            'حتى 2025-11-25': 'مصافحة `initialize`',
            '2026-07-28': 'بلا مصافحة',
          },
          {
            'الموضوع': 'الجلسات',
            'حتى 2025-11-25': 'ترويسة `Mcp-Session-Id`',
            '2026-07-28': 'لا جلسات للبروتوكول',
          },
          {
            'الموضوع': 'الإصدار والقدرات',
            'حتى 2025-11-25': 'يُتفق عليها في البداية',
            '2026-07-28': 'تُرسل مع كل طلب',
          },
          {
            'الموضوع': 'معلومات الخادم',
            'حتى 2025-11-25': 'رد على `initialize`',
            '2026-07-28': '`server/discover`',
          },
          {
            'الموضوع': 'ترويسات HTTP',
            'حتى 2025-11-25': 'بلا ترويسة للطريقة والاسم',
            '2026-07-28': '`Mcp-Method`، `Mcp-Name`',
          },
          {
            'الموضوع': 'إشعارات التغيير',
            'حتى 2025-11-25': 'تدفق HTTP GET',
            '2026-07-28': '`subscriptions/listen`',
          },
          {
            'الموضوع': 'تلميحات التخزين',
            'حتى 2025-11-25': 'غير مطلوبة',
            '2026-07-28': '`ttlMs`، `cacheScope`',
          },
          {
            'الموضوع': 'مورد غير معروف',
            'حتى 2025-11-25': 'الخطأ `-32002`',
            '2026-07-28': 'الخطأ `-32602`',
          },
          {
            'الموضوع': 'Tasks',
            'حتى 2025-11-25': 'تجريبية ضمن النواة',
            '2026-07-28': 'امتداد اختياري',
          },
        ],
        note: 'أُلغي أيضًا `ping` و`logging/setLevel` واستئناف التدفق المنقطع. وتُدرج Roots وSampling وLogging ونقل HTTP+SSE وDynamic Client Registration ضمن المهمل.',
      },
      tasks: {
        id: 'tasks',
        title: 'ما هي Tasks ومتى يحتاجها الخادم',
        content: [
          '**تتيح Tasks للخادم أن يرد بمعرّف مهمة بدل الانتظار حتى ينتهي العمل.** يستعلم العميل عبر `tasks/get`، ويمكنه إرسال مدخلات عبر `tasks/update` وإلغاؤها عبر `tasks/cancel`.',
          'يحتاج الخادم إلى Tasks عندما قد يطول استدعاء الأداة أو ينتظر شخصًا؛ وتذكر النظرة العامة الرسمية خطوط CI والمعالجة الدفعية والموافقات البشرية. أما الخادم الذي يقرأ البيانات ويرد فورًا فلا يستفيد كثيرًا.',
          'Tasks هو الامتداد `io.modelcontextprotocol/tasks`، ولا يُستخدم إلا إذا أعلنه العميل والخادم معًا.',
        ],
      },
      clients: {
        id: 'clients',
        title: 'أثر التغيير على Ollama وLM Studio وClaude',
        content: [
          '**راجع توثيق عميلك لمعرفة دعمه لإصدار 2026-07-28؛ فالخادم الذي يُبقي المصافحة القديمة يظل يعمل مع العملاء القدامى.** يعكس الجدول توثيق الشركات كما قرأناه في 30 نوفمبر 2026. لم نختبر هذه التطبيقات مع المراجعة الجديدة.',
        ],
        columns: [
          'العميل',
          'طريقة إضافة خادم بعيد',
          'ذكر 2026-07-28 في التوثيق',
        ],
        rows: [
          {
            'العميل': 'Claude (الويب وDesktop)',
            'طريقة إضافة خادم بعيد': 'Customize ثم Connectors ثم Add custom connector',
            'ذكر 2026-07-28 في التوثيق': 'غير مذكور',
          },
          {
            'العميل': 'Claude Code',
            'طريقة إضافة خادم بعيد': '`claude mcp add --transport http`',
            'ذكر 2026-07-28 في التوثيق': 'مذكور لبيئة التشغيل v2',
          },
          {
            'العميل': 'ChatGPT (الويب)',
            'طريقة إضافة خادم بعيد': 'صفحة Plugins ثم Add custom MCP server',
            'ذكر 2026-07-28 في التوثيق': 'غير مذكور',
          },
          {
            'العميل': 'LM Studio 0.3.17+',
            'طريقة إضافة خادم بعيد': 'تعديل `mcp.json`',
            'ذكر 2026-07-28 في التوثيق': 'غير مذكور',
          },
          {
            'العميل': 'Ollama مع ollmcp',
            'طريقة إضافة خادم بعيد': '`ollmcp mcp add --transport http`',
            'ذكر 2026-07-28 في التوثيق': 'غير مذكور',
          },
        ],
        note: 'لا تصف صفحات توثيق Ollama التي قرأناها Ollama بأنه عميل MCP، لذلك يعتمد هذا المسار على الجسر مفتوح المصدر [mcp-client-for-ollama](https://github.com/jonigl/mcp-client-for-ollama). أما الجسر الأقدم [MCPHost](https://github.com/mark3labs/mcphost) فقد أُرشف. ووفق Anthropic تتوفر الموصلات المخصصة في الخطة المجانية والمدفوعة، وتقتصر المجانية على موصل واحد.',
      },
      pqServer: {
        id: 'promptquorum-server',
        title: 'ما ينفذه خادم PromptQuorum وما يتركه',
        content: [
          '**يقبل خادم MCP العام من PromptQuorum على `https://www.promptquorum.com/api/mcp` طلبات MCP 2026-07-28 والعملاء القدامى المعتمدين على `initialize`.** لا يتطلب تسجيل دخول، ويسمح بـ120 طلبًا في الدقيقة لكل عنوان IP.',
        ],
        columns: [
          'الميزة',
          'الحالة',
        ],
        rows: [
          {
            'الميزة': '`server/discover` و`resultType`',
            'الحالة': 'منفّذة',
          },
          {
            'الميزة': '`ttlMs` و`cacheScope`',
            'الحالة': 'منفّذة لبيانات عامة',
          },
          {
            'الميزة': 'فحص `Mcp-Method` و`Mcp-Name`',
            'الحالة': 'للطلبات الجديدة',
          },
          {
            'الميزة': 'العملاء القدامى بـ`initialize`',
            'الحالة': 'ما زالوا مدعومين',
          },
          {
            'الميزة': 'امتداد Tasks',
            'الحالة': 'متروك: الأدوات ترد مباشرة',
          },
          {
            'الميزة': '`subscriptions/listen`',
            'الحالة': 'متروك: لا إشعارات تغيير',
          },
          {
            'الميزة': 'Roots وSampling وLogging',
            'الحالة': 'متروكة: مهملة',
          },
        ],
        note: 'في 30 نوفمبر 2026 اختبرنا الأسلوبين على نسخة محلية من خادمنا على جهاز Mac (بمعالج Apple Silicon) بمكتبة العميل الرسمية بلغة TypeScript، الإصدار 2.4.0. اطّلع على [قائمة الأدوات وأرقام الاستخدام](/ar/mcp-stats).',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يتوقف عملاء MCP القدامى عن العمل؟',
            a: 'ليس بالضرورة. يمكن للخادم دعم الأسلوبين على عنوان واحد. أما الخادم الذي يدعم المراجعة الجديدة فقط فلن يقبل المصافحة القديمة، فالأمر يعتمد على الخادم.',
          },
          {
            q: 'هل يشمل التغيير خوادم stdio المحلية؟',
            a: 'نعم، فالتغيير لا يقتصر على HTTP. تطلب المواصفة من عميل stdio أن يجرب server/discover أولًا ثم يتراجع إذا كان الخادم قديمًا.',
          },
          {
            q: 'ما هي server/discover؟',
            a: 'طريقة يجب أن ينفذها كل خادم 2026-07-28، وتعيد الإصدارات والقدرات المدعومة. استدعاؤها اختياري للعميل.',
          },
          {
            q: 'هل أصبح MCP عاجزًا عن تذكّر أي شيء؟',
            a: 'لا. لم يعد البروتوكول يحتفظ بجلسة، لكن يمكن للخادم إصدار معرّف خاص يعيده النموذج كوسيط عادي.',
          },
          {
            q: 'هل يلزم تغيير إعدادات LM Studio؟',
            a: 'تصف صفحة LM Studio التي قرأناها ملف mcp.json نفسه ولا تذكر المراجعة الجديدة. لم نختبر التطبيق معها.',
          },
          {
            q: 'هل اختفت Sampling؟',
            a: 'هي مهملة ولم تُحذف بعد. وتحدد المواصفة أن أبكر موعد لإزالة Roots وSampling وLogging هو أول مراجعة تصدر في 28 يوليو 2027 أو بعده.',
          },
          {
            q: 'هل يستخدم PromptQuorum امتداد Tasks؟',
            a: 'لا. تعيد أدواته النتيجة مباشرة، فلا توجد أعمال طويلة لمتابعتها.',
          },
          {
            q: 'هل خادم MCP من PromptQuorum مجاني؟',
            a: 'نعم. هو عام وللقراءة فقط ولا يتطلب تسجيل دخول، بحد 120 طلبًا في الدقيقة لكل عنوان IP. وقد يكون لعميل الذكاء الاصطناعي لديك سعره الخاص.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[MCP 2026-07-28 — قائمة التغييرات الرسمية](https://modelcontextprotocol.io/specification/2026-07-28/changelog) — اطُّلع عليه في 30 نوفمبر 2026.',
          '[MCP 2026-07-28 — إعلان الإصدار](https://blog.modelcontextprotocol.io/posts/2026-07-28/) — اطُّلع عليه في 30 نوفمبر 2026.',
          '[MCP 2026-07-28 — قواعد نقل HTTP](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) — اطُّلع عليه في 30 نوفمبر 2026.',
          '[MCP 2026-07-28 — الميزات المهملة](https://modelcontextprotocol.io/specification/2026-07-28/deprecated) — اطُّلع عليه في 30 نوفمبر 2026.',
          '[MCP 2026-07-28 — امتداد Tasks](https://modelcontextprotocol.io/extensions/tasks/overview) — اطُّلع عليه في 30 نوفمبر 2026.',
          '[Claude custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) — اطُّلع عليه في 30 نوفمبر 2026.',
          '[Claude Code MCP](https://code.claude.com/docs/en/mcp) — اطُّلع عليه في 30 نوفمبر 2026.',
          '[ChatGPT custom MCP server](https://developers.openai.com/api/docs/guides/developer-mode) — اطُّلع عليه في 30 نوفمبر 2026.',
          '[LM Studio MCP](https://lmstudio.ai/docs/app/mcp) — اطُّلع عليه في 30 نوفمبر 2026.',
          '[Ollama docs](https://docs.ollama.com/integrations) — اطُّلع عليه في 30 نوفمبر 2026.',
          '[mcp-client-for-ollama](https://github.com/jonigl/mcp-client-for-ollama) — اطُّلع عليه في 30 نوفمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[استخدام MCP وأدواته](/ar/mcp-stats) — الأرقام الحالية وقائمة أدوات خادمنا.',
          '[وكلاء الذكاء الاصطناعي المحلي مع MCP](/ar/power-local-llm/local-ai-agents-with-mcp) — ربط Ollama بخوادم MCP.',
          '[مراجعة LocalMCP](/ar/power-local-llm/localmcp-review) — تطبيق Mac يشغّل خادم MCP محليًا.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-30',
    dateModified: '2026-11-30',
    next_refresh_due: '2027-05-30',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/mcp-spec-changes-local-ai-hero-zh.webp',
    title: 'MCP 2026-07-28：有哪些变化，对本地 AI 用户意味着什么',
    seoTitle: 'MCP 2026-07-28 变化与本地 AI 影响',
    intro: 'Model Context Protocol（MCP）的 2026-07-28 版本取消了连接握手和协议会话。本页列出这些变化，解释 Tasks 扩展，并说明当你把本地 AI 应用或 Claude 连接到 MCP 服务器时会受到什么影响。',
    metaDescription: 'MCP 2026-07-28 取消握手和会话，并将 Tasks 移为扩展。了解它对本地 AI 应用和 Claude 的影响，以及 PromptQuorum MCP 服务器实现了哪些部分、跳过了哪些部分。',
    audience: '将本地 AI 应用或 Claude 连接到 MCP 服务器的用户，以及运营小型 MCP 服务器的人。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MCP 2026-07-28',
    targetKeywords: [
      'mcp 2026-07-28',
      'mcp 规范变化',
      'mcp 无状态',
      'mcp tasks 扩展',
      'server/discover',
    ],
    leadAnswerBlock: 'PromptQuorum 运营着自己的免费公开 MCP 服务器：[查看工具和连接方法](/zh/mcp-stats)。**MCP 2026-07-28 让协议变为无状态：`initialize` 握手和协议会话被取消，每个请求自行声明协议版本。如果你的客户端或服务器只支持其中一种方式，请确认另一端是否仍支持它。**',
    quickAnswerTop: {
      zh: {
        question: 'MCP 2026-07-28 改了什么？',
        answer: '握手和协议级会话被取消。每个请求现在都携带协议版本和客户端能力，服务器必须响应 server/discover，Tasks 变为可选扩展。',
        bullets: [
          '不再有 initialize 握手和 Mcp-Session-Id。',
          '新增必需方法：server/discover。',
          'Roots、Sampling 和 Logging 已弃用。',
        ],
        updatedDate: '2026-11',
      },
    },
    toc: [
      {
        label: '核心要点',
        anchor: 'tldr',
      },
      {
        label: '有哪些变化',
        anchor: 'what-changed',
      },
      {
        label: '什么是 Tasks',
        anchor: 'tasks',
      },
      {
        label: '连接本地 AI 应用和 Claude',
        anchor: 'clients',
      },
      {
        label: 'PromptQuorum 服务器的实现情况',
        anchor: 'promptquorum-server',
      },
      {
        label: '常见问题',
        anchor: 'faq',
      },
      {
        label: '来源',
        anchor: 'sources',
      },
      {
        label: '相关阅读',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MCP 2026-07-28 用自带完整信息的请求取代了连接握手。',
          },
          {
            type: 'plain-terms',
            text: '旧版 MCP 连接以一次双方都要记住的问候开始。新版中每个请求都能说明自身情况，服务器不需要记住你。',
          },
        ],
        items: [
          '请求在 `_meta` 字段中携带协议版本和客户端能力。',
          '需要在多次调用间记住信息的服务器，把明确的 ID 作为普通工具参数传递。',
          'Tasks 现在是面向耗时任务的可选扩展。',
          '服务器可以在同一地址同时服务新旧客户端。',
        ],
      },
      whatChanged: {
        id: 'what-changed',
        title: '有哪些变化',
        content: [
          '**下表依据官方更新日志，对比 MCP 2026-07-28 与上一版本 2025-11-25。**',
        ],
        columns: [
          '项目',
          '2025-11-25 及之前',
          '2026-07-28',
        ],
        rows: [
          {
            '项目': '建立连接',
            '2025-11-25 及之前': '`initialize` 握手',
            '2026-07-28': '无握手',
          },
          {
            '项目': '会话',
            '2025-11-25 及之前': '`Mcp-Session-Id` 请求头',
            '2026-07-28': '无协议会话',
          },
          {
            '项目': '版本与能力',
            '2025-11-25 及之前': '开始时协商一次',
            '2026-07-28': '随每个请求发送',
          },
          {
            '项目': '服务器信息',
            '2025-11-25 及之前': '由 `initialize` 返回',
            '2026-07-28': '`server/discover`',
          },
          {
            '项目': 'HTTP 请求头',
            '2025-11-25 及之前': '无方法和名称请求头',
            '2026-07-28': '`Mcp-Method`、`Mcp-Name`',
          },
          {
            '项目': '变更通知',
            '2025-11-25 及之前': 'HTTP GET 流',
            '2026-07-28': '`subscriptions/listen`',
          },
          {
            '项目': '缓存提示',
            '2025-11-25 及之前': '无要求',
            '2026-07-28': '`ttlMs`、`cacheScope`',
          },
          {
            '项目': '未知资源',
            '2025-11-25 及之前': '错误 `-32002`',
            '2026-07-28': '错误 `-32602`',
          },
          {
            '项目': 'Tasks',
            '2025-11-25 及之前': '核心中的实验功能',
            '2026-07-28': '可选扩展',
          },
        ],
        note: '同时取消了 `ping`、`logging/setLevel` 和中断流的续传。Roots、Sampling、Logging、HTTP+SSE 传输和 Dynamic Client Registration 被列为弃用。',
      },
      tasks: {
        id: 'tasks',
        title: '什么是 Tasks，服务器何时需要它',
        content: [
          '**借助 Tasks，服务器可以先返回任务句柄，而不是一直阻塞到工作完成。** 客户端用 `tasks/get` 轮询，可用 `tasks/update` 提交输入，用 `tasks/cancel` 取消。',
          '当工具调用可能耗时很长，或需要等待人工操作时，服务器才需要 Tasks；官方概述举例包括 CI 流水线、批处理和人工审批。只做数据查询并立即返回的服务器收益很小。',
          'Tasks 是扩展 `io.modelcontextprotocol/tasks`，只有客户端和服务器都声明时才会使用。',
        ],
      },
      clients: {
        id: 'clients',
        title: '对 Ollama、LM Studio 和 Claude 的影响',
        content: [
          '**请在你所用客户端的文档中确认是否支持 2026-07-28；保留旧握手的服务器仍可与旧客户端配合使用。** 下表依据 2026年11月30日查阅的厂商文档。我们没有用新版本测试过这些应用。',
        ],
        columns: [
          '客户端',
          '添加远程服务器的方式',
          '文档是否提及 2026-07-28',
        ],
        rows: [
          {
            '客户端': 'Claude（网页、桌面版）',
            '添加远程服务器的方式': 'Customize、Connectors、Add custom connector',
            '文档是否提及 2026-07-28': '未说明',
          },
          {
            '客户端': 'Claude Code',
            '添加远程服务器的方式': '`claude mcp add --transport http`',
            '文档是否提及 2026-07-28': '针对 v2 运行时有说明',
          },
          {
            '客户端': 'ChatGPT（网页版）',
            '添加远程服务器的方式': 'Plugins 页面、Add custom MCP server',
            '文档是否提及 2026-07-28': '未说明',
          },
          {
            '客户端': 'LM Studio 0.3.17+',
            '添加远程服务器的方式': '编辑 `mcp.json`',
            '文档是否提及 2026-07-28': '未说明',
          },
          {
            '客户端': 'Ollama 配合 ollmcp',
            '添加远程服务器的方式': '`ollmcp mcp add --transport http`',
            '文档是否提及 2026-07-28': '未说明',
          },
        ],
        note: '我们查阅的 Ollama 文档页面没有说明 Ollama 是 MCP 客户端，因此这里使用开源桥接工具 [mcp-client-for-ollama](https://github.com/jonigl/mcp-client-for-ollama)。早先的桥接工具 [MCPHost](https://github.com/mark3labs/mcphost) 已归档。据 Anthropic 说明，免费和付费套餐均可使用自定义连接器，免费套餐限一个。',
      },
      pqServer: {
        id: 'promptquorum-server',
        title: 'PromptQuorum 服务器实现了什么、跳过了什么',
        content: [
          '**PromptQuorum 公开 MCP 服务器 `https://www.promptquorum.com/api/mcp` 同时接受 MCP 2026-07-28 请求和使用 `initialize` 的旧客户端。** 无需登录，每个 IP 地址每分钟最多 120 次请求。',
        ],
        columns: [
          '功能',
          '状态',
        ],
        rows: [
          {
            '功能': '`server/discover` 和 `resultType`',
            '状态': '已实现',
          },
          {
            '功能': '`ttlMs` 和 `cacheScope`',
            '状态': '已实现，公开数据',
          },
          {
            '功能': '`Mcp-Method`/`Mcp-Name` 校验',
            '状态': '对新式请求生效',
          },
          {
            '功能': '使用 `initialize` 的旧客户端',
            '状态': '继续支持',
          },
          {
            '功能': 'Tasks 扩展',
            '状态': '跳过：工具直接返回结果',
          },
          {
            '功能': '`subscriptions/listen`',
            '状态': '跳过：不发送变更通知',
          },
          {
            '功能': 'Roots、Sampling、Logging',
            '状态': '跳过：已弃用',
          },
        ],
        note: '2026年11月30日，我们用官方 TypeScript 客户端库 2.4.0 版，在一台 Mac（Apple Silicon）上针对本服务器的本地构建测试了两种方式。查看[工具列表和实时使用数据](/zh/mcp-stats)。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '旧的 MCP 客户端会失效吗？',
            a: '不一定。服务器可以在同一地址同时支持两种方式。只支持新版本的服务器不接受旧握手，所以取决于服务器。',
          },
          {
            q: '本地 stdio 服务器也受影响吗？',
            a: '是的，变化不限于 HTTP。规范要求 stdio 客户端先用 server/discover 探测，若服务器较旧则回退。',
          },
          {
            q: '什么是 server/discover？',
            a: '2026-07-28 服务器必须实现的方法，返回支持的协议版本和能力。客户端可以调用，但不是必须。',
          },
          {
            q: 'MCP 现在什么都记不住了吗？',
            a: '并非如此。协议不再保留会话，但服务器可以发放自己的 ID，由模型作为普通工具参数传回。',
          },
          {
            q: '需要修改 LM Studio 配置吗？',
            a: '我们查阅的 LM Studio 页面描述的仍是同一个 mcp.json 文件，未提及新版本。我们没有用新版本测试该应用。',
          },
          {
            q: 'Sampling 已经没有了吗？',
            a: '它已弃用但尚未移除。按规范，Roots、Sampling 和 Logging 最早要到 2027年7月28日当天或之后发布的首个版本才可能移除。',
          },
          {
            q: 'PromptQuorum 使用 Tasks 吗？',
            a: '不使用。它的工具直接返回结果，没有需要跟踪的长时间任务。',
          },
          {
            q: 'PromptQuorum MCP 服务器免费吗？',
            a: '是的。它公开、只读、无需登录，限制为每个 IP 每分钟 120 次请求。你使用的 AI 客户端可能另行收费。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[MCP 2026-07-28 — 官方变更列表](https://modelcontextprotocol.io/specification/2026-07-28/changelog) — 2026年11月30日查阅.',
          '[MCP 2026-07-28 — 版本发布公告](https://blog.modelcontextprotocol.io/posts/2026-07-28/) — 2026年11月30日查阅.',
          '[MCP 2026-07-28 — HTTP 传输规则](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) — 2026年11月30日查阅.',
          '[MCP 2026-07-28 — 弃用功能](https://modelcontextprotocol.io/specification/2026-07-28/deprecated) — 2026年11月30日查阅.',
          '[MCP 2026-07-28 — Tasks 扩展](https://modelcontextprotocol.io/extensions/tasks/overview) — 2026年11月30日查阅.',
          '[Claude custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) — 2026年11月30日查阅.',
          '[Claude Code MCP](https://code.claude.com/docs/en/mcp) — 2026年11月30日查阅.',
          '[ChatGPT custom MCP server](https://developers.openai.com/api/docs/guides/developer-mode) — 2026年11月30日查阅.',
          '[LM Studio MCP](https://lmstudio.ai/docs/app/mcp) — 2026年11月30日查阅.',
          '[Ollama docs](https://docs.ollama.com/integrations) — 2026年11月30日查阅.',
          '[mcp-client-for-ollama](https://github.com/jonigl/mcp-client-for-ollama) — 2026年11月30日查阅.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[MCP 使用情况与工具](/zh/mcp-stats) — 我们服务器的实时数据和工具列表。',
          '[用 MCP 构建本地 AI 智能体](/zh/power-local-llm/local-ai-agents-with-mcp) — 把 Ollama 连接到 MCP 服务器。',
          '[LocalMCP 评测](/zh/power-local-llm/localmcp-review) — 在 Mac 上运行本地 MCP 服务器的应用。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-30',
    dateModified: '2026-11-30',
    next_refresh_due: '2027-05-30',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/mcp-spec-changes-local-ai-hero-ko.webp',
    title: 'MCP 2026-07-28: 변경 사항과 로컬 AI 사용자에게 미치는 영향',
    seoTitle: 'MCP 2026-07-28 변경 사항과 로컬 AI 영향',
    intro: 'Model Context Protocol(MCP)의 2026-07-28 개정판은 연결 핸드셰이크와 프로토콜 세션을 없앴습니다. 이 페이지는 변경 사항을 정리하고 Tasks 확장을 설명하며, 로컬 AI 앱이나 Claude를 MCP 서버에 연결할 때의 영향을 보여 드립니다.',
    metaDescription: 'MCP 2026-07-28은 핸드셰이크와 세션을 없애고 Tasks를 확장으로 옮겼습니다. 로컬 AI 앱과 Claude에 미치는 영향과 PromptQuorum MCP 서버의 구현 범위를 설명합니다.',
    audience: '로컬 AI 앱이나 Claude를 MCP 서버에 연결하는 사용자와 소규모 MCP 서버 운영자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MCP 2026-07-28',
    targetKeywords: [
      'mcp 2026-07-28',
      'mcp 사양 변경',
      'mcp 무상태',
      'mcp tasks 확장',
      'server/discover',
    ],
    leadAnswerBlock: 'PromptQuorum은 자체 무료 공개 MCP 서버를 운영합니다: [도구 목록과 연결 방법 보기](/ko/mcp-stats). **MCP 2026-07-28에서 프로토콜은 무상태가 되었습니다. `initialize` 핸드셰이크와 프로토콜 세션이 사라지고, 각 요청이 자체 프로토콜 버전을 알립니다. 클라이언트나 서버가 한 가지 방식만 지원한다면 상대편이 그 방식을 아직 지원하는지 확인하십시오.**',
    quickAnswerTop: {
      ko: {
        question: 'MCP 2026-07-28에서 무엇이 바뀌었습니까?',
        answer: '핸드셰이크와 프로토콜 세션이 제거되었습니다. 이제 모든 요청에 프로토콜 버전과 클라이언트 기능이 담기고, 서버는 server/discover에 응답해야 하며, Tasks는 선택 확장이 되었습니다.',
        bullets: [
          'initialize 핸드셰이크와 Mcp-Session-Id가 없어졌습니다.',
          'server/discover가 새 필수 메서드입니다.',
          'Roots, Sampling, Logging은 사용 중단 예정입니다.',
        ],
        updatedDate: '2026-11',
      },
    },
    toc: [
      {
        label: '핵심 내용',
        anchor: 'tldr',
      },
      {
        label: '변경 사항',
        anchor: 'what-changed',
      },
      {
        label: 'Tasks란 무엇인가',
        anchor: 'tasks',
      },
      {
        label: '로컬 AI 앱과 Claude 연결',
        anchor: 'clients',
      },
      {
        label: 'PromptQuorum 서버의 구현 범위',
        anchor: 'promptquorum-server',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '출처',
        anchor: 'sources',
      },
      {
        label: '관련 글',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MCP 2026-07-28은 연결 핸드셰이크를 그 자체로 완결된 요청으로 대체합니다.',
          },
          {
            type: 'plain-terms',
            text: '이전 MCP 연결은 양쪽이 기억하는 인사 절차로 시작했습니다. 새 버전에서는 요청마다 필요한 정보가 담겨 서버가 사용자를 기억할 필요가 없습니다.',
          },
        ],
        items: [
          '요청은 `_meta` 필드에 프로토콜 버전과 클라이언트 기능을 담습니다.',
          '호출 사이에 정보를 기억해야 하는 서버는 명시적인 ID를 일반 도구 인수로 전달합니다.',
          'Tasks는 오래 걸리는 작업을 위한 선택 확장이 되었습니다.',
          '서버는 같은 주소에서 이전 클라이언트와 새 클라이언트를 모두 지원할 수 있습니다.',
        ],
      },
      whatChanged: {
        id: 'what-changed',
        title: '변경 사항',
        content: [
          '**다음 표는 공식 변경 기록을 바탕으로 MCP 2026-07-28과 직전 개정판 2025-11-25를 비교한 것입니다.**',
        ],
        columns: [
          '항목',
          '2025-11-25까지',
          '2026-07-28',
        ],
        rows: [
          {
            '항목': '연결 시작',
            '2025-11-25까지': '`initialize` 핸드셰이크',
            '2026-07-28': '핸드셰이크 없음',
          },
          {
            '항목': '세션',
            '2025-11-25까지': '`Mcp-Session-Id` 헤더',
            '2026-07-28': '프로토콜 세션 없음',
          },
          {
            '항목': '버전과 기능',
            '2025-11-25까지': '시작할 때 한 번 협의',
            '2026-07-28': '모든 요청에 포함',
          },
          {
            '항목': '서버 정보',
            '2025-11-25까지': '`initialize` 응답',
            '2026-07-28': '`server/discover`',
          },
          {
            '항목': 'HTTP 헤더',
            '2025-11-25까지': '메서드·이름 헤더 없음',
            '2026-07-28': '`Mcp-Method`, `Mcp-Name`',
          },
          {
            '항목': '변경 알림',
            '2025-11-25까지': 'HTTP GET 스트림',
            '2026-07-28': '`subscriptions/listen`',
          },
          {
            '항목': '캐시 힌트',
            '2025-11-25까지': '필수 아님',
            '2026-07-28': '`ttlMs`, `cacheScope`',
          },
          {
            '항목': '알 수 없는 리소스',
            '2025-11-25까지': '오류 `-32002`',
            '2026-07-28': '오류 `-32602`',
          },
          {
            '항목': 'Tasks',
            '2025-11-25까지': '코어의 실험 기능',
            '2026-07-28': '선택 확장',
          },
        ],
        note: '`ping`, `logging/setLevel`, 끊어진 스트림 이어받기도 제거되었습니다. Roots, Sampling, Logging, HTTP+SSE 전송, Dynamic Client Registration은 사용 중단 예정으로 분류됩니다.',
      },
      tasks: {
        id: 'tasks',
        title: 'Tasks란 무엇이며 어떤 서버에 필요한가',
        content: [
          '**Tasks를 사용하면 서버는 작업이 끝날 때까지 기다리게 하지 않고 작업 핸들을 반환할 수 있습니다.** 클라이언트는 `tasks/get`으로 확인하고, `tasks/update`로 입력을 보내며, `tasks/cancel`로 취소합니다.',
          '도구 호출이 오래 걸리거나 사람의 작업을 기다려야 할 때 필요합니다. 공식 개요는 CI 파이프라인, 일괄 처리, 사람의 승인을 예로 듭니다. 데이터를 조회해 바로 응답하는 서버에는 이점이 거의 없습니다.',
          'Tasks는 `io.modelcontextprotocol/tasks` 확장이며, 클라이언트와 서버가 모두 선언한 경우에만 사용됩니다.',
        ],
      },
      clients: {
        id: 'clients',
        title: 'Ollama, LM Studio, Claude에 미치는 영향',
        content: [
          '**사용 중인 클라이언트의 문서에서 2026-07-28 지원 여부를 확인하십시오. 이전 핸드셰이크를 유지하는 서버는 이전 클라이언트와 계속 작동합니다.** 표는 2026년 11월 30일에 확인한 각 업체 문서를 따릅니다. 새 개정판으로 이 앱들을 시험하지는 않았습니다.',
        ],
        columns: [
          '클라이언트',
          '원격 서버 추가 방법',
          '문서의 2026-07-28 언급',
        ],
        rows: [
          {
            '클라이언트': 'Claude(웹, Desktop)',
            '원격 서버 추가 방법': 'Customize, Connectors, Add custom connector',
            '문서의 2026-07-28 언급': '언급 없음',
          },
          {
            '클라이언트': 'Claude Code',
            '원격 서버 추가 방법': '`claude mcp add --transport http`',
            '문서의 2026-07-28 언급': 'v2 런타임에 대해 언급',
          },
          {
            '클라이언트': 'ChatGPT(웹)',
            '원격 서버 추가 방법': 'Plugins 페이지, Add custom MCP server',
            '문서의 2026-07-28 언급': '언급 없음',
          },
          {
            '클라이언트': 'LM Studio 0.3.17+',
            '원격 서버 추가 방법': '`mcp.json` 편집',
            '문서의 2026-07-28 언급': '언급 없음',
          },
          {
            '클라이언트': 'Ollama와 ollmcp',
            '원격 서버 추가 방법': '`ollmcp mcp add --transport http`',
            '문서의 2026-07-28 언급': '언급 없음',
          },
        ],
        note: '확인한 Ollama 문서에는 Ollama가 MCP 클라이언트라는 설명이 없어, 오픈 소스 브리지인 [mcp-client-for-ollama](https://github.com/jonigl/mcp-client-for-ollama)를 사용합니다. 이전 브리지 [MCPHost](https://github.com/mark3labs/mcphost)는 보관 처리되었습니다. Anthropic에 따르면 사용자 지정 커넥터는 무료와 유료 요금제에서 제공되며 무료는 1개까지입니다.',
      },
      pqServer: {
        id: 'promptquorum-server',
        title: 'PromptQuorum 서버가 구현한 것과 제외한 것',
        content: [
          '**PromptQuorum의 공개 MCP 서버 `https://www.promptquorum.com/api/mcp`는 MCP 2026-07-28 요청과 `initialize` 기반의 이전 클라이언트를 모두 받습니다.** 로그인이 필요 없으며 IP 주소당 분당 120회까지 요청할 수 있습니다.',
        ],
        columns: [
          '기능',
          '상태',
        ],
        rows: [
          {
            '기능': '`server/discover`와 `resultType`',
            '상태': '구현',
          },
          {
            '기능': '`ttlMs`와 `cacheScope`',
            '상태': '구현, 공개 데이터',
          },
          {
            '기능': '`Mcp-Method`/`Mcp-Name` 검사',
            '상태': '새 방식 요청에 적용',
          },
          {
            '기능': '`initialize` 이전 클라이언트',
            '상태': '계속 지원',
          },
          {
            '기능': 'Tasks 확장',
            '상태': '제외: 도구가 바로 응답',
          },
          {
            '기능': '`subscriptions/listen`',
            '상태': '제외: 변경 알림 없음',
          },
          {
            '기능': 'Roots, Sampling, Logging',
            '상태': '제외: 사용 중단 예정',
          },
        ],
        note: '2026년 11월 30일에 공식 TypeScript 클라이언트 라이브러리 2.4.0 버전으로 Mac(Apple Silicon)의 서버 로컬 빌드에서 두 방식을 모두 시험했습니다. [도구 목록과 사용 현황](/ko/mcp-stats)을 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '이전 MCP 클라이언트는 작동이 멈춥니까?',
            a: '그렇지만은 않습니다. 서버는 한 주소에서 두 방식을 모두 지원할 수 있습니다. 새 개정판만 지원하는 서버는 이전 핸드셰이크를 받지 않으므로 서버에 따라 다릅니다.',
          },
          {
            q: '로컬 stdio 서버도 영향을 받습니까?',
            a: '그렇습니다. 변경은 HTTP에만 해당하지 않습니다. 사양은 stdio 클라이언트가 먼저 server/discover를 시도하고 이전 서버라면 이전 방식으로 전환하도록 합니다.',
          },
          {
            q: 'server/discover란 무엇입니까?',
            a: '2026-07-28 서버가 반드시 구현해야 하는 메서드로, 지원 버전과 기능을 반환합니다. 클라이언트의 호출은 선택 사항입니다.',
          },
          {
            q: 'MCP는 이제 아무것도 기억할 수 없습니까?',
            a: '아닙니다. 프로토콜은 세션을 유지하지 않지만, 서버가 자체 ID를 발급하면 모델이 일반 도구 인수로 다시 전달할 수 있습니다.',
          },
          {
            q: 'LM Studio 설정을 바꿔야 합니까?',
            a: '확인한 LM Studio 페이지는 같은 mcp.json 파일을 설명하며 새 개정판은 언급하지 않습니다. 새 개정판으로 앱을 시험하지는 않았습니다.',
          },
          {
            q: 'Sampling은 사라졌습니까?',
            a: '사용 중단 예정이지만 아직 제거되지 않았습니다. 사양에 따르면 Roots, Sampling, Logging은 빨라야 2027년 7월 28일 이후에 처음 공개되는 개정판에서 제거될 수 있습니다.',
          },
          {
            q: 'PromptQuorum은 Tasks를 사용합니까?',
            a: '사용하지 않습니다. 도구가 결과를 바로 반환하므로 추적할 장시간 작업이 없습니다.',
          },
          {
            q: 'PromptQuorum MCP 서버는 무료입니까?',
            a: '그렇습니다. 공개 읽기 전용이며 로그인이 필요 없습니다. IP당 분당 120회 제한이 있습니다. 사용하는 AI 클라이언트에는 별도 요금이 있을 수 있습니다.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[MCP 2026-07-28 — 공식 변경 목록](https://modelcontextprotocol.io/specification/2026-07-28/changelog) — 2026년 11월 30일 확인.',
          '[MCP 2026-07-28 — 버전 발표](https://blog.modelcontextprotocol.io/posts/2026-07-28/) — 2026년 11월 30일 확인.',
          '[MCP 2026-07-28 — HTTP 전송 규칙](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) — 2026년 11월 30일 확인.',
          '[MCP 2026-07-28 — 사용 중단 예정 기능](https://modelcontextprotocol.io/specification/2026-07-28/deprecated) — 2026년 11월 30일 확인.',
          '[MCP 2026-07-28 — Tasks 확장](https://modelcontextprotocol.io/extensions/tasks/overview) — 2026년 11월 30일 확인.',
          '[Claude custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) — 2026년 11월 30일 확인.',
          '[Claude Code MCP](https://code.claude.com/docs/en/mcp) — 2026년 11월 30일 확인.',
          '[ChatGPT custom MCP server](https://developers.openai.com/api/docs/guides/developer-mode) — 2026년 11월 30일 확인.',
          '[LM Studio MCP](https://lmstudio.ai/docs/app/mcp) — 2026년 11월 30일 확인.',
          '[Ollama docs](https://docs.ollama.com/integrations) — 2026년 11월 30일 확인.',
          '[mcp-client-for-ollama](https://github.com/jonigl/mcp-client-for-ollama) — 2026년 11월 30일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[MCP 사용 현황과 도구](/ko/mcp-stats) — 서버의 최신 수치와 도구 목록.',
          '[MCP를 활용한 로컬 AI 에이전트](/ko/power-local-llm/local-ai-agents-with-mcp) — Ollama를 MCP 서버에 연결하기.',
          '[LocalMCP 리뷰](/ko/power-local-llm/localmcp-review) — 로컬 MCP 서버를 실행하는 Mac 앱.',
        ],
      },
    },
  },
}
