import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/es'

export const copy: ListCopy = {
  title: 'Las mejores herramientas locales de etiquetado: crea datasets en tu equipo',
  seoTitle: 'Mejores herramientas locales para etiquetar tus datos',
  metaDescription: 'Etiqueta datos en tu propio equipo: Labelme, X-AnyLabeling, Label Studio, CVAT y más, comparadas por tipo de datos, equipo, precio y licencia.',
  twitterDescription: 'Herramientas de etiquetado que funcionan en tu ordenador o servidor: imágenes, vídeo, texto, audio, células y poses animales, con precio y licencia.',
  intro: 'Estas herramientas permiten anotar tus propios datos en hardware que controlas, el primer paso para entrenar o revisar un modelo. Las opciones cubren el etiquetado de escritorio para una persona ({app:labelme}, {app:x-anylabeling}), servidores de equipo ({app:cvat}, {app:label-studio}, {app:geti}), revisión de datasets ({app:fiftyone}) e imágenes científicas ({app:sleap}, {app:cellpose}). La tabla final reúne las {N} entradas de esta lista.',
  audience: 'Quienes crean o limpian datasets y quieren mantener los datos en sus equipos',
  readTime: '6 min de lectura',
  primaryTerm: 'herramienta local de etiquetado de datos',
  targetKeywords: [
    'herramienta de etiquetado local',
    'anotación autoalojada',
    'anotar imágenes sin conexión',
    'etiquetado de imágenes open source',
    'alternativa a label studio autoalojada',
    'crear dataset para ia local',
    'anotación de vídeo autoalojada',
  ],
  leadAnswerBlock: '**Para etiquetar imágenes por tu cuenta, empieza con Labelme o X-AnyLabeling.** En equipo, usa CVAT; para texto, audio e imágenes en un mismo sitio, Label Studio.',
  quickAnswer: {
    question: '¿Cuál es la mejor herramienta local de etiquetado de datos?',
    answer: 'Depende de los datos y del equipo. Labelme y X-AnyLabeling sirven a una persona con imágenes, CVAT a equipos de imagen y vídeo, y Label Studio cubre texto, audio e imágenes en un servidor.',
    bullets: [
      'Etiquetado de imágenes en escritorio para una persona: Labelme o X-AnyLabeling.',
      'Equipos de imagen y vídeo con revisión: CVAT.',
      'Texto, audio, imágenes y series temporales: Label Studio.',
      'Células o poses animales: Cellpose o SLEAP.',
    ],
  },
  tldr: {
    title: 'Puntos clave',
    one: 'Las herramientas locales de etiquetado se eligen por tipo de datos, tamaño del equipo y ayuda de modelos deseada.',
    plain: 'Para enseñar a un modelo, alguien tiene que marcar lo que hay en los datos: un recuadro sobre un objeto, una categoría para una frase. Estas herramientas hacen ese trabajo en tu ordenador o servidor.',
    items: [
      'Una persona, imágenes: {app:labelme} o {app:x-anylabeling}.',
      'Equipos: {app:cvat}, {app:label-studio} o {app:geti}.',
      'Encontrar problemas en un dataset: {app:fiftyone}.',
      'Imágenes científicas: {app:cellpose} para células, {app:sleap} para poses animales.',
    ],
  },
  which: {
    title: 'Qué herramienta encaja con tu tarea',
    text: 'Empieza por el tipo de datos y el número de personas.',
    items: [
      'Quieres un programa de escritorio sencillo: {app:labelme}.',
      'Quieres que los modelos propongan etiquetas: {app:x-anylabeling}.',
      'Varias personas comparten un servidor: {app:cvat} o {app:label-studio}.',
      'Etiquetar, entrenar y ejecutar en un mismo sitio: {app:geti}.',
    ],
  },
  picks: [
    {
      slug: 'x-anylabeling',
      role: 'Etiquetado de escritorio con preetiquetas',
      bestFor: 'Una persona, muchas imágenes',
      why: '**X-AnyLabeling es una herramienta de escritorio gratuita con licencia GPL-3.0 que usa modelos como YOLO, SAM y OCR para proponer etiquetas.** Trabaja con imágenes, vídeo y nubes de puntos.',
      skip: 'Ten en cuenta que las descargas de macOS en la [página de versiones](https://github.com/CVHub520/X-AnyLabeling/releases/tag/v4.3.5) figuran como sin firmar, y que el chatbot y el analizador de documentos pueden enviar datos a servicios externos que configures.',
    },
    {
      slug: 'labelme',
      role: 'Anotación de escritorio sencilla a JSON',
      bestFor: 'Un comienzo sencillo',
      why: '**Labelme guarda un archivo JSON por imagen, con polígonos, rectángulos y otras formas, y ofrece ayuda de IA sin conexión.** Según su [política de privacidad](https://labelme.io/privacy-policy), tus imágenes no se suben. Si conectas un agente de IA en la aplicación de pago, ese agente puede recibir la imagen abierta y sus etiquetas.',
      skip: 'Ten en cuenta que hay dos vías: el paquete Python de código abierto GPL-3.0 o una [aplicación independiente](https://labelme.io/docs/install-labelme-app) de pago, con descarga tras iniciar sesión y una prueba corta.',
    },
    {
      slug: 'label-studio',
      role: 'Un servidor para muchos tipos de datos',
      bestFor: 'Texto, audio e imágenes juntos',
      why: '**Label Studio Community Edition es una aplicación web con licencia Apache-2.0 para texto, audio, imágenes, vídeo, HTML y series temporales, con API REST.** Se instala con pip o Docker; la documentación pide al menos 8 GB de RAM.',
      skip: 'Ten en cuenta que las estadísticas de uso y los informes de errores vienen activados, la edición gratuita no tiene roles y, por los [avisos de seguridad](https://github.com/HumanSignal/label-studio/security/advisories) publicados, conviene usar la versión 1.23.2 o posterior.',
    },
    {
      slug: 'cvat',
      role: 'Anotación de imagen y vídeo para equipos',
      bestFor: 'Revisión y roles',
      why: '**CVAT Community es una herramienta autoalojada con licencia MIT para imagen, vídeo, audio y datos 3D, con organizaciones, roles y revisión.** Se instala con Docker Compose.',
      skip: 'Ten en cuenta que los modelos de segmentación más nuevos no están en la edición gratuita y que, por los [avisos de seguridad](https://github.com/cvat-ai/cvat/security/advisories) publicados, conviene usar la versión 2.87.0 o posterior.',
    },
    {
      slug: 'geti',
      role: 'Etiquetar, entrenar y ejecutar modelos de visión',
      bestFor: 'De la foto al modelo',
      why: '**Geti es una plataforma de código abierto para etiquetar imágenes, entrenar un modelo de visión y ejecutarlo en tu hardware.** La documentación pide 8 hilos de CPU, 16 GB de RAM y 40 GB de disco.',
      skip: 'Ten en cuenta que la [guía de instalación](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md) no describe inicio de sesión integrado e indica escucha en todas las interfaces de red por defecto; algunos modelos tienen licencias propias, entre ellas AGPL.',
    },
    {
      slug: 'fiftyone',
      role: 'Revisar datasets existentes',
      bestFor: 'Encontrar errores de anotación',
      why: '**FiftyOne sirve para explorar datasets, comparar predicciones y encontrar errores de anotación.** Su [guía de anotación](https://docs.voxel51.com/user_guide/annotation.html) describe la edición integrada como pensada para correcciones puntuales.',
      skip: 'Ten en cuenta que el seguimiento de uso viene activado y se desactiva con FIFTYONE_DO_NOT_TRACK; la conexión con CVAT apunta a un servidor alojado si no la cambias.',
    },
    {
      slug: 'sleap',
      role: 'Seguimiento de poses animales',
      bestFor: 'Vídeos de estudios de conducta',
      why: '**SLEAP sigue poses de animales: etiquetas unos fotogramas, entrenas, predices y corriges.** Es gratuito con licencia BSD-3-Clause-Clear, que no concede derechos de patente.',
      skip: 'Ten en cuenta que se instala desde un terminal y que un aviso de uso viene activado, como muestra su [archivo de preferencias](https://github.com/talmolab/sleap/blob/develop/sleap/prefs.py).',
    },
    {
      slug: 'cellpose',
      role: 'Máscaras de células y núcleos',
      bestFor: 'Imágenes de microscopio',
      why: '**Cellpose dibuja máscaras de células y núcleos, deja corregirlas en una ventana y reentrena con tus correcciones.** Se instala con Python y necesita al menos 8 GB de RAM.',
      skip: 'Ten en cuenta que, según la [página del proyecto](https://github.com/MouseLand/cellpose), los modelos se entrenaron con datos de licencia no comercial; revísalo antes de un uso comercial.',
    },
  ],
  table: {
    title: 'Las opciones en paralelo',
    text: 'Sistemas, precio, licencia y última actualización, leídos de la ficha de cada app.',
  },
  how: {
    title: 'Cómo elegir',
    items: [
      '**Tipo de datos.** Imagen, vídeo, texto, audio, 3D o imágenes científicas reducen pronto la lista.',
      '**Personas.** Una sola puede usar un programa de escritorio; un equipo necesita cuentas y revisión.',
      '**Ayuda de modelos.** Las preetiquetas ahorran clics, pero una persona debe revisarlas.',
      '**Exportación.** El formato debe coincidir con tu herramienta de entrenamiento.',
    ],
  },
  all: {
    title: 'Las {N} herramientas de etiquetado de esta lista',
    text: 'Entradas del directorio en la categoría de etiquetado de datos. Las que no tienen actualizaciones recientes llevan un aviso.',
  },
  method: {
    title: 'Cómo elegimos',
    content: [
      'Una opción necesita su propia reseña de PromptQuorum, funcionar en tu ordenador o servidor y una actualización en los últimos tres meses. Son elecciones editoriales para tareas distintas, no una clasificación medida.',
      'Los datos proceden de la reseña de cada app y de las páginas del creador que enlaza, comprobadas hasta el 2 de enero de 2027. PromptQuorum no ha ejecutado ni medido estas herramientas y no afirma nada sobre la calidad de las etiquetas ni la velocidad.',
    ],
  },
  mistakes: {
    title: 'Errores frecuentes',
    items: [
      '**Aceptar preetiquetas sin revisar.** El borrador de un modelo puede tener fallos que se repiten en todo el conjunto.',
      '**Empezar sin una guía.** Escribe qué significa cada clase antes del primer lote.',
      '**Etiquetar personas sin base.** Revisa las normas de privacidad y consentimiento para imágenes, voces y textos sobre personas. Esta página es información general, no asesoramiento jurídico.',
      '**Abrir un servidor de etiquetado a internet.** Mantenlo tras un inicio de sesión y actualizado. Esto no es asesoramiento de seguridad.',
    ],
  },
  faq: {
    title: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿Mis datos se quedan en mi equipo?',
        a: 'Una instalación local conserva los archivos contigo, pero algunas herramientas envían estadísticas o se conectan a servicios configurados. Mira la nota de cada opción.',
      },
      {
        q: '¿Qué herramienta sirve para etiquetar texto?',
        a: 'Label Studio es aquí la opción para texto, junto con audio e imágenes.',
      },
      {
        q: '¿Son gratuitas?',
        a: 'Varias son de código abierto. Labelme vende además una aplicación independiente y algunos proyectos tienen ediciones de pago. La tabla muestra precio y licencia.',
      },
      {
        q: '¿Necesito una tarjeta gráfica?',
        a: 'Para etiquetar a mano normalmente no. Las preetiquetas y el entrenamiento van más rápido con ella.',
      },
      {
        q: '¿Puedo afinar un modelo con estas etiquetas?',
        a: 'Sí, si el formato de exportación sirve a tu herramienta de entrenamiento y tienes los derechos sobre los datos.',
      },
      {
        q: '¿Gana dinero PromptQuorum con estos enlaces?',
        a: 'En el momento de redactar, PromptQuorum no tiene relación de afiliación con las herramientas de esta página y ningún enlace genera comisión.',
      },
    ],
  },
  sources: {
    title: 'Fuentes',
    items: [
      'La reseña de cada app y las páginas del creador enlazadas en cada opción, comprobadas hasta el 2 de enero de 2027.',
      '[Directorio de apps de IA local de PromptQuorum](/directory): las fichas que lee esta página.',
    ],
  },
  related: {
    title: 'Lecturas relacionadas',
    items: [
      '[Herramientas de entrenamiento y operación de LLM locales, comparadas](/power-local-llm/local-llm-train-operate-compared): qué hacer con el dataset terminado.',
      '[Ajuste fino de LLM locales con LoRA](/local-llms/fine-tuning-local-llms-lora): cómo usa el entrenamiento tus ejemplos.',
      '[Directorio de apps de IA local](/directory): más herramientas de IA local.',
    ],
  },
  breadcrumbHome: 'Inicio',
  aboutTerms: [
    'Etiquetado de datos',
    'Anotación de imágenes',
    'Datasets',
  ],
  labels: base.labels,
}
