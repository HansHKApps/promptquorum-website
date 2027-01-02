import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/es'

export const copy: ListCopy = {
  title: 'Los mejores sandbox locales para agentes de IA: límites claros en tu equipo',
  seoTitle: 'Sandbox locales para agentes de IA en tu propio equipo',
  metaDescription: 'Pon límites claros a los agentes de IA: nono, Agent Safehouse, sandboxd y ToolHive comparados por sistema, licencia, aislamiento y última versión.',
  twitterDescription: 'Cuatro herramientas que ponen límites a los agentes de IA y a sus servidores de herramientas en tu equipo, con sistemas, licencias y límites declarados.',
  intro: 'Cuatro herramientas cubren las principales formas de limitar a un agente de IA en tu equipo: {app:nono}, {app:agent-safehouse}, {app:sandboxd} y {app:toolhive}. Dos envuelven el agente que ya usas, una ejecuta las tareas de agentes en contenedores y otra aísla los servidores de herramientas que el agente llama. La tabla final reúne las {N} entradas de esta lista.',
  audience: 'Quienes dejan que agentes de IA ejecuten comandos o usen herramientas en su equipo o servidor',
  readTime: '6 min de lectura',
  primaryTerm: 'sandbox para agentes de IA',
  targetKeywords: ['sandbox agente ia', 'sandbox para agentes de ia', 'sandbox ia local', 'sandbox claude code mac', 'agente de código en sandbox', 'aislar servidor mcp', 'sandbox open source agentes'],
  leadAnswerBlock: '**Para cercar un agente de código que ya usas, empieza con nono en Mac o Linux, o con Agent Safehouse en Mac.** Para tareas de agentes en contenedores elige sandboxd, y para servidores MCP, ToolHive.',
  quickAnswer: {
    question: '¿Cuál es el mejor sandbox local para un agente de IA?',
    answer: 'Depende de lo que quieras cercar. nono y Agent Safehouse envuelven un agente existente, sandboxd ejecuta tareas y creación de apps en contenedores y ToolHive arranca servidores MCP en contenedores.',
    bullets: [
      'Un agente en Mac o Linux con reglas de red y proxy de claves: nono.',
      'Un solo script para Mac que parte de denegarlo todo: Agent Safehouse.',
      'Tareas de agentes y creación de apps en contenedores separados: sandboxd.',
      'Servidores de herramientas MCP en contenedores: ToolHive.',
    ],
  },
  tldr: {
    title: 'Puntos clave',
    one: 'Cuatro herramientas que limitan el acceso de los agentes de IA y sus servidores de herramientas, elegidas por método, sistema y licencia.',
    plain: 'Un sandbox es una valla alrededor de un programa. Tú decides qué carpetas, sitios y claves puede usar, y el sistema operativo o un contenedor lo impone. Limita los daños, pero no vuelve seguro a un agente arriesgado, así que lee qué deja abierto cada uno.',
    items: [
      'Envoltorios para el agente que ya usas: {app:nono} y {app:agent-safehouse}.',
      'Contenedores para tareas de agentes: {app:sandboxd}. Contenedores para servidores de herramientas: {app:toolhive}.',
      'Revisa la configuración de red por defecto de cualquier sandbox antes de confiar en él.',
      'PromptQuorum no ha ejecutado ni auditado estas herramientas.',
    ],
  },
  which: {
    title: 'Qué sandbox encaja con tu configuración',
    text: 'Empieza por lo que quieres cercar.',
    items: [
      'Un agente de código en la terminal de Linux: {app:nono}.',
      'Un agente de código o cliente de escritorio en Mac: {app:agent-safehouse} o {app:nono}.',
      'Agentes programados y pequeñas apps en un servidor: {app:sandboxd}.',
      'Servidores MCP de terceros para tu cliente de IA: {app:toolhive}.',
    ],
  },
  picks: [
    { slug: 'nono', role: 'Reglas del kernel para archivos, red y claves', bestFor: 'Agentes en Mac o Linux',
      why: '**nono es un sandbox con licencia Apache 2.0 que envuelve un comando e impone las reglas de archivos y red en el kernel.** Su [documentación](https://github.com/nolabs-ai/nono) cubre macOS, Linux y Windows mediante WSL2, un proxy que deja las claves API fuera, registros de sesión y reversión de cambios en archivos.',
      skip: 'Ten en cuenta que la red sigue abierta hasta que añadas `--block-net` o una lista de dominios, y que el [modelo de seguridad](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx) aclara que nono no es una máquina virtual.' },
    { slug: 'agent-safehouse', role: 'Un script para Mac que parte de denegarlo todo', bestFor: 'Instalación ligera en Mac',
      why: '**Agent Safehouse es un script gratuito con licencia Apache 2.0 que ejecuta agentes de código en un sandbox de macOS que, según [su web](https://agent-safehouse.dev), parte de denegarlo todo.** Trae perfiles para Claude Code, Codex, OpenCode, Aider, Goose y Gemini CLI y se instala con Homebrew.',
      skip: 'Ten en cuenta que es solo para macOS, la red está abierta por defecto y el [README](https://github.com/eugene1g/agent-safehouse) lo define como una capa de refuerzo, no una frontera de seguridad perfecta.' },
    { slug: 'sandboxd', role: 'Contenedores para tareas de agentes y apps', bestFor: 'Servidor de agentes propio',
      why: '**sandboxd es un motor con licencia MIT que, según su [repositorio](https://github.com/tastyeffectco/sandboxd), ejecuta cada tarea y cada app en su propio contenedor en tu equipo.** Añade una consola web, agentes programados y un proxy que inserta las claves del modelo fuera del sandbox.',
      skip: 'Ten en cuenta que monta el socket de Docker y que el proyecto indica que la autenticación de la API está desactivada por defecto, que el aislamiento es por contenedores y que el tráfico saliente está abierto.' },
    { slug: 'toolhive', role: 'Contenedores para los servidores MCP del agente', bestFor: 'Aislar servidores de herramientas',
      why: '**ToolHive es una herramienta Apache 2.0 de Stacklok que ejecuta cada servidor MCP en un contenedor y lo conecta con tu cliente de IA.** Su [documentación](https://docs.stacklok.com/toolhive/guides-ui/network-isolation) dice que el aislamiento de red viene activado para servidores locales y cubre el tráfico HTTP y HTTPS.',
      skip: 'Ten en cuenta que cerca los servidores de herramientas, no el agente; necesita Docker, Podman o similar, y, según el [README de la app de escritorio](https://github.com/stacklok/toolhive-studio#privacy-and-telemetry), la telemetría de errores sigue activa hasta que la apagas.' },
  ],
  table: { title: 'Las opciones en paralelo', text: 'Sistemas, precio, licencia y última actualización, leídos de la ficha de cada herramienta.' },
  how: {
    title: 'Cómo elegir',
    items: [
      '**Qué se cerca.** El propio agente, una tarea completa o solo los servidores de herramientas.',
      '**Red por defecto.** Averigua si el tráfico saliente está bloqueado o abierto antes de confiar en ello.',
      '**Claves.** Comprueba si el agente puede leer tus claves API o solo usarlas a través de un proxy.',
      '**Frontera.** Las reglas de proceso y los contenedores son más ligeros que una máquina virtual y aíslan menos.',
    ],
  },
  all: { title: 'Las {N} herramientas de sandbox de esta lista', text: 'Entradas del directorio etiquetadas como sandboxing, más ToolHive para servidores de herramientas. Las que no tienen actualizaciones recientes llevan un aviso.' },
  method: {
    title: 'Cómo elegimos',
    content: [
      'Una opción necesita su propia reseña de PromptQuorum, una forma documentada de limitar lo que un agente o sus herramientas alcanzan en tu equipo y una actualización en los últimos tres meses. Son elecciones editoriales para tareas distintas, no una clasificación medida.',
      'Los datos proceden de la reseña de cada herramienta y de las páginas del creador que enlaza, leídas entre el 25 de diciembre de 2026 y el 2 de enero de 2027. PromptQuorum no ha ejecutado, atacado ni auditado estas herramientas y no afirma nada sobre la solidez de ningún sandbox.',
    ],
  },
  mistakes: {
    title: 'Errores frecuentes',
    items: [
      '**Dar por hecho que la red está bloqueada.** Varias herramientas permiten tráfico saliente hasta que lo restringes.',
      '**Conceder toda la carpeta personal.** Abre solo la carpeta del proyecto que la tarea necesite.',
      '**Tratar el sandbox como una garantía.** Reduce lo que puede salir mal; las copias de seguridad y la revisión de cambios siguen importando.',
      '**Exponer un servidor de agentes sin control de acceso.** Activa antes la autenticación. Esta página es información general, no asesoramiento de seguridad.',
    ],
  },
  faq: {
    title: 'Preguntas frecuentes',
    faqs: [
      { q: '¿Necesito un sandbox con un modelo local?', a: 'El sandbox trata de lo que el agente puede hacer, no de dónde se ejecuta el modelo. Con un modelo local, un agente igual puede borrar archivos o llamar a sitios web.' },
      { q: '¿Un contenedor es tan fuerte como una máquina virtual?', a: 'No. Un contenedor comparte el kernel del equipo. Una máquina virtual con su propio kernel aísla más.' },
      { q: '¿Cuáles funcionan en Windows?', a: 'ToolHive tiene app de escritorio para Windows, sandboxd una versión preliminar y nono funciona mediante WSL2. Agent Safehouse es para macOS.' },
      { q: '¿Son gratis?', a: 'nono y Agent Safehouse figuran como gratuitos. sandboxd y ToolHive son freemium, con ofertas de pago junto al núcleo de código abierto.' },
      { q: '¿Incluyen un modelo de IA?', a: 'nono y Agent Safehouse envuelven un agente que ya tienes. sandboxd y ToolHive se conectan con modelos o clientes que tú configuras o eliges.' },
      { q: '¿Gana dinero PromptQuorum con estos enlaces?', a: 'En el momento de redactar, PromptQuorum no tiene relación de afiliación con las herramientas de esta página y ningún enlace genera comisión.' },
    ],
  },
  sources: {
    title: 'Fuentes',
    items: [
      'La reseña de cada herramienta y las páginas del creador enlazadas en cada opción, leídas entre el 25 de diciembre de 2026 y el 2 de enero de 2027.',
      '[Directorio de apps de IA local de PromptQuorum](/directory): las fichas que lee esta página.',
    ],
  },
  related: {
    title: 'Lecturas relacionadas',
    items: [
      '[Agentes de IA locales comparados](/power-local-llm/local-ai-agents-compared): los agentes que quizá quieras cercar.',
      '[Mejores agentes de código locales en terminal](/power-local-llm/best-local-terminal-coding-agents): agentes de código para tu terminal.',
      '[Mejores servidores MCP locales](/power-local-llm/best-local-mcp-servers): servidores de herramientas para tu cliente de IA.',
    ],
  },
  breadcrumbHome: 'Inicio',
  aboutTerms: ['Agentes de IA', 'Sandboxing', 'IA local'],
  labels: base.labels,
}
