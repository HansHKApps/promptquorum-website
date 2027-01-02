import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/es'

export const copy: ListCopy = {
  title: 'Los mejores monitores de GPU para LLM locales: mira tu hardware en acción',
  seoTitle: 'Monitores de GPU y sistema para LLM locales: cuál usar',
  metaDescription: 'Mira el uso de GPU y memoria mientras corre un modelo local: SiliconScope, LLM Radar y 1Panel por sistema, precio, licencia y última versión.',
  twitterDescription: 'Tres apps que muestran GPU, memoria y carga del sistema para LLM locales, en Mac con Apple Silicon y servidores Linux, con sistema, precio y licencia.',
  intro: 'Tres apps del directorio muestran qué hace tu hardware mientras corren modelos locales: {app:siliconscope}, {app:llm-radar} y {app:1panel}. Dos son para Mac con Apple Silicon y una es un panel web para servidores Linux. Las apps de Mac no ejecutan modelos; el panel de servidor instala los programas que sí lo hacen. La tabla final reúne las {N} entradas de esta lista.',
  audience: 'Quienes usan LLM locales y quieren ver GPU, memoria y carga del sistema',
  readTime: '5 min de lectura',
  primaryTerm: 'monitor de GPU para LLM local',
  targetKeywords: [
    'monitor gpu llm local',
    'monitor vram llm',
    'monitor gpu mac ollama',
    'monitor llm apple silicon',
    'monitorizar gpu nvidia servidor linux ollama',
    'memoria de un modelo en mac',
    'monitor de sistema ia local',
  ],
  leadAnswerBlock: '**En un Mac con Apple Silicon, empieza con SiliconScope para ver chip y memoria, o con LLM Radar para saber qué apps retienen modelos.** En un servidor Linux con tarjeta NVIDIA, 1Panel muestra el uso de la GPU en el navegador.',
  quickAnswer: {
    question: '¿Cuál es la mejor app para vigilar la GPU al usar LLM locales?',
    answer: 'Depende de tu equipo. SiliconScope lee el chip de un Mac con Apple Silicon, LLM Radar indica qué apps del Mac mantienen un modelo en memoria y 1Panel muestra la GPU NVIDIA de un servidor Linux.',
    bullets: [
      'Ancho de banda de memoria, cálculo, calor y potencia en Mac: SiliconScope.',
      'Qué app del Mac retiene qué modelo: LLM Radar.',
      'Un panel web para un servidor Linux con Ollama: 1Panel.',
      'Varios equipos en una ventana: SiliconScope con su agente.',
    ],
  },
  tldr: {
    title: 'Puntos clave',
    one: 'Tres apps que muestran la carga del hardware en IA local, elegidas por sistema y por lo que miden.',
    plain: 'Un modelo local tiene que caber en la memoria y calcularse en un chip. Un monitor muestra cuánto se llena la memoria, cuánto trabaja la GPU y cuánto se calienta el equipo, para elegir un tamaño de modelo adecuado.',
    items: [
      'Lecturas en Apple Silicon: {app:siliconscope}.',
      'Modelos cargados por app en Mac: {app:llm-radar}.',
      'Panel de servidor Linux con página de GPU: {app:1panel}.',
      'PromptQuorum no ha ejecutado ni medido estas apps.',
    ],
  },
  which: {
    title: 'Qué monitor encaja con tu equipo',
    text: 'Empieza por el ordenador que ejecuta el modelo.',
    items: [
      'Un Mac con Apple Silicon donde un modelo va lento: {app:siliconscope}.',
      'Un Mac donde varias apps cargan modelos: {app:llm-radar}.',
      'Un servidor Linux que gestionas desde el navegador: {app:1panel}.',
      'Una máquina Linux con GPU vigilada desde el Mac: {app:siliconscope} con su agente.',
    ],
  },
  picks: [
    {
      slug: 'siliconscope',
      role: 'Chip, memoria y calor en Apple Silicon',
      bestFor: 'Ver qué limita un modelo',
      why: '**SiliconScope es un monitor para Mac gratuito y con licencia MIT cuyo [README](https://github.com/kennss/SiliconScope) cita CPU, GPU, Neural Engine, ancho de banda de memoria, potencia y temperatura.** Añade tarjetas para IA local que indican el motor ocupado y el modelo cargado, y un pequeño agente informa desde una máquina Linux con NVIDIA u otro Mac.',
      skip: 'Ten en cuenta que la app completa exige macOS 14 o posterior en Apple Silicon y lee interfaces privadas de Apple, por lo que una actualización de macOS puede cambiar las lecturas.',
    },
    {
      slug: 'llm-radar',
      role: 'Qué apps del Mac retienen un modelo en memoria',
      bestFor: 'Encontrar modelos olvidados',
      why: '**LLM Radar es una app de la barra de menús del Mac que, según [su creador](https://llm-radar-eta.vercel.app), enumera qué apps de IA local retienen un modelo, cuánta memoria usa cada uno y cuánto lleva inactivo.** La vigilancia es gratuita y una licencia Pro de pago único añade borrar archivos de modelos.',
      skip: 'Ten en cuenta que es de código cerrado y que la [política de privacidad](https://llm-radar-eta.vercel.app/#privacy) indica que las estadísticas de uso y los informes de fallos están activos hasta que los desactivas.',
    },
    {
      slug: '1panel',
      role: 'Página de GPU en un panel de servidor Linux',
      bestFor: 'Servidores NVIDIA en el navegador',
      why: '**1Panel es un panel de servidor Linux con licencia GPL-3.0 cuya [página de GPU](https://1panel.pro/docs/v2/user_manual/ai/gpu/) muestra tarjetas NVIDIA leídas con nvidia-smi.** El mismo panel instala Ollama y gestiona modelos y contenedores.',
      skip: 'Ten en cuenta que es un panel de servidor completo, y su inicio de sesión da acceso al servidor: mantenlo actualizado y cerrado a internet. Algunas funciones de IA requieren una edición de pago.',
    },
  ],
  table: {
    title: 'Las opciones en paralelo',
    text: 'Sistemas, precio, licencia y última actualización, leídos de la ficha de cada app.',
  },
  how: {
    title: 'Cómo elegir',
    items: [
      '**Sistema.** Dos opciones son para Mac con Apple Silicon y una para servidores Linux.',
      '**Pregunta.** Decide si quieres lecturas del chip, una lista de modelos cargados o una vista del servidor.',
      '**Dónde miras.** Barra de menús, ventana de escritorio o navegador en otro equipo.',
      '**Datos.** Comprueba qué envía la app y qué puedes desactivar.',
    ],
  },
  all: {
    title: 'Las {N} apps de monitorización de esta lista',
    text: 'Entradas del directorio etiquetadas como monitorización de GPU. Las que no tienen actualizaciones recientes llevan un aviso.',
  },
  method: {
    title: 'Cómo elegimos',
    content: [
      'Una opción necesita su propia reseña de PromptQuorum, una forma documentada de mostrar la GPU o la memoria de los modelos y una actualización en los últimos tres meses. Son elecciones editoriales para equipos distintos, no una clasificación medida.',
      'Los datos proceden de la reseña de cada app y de las páginas del creador que enlaza, leídas entre el 17 de diciembre de 2026 y el 2 de enero de 2027. PromptQuorum no ha ejecutado estas apps y no afirma nada sobre la exactitud de sus lecturas.',
    ],
  },
  mistakes: {
    title: 'Errores frecuentes',
    items: [
      '**Mirar solo el porcentaje de GPU.** La memoria y su ancho de banda pueden frenar un modelo mientras la GPU parece libre.',
      '**Olvidar los modelos cargados.** Un modelo puede seguir en memoria cuando ya no chateas.',
      '**Cargar un modelo que apenas cabe.** Deja sitio para el contexto y el sistema operativo.',
      '**Exponer un panel de servidor en internet.** Restringe antes el acceso. Esta página es información general, no asesoramiento de seguridad.',
    ],
  },
  faq: {
    title: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿Necesito un monitor para usar un modelo local?',
        a: 'No. Ayuda a ver por qué un modelo va lento o no cabe y qué programa ocupa la memoria.',
      },
      {
        q: '¿Y en Windows?',
        a: 'Las opciones de aquí son para Mac y servidores Linux. Según su documentación, el agente de SiliconScope también puede informar, con menos lecturas, desde un PC con Windows.',
      },
      {
        q: '¿Son gratis?',
        a: 'SiliconScope figura como gratuito. LLM Radar y 1Panel son freemium, con funciones de pago junto a la vigilancia gratuita.',
      },
      {
        q: '¿Un monitor incluye un modelo de IA?',
        a: 'SiliconScope y LLM Radar observan modelos que ejecutan otras apps. 1Panel instala y gestiona programas como Ollama que los ejecutan.',
      },
      {
        q: '¿Cuánta memoria necesita un modelo?',
        a: 'Depende de su tamaño y cuantización. Un monitor muestra lo que ocupa un modelo cargado en tu equipo.',
      },
      {
        q: '¿Gana dinero PromptQuorum con estos enlaces?',
        a: 'En el momento de redactar, PromptQuorum no tiene relación de afiliación con las apps de esta página y ningún enlace genera comisión.',
      },
    ],
  },
  sources: {
    title: 'Fuentes',
    items: [
      'La reseña de cada app y las páginas del creador enlazadas en cada opción, leídas entre el 17 de diciembre de 2026 y el 2 de enero de 2027.',
      '[Directorio de apps de IA local de PromptQuorum](/directory): las fichas que lee esta página.',
    ],
  },
  related: {
    title: 'Lecturas relacionadas',
    items: [
      '[Herramientas para ejecutar y servir LLM locales, comparadas](/power-local-llm/local-llm-run-serve-compared): los programas cuya carga vigilas.',
      '[Mejores motores de inferencia locales](/power-local-llm/best-local-inference-engines): lo que ejecuta el modelo.',
      '[Directorio de apps de IA local](/directory): más herramientas de IA local.',
    ],
  },
  breadcrumbHome: 'Inicio',
  aboutTerms: [
    'Monitorización de GPU',
    'LLM local',
    'VRAM',
  ],
  labels: base.labels,
}
