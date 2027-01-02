import type { ListCopy } from '../../list-spec'
import { copy as ref } from '../best-local-ai-photo-libraries/es'

export const copy: ListCopy = {
  title: 'Mejores creadores de currículum con IA local: 3 opciones para redactar y adaptar',
  seoTitle: 'Currículum con IA local: 3 opciones con Ollama',
  metaDescription: 'Crea y adapta tu currículum con un modelo local: Reactive Resume, Resume Matcher y Dossier comparados por uso, plataformas, licencia y datos.',
  twitterDescription: 'Tres creadores de currículum gratuitos que funcionan con un modelo local mediante Ollama, y cuál elegir.',
  intro: 'Elige {app:reactive-resume} para diseñar y redactar un currículum, {app:resume-matcher} para adaptarlo a cada oferta y {app:dossier} para llevar toda la búsqueda de empleo en un solo lugar. Los tres son gratuitos, de código abierto y pueden usar un modelo en tu equipo mediante Ollama. El precio, las plataformas, la licencia y la última actualización salen del registro de cada app; la tabla final reúne los {N} creadores de currículum de nuestro directorio.',
  audience: 'Personas que buscan empleo, quieren ayuda de la IA con el currículum o la carta y prefieren que el texto se quede en su equipo',
  readTime: '6 min de lectura',
  primaryTerm: 'creador de currículum con IA local',
  targetKeywords: ['crear curriculum con ia local', 'creador de cv ollama', 'creador de curriculum autoalojado', 'cv open source con ia', 'curriculum ia gratis sin nube', 'carta de presentacion ia local', 'crear cv sin conexion'],
  leadAnswerBlock: '**El mejor creador de currículum con IA local para la mayoría es Reactive Resume si quieres redactar y diseñar. Elige Resume Matcher para adaptar un currículum base a cada oferta, y Dossier para juntar adaptación, cartas y seguimiento de candidaturas.**',
  quickAnswer: {
    question: '¿Cuál es el mejor creador de currículum con IA local?',
    answer: 'Reactive Resume es nuestra opción para el currículum en sí, con plantillas y exportación a PDF o Word. Resume Matcher para adaptarlo a una oferta y Dossier para gestionar toda la búsqueda. Cada uno puede usar un modelo local mediante Ollama.',
    bullets: [
      'Redactar y diseñar: Reactive Resume (gratis, MIT; en línea, iOS, Android o autoalojado).',
      'Adaptar a cada oferta: Resume Matcher (gratis, Apache-2.0; lo ejecutas tú).',
      'Llevar la búsqueda: Dossier (gratis, AGPL-3.0; Windows, Linux o autoalojado).',
      'Para que el texto no salga de tu equipo, autoaloja y conecta un modelo local.',
    ],
  },
  tldr: {
    title: 'Puntos clave',
    one: 'Reactive Resume crea el currículum, Resume Matcher lo adapta a una oferta y Dossier gestiona toda la búsqueda; los tres pueden usar un modelo local.',
    plain: 'Un creador de currículum con IA local te ayuda a redactar o adaptar con un modelo de lenguaje que corre en tu equipo, así que el texto no tiene que ir a un servicio de IA en la nube. Eso solo se cumple si ejecutas la app tú mismo y conectas un modelo local.',
    items: [
      'Redacción, plantillas y exportación: {app:reactive-resume}.',
      'Un currículum base y una copia adaptada por oferta: {app:resume-matcher}.',
      'Documentos adaptados y seguimiento de candidaturas: {app:dossier}.',
      'Con un proveedor en la nube, el texto de tu currículum se le envía.',
    ],
  },
  which: {
    title: 'Qué herramienta para cada tarea',
    text: '**Elige según la tarea que más tiempo te lleva.** Cada línea indica la app que conviene probar primero.',
    items: [
      '**Crear desde cero un currículum con buen diseño:** {app:reactive-resume}.',
      '**Adaptar un currículum existente a muchas ofertas:** {app:resume-matcher}.',
      '**Tener juntas ofertas, documentos y estado de las candidaturas:** {app:dossier}.',
      '**Trabajar en el navegador o el móvil sin servidor:** {app:reactive-resume} tiene un servicio alojado, que guarda tus documentos en servidores del operador.',
    ],
  },
  picks: [
    {
      slug: 'reactive-resume',
      role: 'Creador de currículum y cartas con plantillas',
      bestFor: 'Redactar y diseñar el currículum',
      why: '**Reactive Resume es un creador gratuito de currículums y cartas de presentación con licencia MIT.** Su [README](https://github.com/reactive-resume/reactive-resume) menciona vista previa en PDF en directo, 18 plantillas, exportación a PDF, Word, Markdown y JSON, revisión de palabras clave de una oferta y seguimiento de candidaturas. El asistente de IA es opcional y puede usar Ollama u otro proveedor que conectes.',
      skip: 'Descártalo si quieres la IA incluida: el modelo lo conectas tú. Para un uso local, autoalójalo, porque la [política de privacidad](https://docs.rxresu.me/legal/privacy-policy) (leída el 23 de diciembre de 2026) describe un servicio alojado que guarda tu cuenta y tus documentos.',
    },
    {
      slug: 'resume-matcher',
      role: 'Adaptar un currículum a cada oferta',
      bestFor: 'Adaptar a muchas ofertas',
      why: '**Resume Matcher reescribe una copia de tu currículum base para cada candidatura.** Según su [repositorio](https://github.com/srbhr/Resume-Matcher), también redacta cartas y exporta a PDF. Las [notas de la versión 1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0) describen una comprobación de datos que descarta una reescritura que añada o pierda una cifra, un nombre, una herramienta o una habilidad.',
      skip: 'Descártalo si no quieres usar Docker ni ejecutarlo desde el código. Según el [artículo del desarrollador](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/) (leído el 2 de enero de 2027), el contenido se guarda sin cifrar en tu equipo, y un proveedor en la nube recibe el currículum completo, con tus datos de contacto.',
    },
    {
      slug: 'dossier',
      role: 'Espacio de búsqueda de empleo con documentos adaptados',
      bestFor: 'Llevar toda la búsqueda de empleo',
      why: '**Dossier redacta currículums y cartas a medida y sigue tus candidaturas.** Según el [proyecto](https://github.com/AienTech/dossier), muestra qué requisitos de una oferta cubre tu perfil y redacta solo con datos de ese perfil. Funciona con Ollama o LM Studio.',
      skip: 'Descártalo si necesitas una app de escritorio para Mac o una interfaz en español: la app de escritorio es para Windows y Linux y la interfaz está en inglés. Con un modelo alojado, [al importar el currículum se envía todo el texto del archivo](https://github.com/AienTech/dossier/blob/main/PRIVACY.md).',
    },
  ],
  table: { title: 'Comparación de las 3 opciones', text: ref.table.text },
  how: {
    title: 'Cómo elegir',
    items: [
      '**Decide adónde puede ir el texto.** Para una configuración totalmente local, ejecuta la app tú mismo y conecta Ollama u otro servidor local.',
      '**Revisa tu equipo.** La [guía de proveedores de Dossier](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider) sugiere un modelo 7B con unos 6 GB de memoria y advierte que sus sugerencias aún no están medidas.',
      '**Comprueba el formato de exportación que necesitas.** Algunos formularios piden Word y no PDF.',
      '**Lee cada cambio de la IA.** Fechas, empresas, cifras y habilidades, antes de enviar nada.',
    ],
  },
  all: { title: 'Todos los creadores de currículum del directorio', text: 'La tabla reúne los {N} creadores de currículum con reseña de PromptQuorum, en orden alfabético.' },
  method: {
    title: ref.method.title,
    content: [
      'El precio, la licencia, las plataformas, dónde se ejecuta y la fecha de la última actualización se guardan una sola vez, en el registro de cada app. Esta página los lee de ahí.',
      'Las opciones siguen el sitio web, el README o la documentación de cada desarrollador, según la tarea para la que está hecha cada app. PromptQuorum no instaló ni probó estas apps, por lo que no afirma nada sobre la calidad del texto, los resultados en programas de selección ni la velocidad.',
      'Una app solo aparece si tiene su propia reseña de PromptQuorum. Las opciones no se clasifican entre sí.',
    ],
  },
  mistakes: {
    title: ref.mistakes.title,
    items: [
      '**Creer que una app gratuita implica un modelo local.** El modelo que conectas decide adónde va tu texto.',
      '**Enviar texto de la IA sin leerlo.** Un modelo puede añadir habilidades o cifras que no son ciertas.',
      '**Publicar en internet una herramienta autoalojada.** Según las [notas de 1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0), Resume Matcher no tiene inicio de sesión; mantenlo en tu equipo.',
    ],
  },
  faq: {
    title: ref.faq.title,
    faqs: [
      { q: '¿Cuál es el mejor creador de currículum con IA local?', a: 'Reactive Resume para crear y diseñar el currículum, Resume Matcher para adaptarlo a ofertas y Dossier para gestionar la búsqueda de empleo. Depende de cuál de esas tareas necesites más.' },
      { q: '¿Puedo escribir un currículum con IA sin subirlo a la nube?', a: 'Sí. Ejecuta una de estas apps en tu equipo o servidor y conecta un modelo local, por ejemplo servido con Ollama. Si eliges un proveedor en la nube o un servicio alojado, el texto sale de tu equipo.' },
      { q: '¿Son gratuitos estos creadores de currículum?', a: 'Los tres figuran como gratuitos y de código abierto. Mantener un servidor o usar un proveedor de IA de pago puede costar dinero.' },
      { q: '¿Qué modelo local necesito?', a: 'El desarrollador de Resume Matcher menciona Llama 3.2 como una de las opciones con Ollama, y la guía de Dossier sugiere qwen2.5:7b con unos 6 GB de memoria. Ninguno es un mínimo probado por PromptQuorum.' },
      { q: '¿Un currículum con IA superará los programas de selección?', a: 'Ninguna herramienta puede prometerlo. La revisión de palabras clave muestra diferencias entre tu currículum y la oferta; la decisión es de la empresa.' },
    ],
  },
  sources: {
    title: ref.sources.title,
    items: [
      '[README de Reactive Resume](https://github.com/reactive-resume/reactive-resume): funciones, licencia y proveedores de IA.',
      '[Repositorio de Resume Matcher](https://github.com/srbhr/Resume-Matcher): funciones, instalación y licencia.',
      '[Repositorio de Dossier](https://github.com/AienTech/dossier): funciones, plataformas y privacidad.',
    ],
  },
  related: {
    title: ref.related.title,
    items: [
      '[Herramientas de IA local para escribir, correo y documentos, comparadas](/power-local-llm/local-ai-writing-document-apps-compared): tabla de funciones.',
      '[Reseña de Reactive Resume](/power-local-llm/reactive-resume-review): instalación, privacidad y límites.',
      '[Reseña de Resume Matcher](/power-local-llm/resume-matcher-review): flujo de datos e instalación.',
      '[Reseña de Dossier](/power-local-llm/dossier-review): qué revisar antes de instalar.',
    ],
  },
  breadcrumbHome: ref.breadcrumbHome,
  aboutTerms: ['Currículum', 'IA local', 'Ollama'],
  labels: ref.labels,
}
