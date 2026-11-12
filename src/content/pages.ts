import type { Faq } from './faqs';

/**
 * Contenido de las páginas comerciales. Cada página tiene URL propia,
 * H1, título y metadescripción únicos, contenido propio y preguntas frecuentes.
 *
 * IMPORTANTE: aquí solo debe haber información que Pallayweb pueda cumplir.
 * No agregar testimonios, cifras de resultados, reseñas ni presencia en
 * países/oficinas que no se puedan acreditar.
 */

export type PageSection = {
  h2: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type ServicePageData = {
  /** Ruta con barra inicial y final, p. ej. "/tiendas-online/" */
  path: string;
  /** Nombre corto para enlaces y migas de pan */
  label: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  sections: PageSection[];
  faqs: Faq[];
  /** Rutas de servicios relacionados (enlazado interno) */
  related: string[];
  /** Mensaje que se precarga en WhatsApp */
  whatsappMessage: string;
};

export const SERVICE_PAGES: ServicePageData[] = [
  {
    path: '/diseno-de-paginas-web/',
    label: 'Diseño de páginas web',
    metaTitle: 'Diseño de páginas web profesionales | Pallayweb',
    metaDescription:
      'Diseño de páginas web a medida: responsive, rápidas y listas para Google. Sitios institucionales y corporativos con contenido editable. Pide tu cotización.',
    eyebrow: 'Diseño de páginas web',
    h1: 'Diseño de páginas web profesionales para tu empresa',
    intro:
      'Tu página web suele ser el primer contacto entre tu negocio y un cliente potencial. Diseñamos sitios institucionales y corporativos a medida que explican con claridad qué ofreces, transmiten confianza y facilitan que te contacten.',
    sections: [
      {
        h2: 'Qué incluye una página web de Pallayweb',
        bullets: [
          'Diseño a medida, alineado con tu marca y tu público.',
          'Diseño responsive: se ve y funciona bien en móvil, tableta y escritorio.',
          'Contenido editable (CMS) para que puedas cambiar textos, imágenes y secciones sin programar.',
          'SEO técnico on-page: metadatos, estructura semántica, velocidad y datos estructurados.',
          'Formulario de contacto e integración con WhatsApp.',
          'Una sesión de capacitación al entregar el proyecto.',
        ],
      },
      {
        h2: 'Cómo planteamos el diseño de tu sitio',
        paragraphs: [
          'Empezamos por tu negocio, no por una plantilla. En la fase de descubrimiento definimos el objetivo de la web (que te llamen, que pidan una cotización, que reserven), a quién te diriges y qué mensajes necesitas comunicar.',
          'Con eso definimos la estructura de páginas y creamos prototipos que validas antes de pasar a programación. Así evitamos sorpresas y cambios costosos al final del proyecto.',
        ],
      },
      {
        h2: 'Qué hace que una web transmita confianza',
        bullets: [
          'Un mensaje claro en los primeros segundos: qué haces y para quién.',
          'Datos de contacto visibles y fáciles de usar.',
          'Carga rápida y navegación sencilla, también desde el móvil.',
          'Diseño coherente y textos legibles.',
          'Información verdadera y verificable: no prometemos nada que tu negocio no pueda cumplir.',
        ],
      },
      {
        h2: 'Plazos de entrega',
        paragraphs: [
          'El plazo depende del tipo de proyecto y de su alcance: no es lo mismo una página sencilla que un sitio con varias secciones o un sistema a medida. Después de conocer tu proyecto te proponemos un cronograma.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Cuántas páginas necesita mi web?',
        a: 'Depende de tu negocio. Muchos negocios pequeños empiezan con una página bien optimizada y crecen después; otros necesitan varias páginas (servicios, nosotros, contacto). Nuestros planes van desde 1 página hasta sitios con páginas ilimitadas, y lo definimos contigo en la fase de descubrimiento.',
      },
      {
        q: '¿Qué necesito para empezar?',
        a: 'Lo ideal es contarnos a qué se dedica tu negocio, quiénes son tus clientes y qué quieres que haga la web. Si ya tienes logotipo, textos o ejemplos de sitios que te gustan, nos ayudan mucho; si no, te orientamos.',
      },
      {
        q: '¿Mi web se verá bien en el móvil?',
        a: 'Sí. Todas las páginas se diseñan para adaptarse a móvil, tableta y escritorio, y las probamos en distintos tamaños de pantalla antes de entregarlas.',
      },
      {
        q: '¿Puedo pedir cambios después de la entrega?',
        a: 'Sí. Según el plan, incluye un período de soporte posterior a la entrega, y después puedes contratar un plan de mantenimiento mensual para actualizaciones y mejoras.',
      },
    ],
    related: ['/landing-pages/', '/seo-posicionamiento-web/', '/mantenimiento-web/'],
    whatsappMessage:
      'Hola Pallayweb, quiero cotizar el diseño de una página web.',
  },

  {
    path: '/desarrollo-web-a-medida/',
    label: 'Desarrollo web y sistemas a medida',
    metaTitle: 'Desarrollo web a medida y sistemas web | Pallayweb',
    metaDescription:
      'Desarrollo web profesional y sistemas web a medida: paneles de administración, reservas, CRM, APIs e integraciones. Cuéntanos tu proyecto y te cotizamos.',
    eyebrow: 'Desarrollo web a medida',
    h1: 'Desarrollo web profesional y sistemas web a medida',
    intro:
      'Cuando una página web no es suficiente, desarrollamos plataformas y herramientas a medida: paneles de administración, sistemas de reservas, CRM, intranets y aplicaciones internas que se adaptan a la forma en que trabaja tu empresa.',
    sections: [
      {
        h2: 'Cuándo conviene un desarrollo a medida',
        paragraphs: [
          'Un desarrollo a medida tiene sentido cuando tu proceso de negocio no encaja en una plantilla o en una herramienta existente: tienes que gestionar clientes, reservas, pedidos o documentos de una forma particular, o necesitas conectar varias herramientas entre sí.',
          'Si tu necesidad se cubre bien con un sitio web o una tienda online, te lo diremos: no tiene sentido construir más de lo necesario.',
        ],
      },
      {
        h2: 'Qué podemos construir',
        bullets: [
          'Paneles de administración y gestión de contenidos.',
          'Sistemas de reservas y citas.',
          'CRM y gestión de clientes.',
          'Intranets y herramientas internas para tu operación.',
          'APIs e integraciones con otros servicios.',
          'Roles y permisos para que cada usuario vea solo lo que le corresponde.',
        ],
      },
      {
        h2: 'Tecnologías y forma de trabajo',
        paragraphs: [
          'Trabajamos con tecnologías modernas como React y TypeScript, con código limpio y entregas incrementales: ves avances reales durante el proyecto en lugar de esperar al final.',
          'Seguimos las cuatro fases de nuestro proceso: descubrimiento, diseño, desarrollo y lanzamiento. En la primera fase definimos alcance, plazos y presupuesto para que no haya sorpresas.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta un sistema web a medida?',
        a: 'Depende del alcance: cantidad de módulos, usuarios, integraciones y nivel de personalización. Cada proyecto se cotiza tras una primera conversación. Nuestro plan Empresa, pensado para sistemas y plataformas, parte desde US$ 350 (dólares estadounidenses).',
      },
      {
        q: '¿Puedo empezar con una versión pequeña y crecer después?',
        a: 'Sí. Trabajamos con entregas incrementales, de modo que puedes empezar por lo más importante y añadir funciones por etapas.',
      },
      {
        q: '¿Pueden integrarlo con las herramientas que ya uso?',
        a: 'Desarrollamos APIs e integraciones. En la fase de descubrimiento revisamos qué herramientas utilizas y qué es viable conectar.',
      },
      {
        q: '¿Qué información necesito para pedir una cotización?',
        a: 'Cuéntanos qué proceso quieres resolver, quién lo va a usar y qué herramientas utilizas hoy. Con eso podemos orientarte sobre alcance y plazos.',
      },
    ],
    related: ['/tiendas-online/', '/diseno-de-paginas-web/', '/mantenimiento-web/'],
    whatsappMessage:
      'Hola Pallayweb, quiero cotizar un sistema web a medida.',
  },

  {
    path: '/tiendas-online/',
    label: 'Tiendas online',
    metaTitle: 'Tiendas online y e-commerce a medida | Pallayweb',
    metaDescription:
      'Creamos tiendas online con pasarela de pago, gestión de stock y checkout optimizado, preparadas para vender y para Google. Solicita tu cotización.',
    eyebrow: 'Tiendas online',
    h1: 'Tiendas online y comercio electrónico a medida',
    intro:
      'Desarrollamos tiendas online completas, con pasarela de pago, gestión de inventario y una experiencia de compra fluida, para que puedas vender tus productos por internet con una base técnica sólida.',
    sections: [
      {
        h2: 'Qué incluye tu tienda online',
        bullets: [
          'Catálogo de productos con categorías y fichas de producto.',
          'Pasarelas de pago.',
          'Gestión de inventario y stock.',
          'Checkout optimizado, con los menos pasos posibles.',
          'Diseño responsive pensado para comprar desde el móvil.',
          'SEO técnico y optimización de velocidad.',
        ],
      },
      {
        h2: 'Qué influye en que una tienda venda',
        paragraphs: [
          'Una tienda no vende solo por existir. Cuidamos los factores que más influyen en la decisión de compra: un catálogo fácil de explorar, fichas de producto con buenas fotos y descripciones propias, un proceso de pago corto y una carga rápida.',
          'También importa la confianza: políticas de envío y devoluciones visibles, datos de contacto claros y un diseño profesional.',
        ],
      },
      {
        h2: 'Pagos, envíos e impuestos según tu mercado',
        paragraphs: [
          'Las pasarelas de pago, los métodos de envío y las obligaciones fiscales dependen del país donde vendas. Antes de desarrollar, revisamos contigo en qué mercados quieres vender y qué opciones aplican a cada uno, para no construir algo que luego no puedas usar.',
        ],
      },
      {
        h2: 'Una tienda preparada para buscadores',
        paragraphs: [
          'Aplicamos SEO técnico desde el inicio: URLs claras por categoría y producto, metadatos, estructura semántica y datos estructurados de producto, además de una carga rápida. Esto no garantiza posiciones, pero evita barreras técnicas que impiden que Google entienda tu catálogo.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Puedo gestionar yo mismo los productos y el stock?',
        a: 'Sí. La tienda incluye gestión de inventario para que puedas añadir productos, actualizar precios y controlar el stock sin depender de un programador.',
      },
      {
        q: '¿Puedo vender en varios países?',
        a: 'Es posible, pero requiere definir aspectos como monedas, impuestos, envíos y medios de pago de cada mercado. Lo revisamos contigo durante la fase de descubrimiento para acordar un alcance realista.',
      },
      {
        q: '¿Cuánto tarda en estar lista una tienda online?',
        a: 'Depende del tamaño del catálogo, de las integraciones y de las funciones que necesites. En la primera llamada te damos un cronograma concreto.',
      },
      {
        q: '¿Cuánto cuesta una tienda online?',
        a: 'Las tiendas online se cotizan según el alcance. Nuestro plan Empresa, que incluye e-commerce o sistemas a medida, parte desde US$ 350 (dólares estadounidenses).',
      },
    ],
    related: ['/seo-posicionamiento-web/', '/desarrollo-web-a-medida/', '/mantenimiento-web/'],
    whatsappMessage:
      'Hola Pallayweb, quiero cotizar una tienda online.',
  },

  {
    path: '/landing-pages/',
    label: 'Landing pages',
    metaTitle: 'Landing pages para campañas y captación | Pallayweb',
    metaDescription:
      'Diseñamos landing pages rápidas y enfocadas en la conversión para campañas, lanzamientos y captación de clientes. Pide tu cotización.',
    eyebrow: 'Landing pages',
    h1: 'Landing pages enfocadas en la conversión',
    intro:
      'Una landing page es una página con un único objetivo: que quien llega haga una acción concreta, como pedir una cotización, escribirte por WhatsApp o inscribirse. La diseñamos para campañas, lanzamientos y captación de clientes.',
    sections: [
      {
        h2: 'Qué incluye una landing page',
        bullets: [
          'Redacción orientada a la conversión (copywriting).',
          'Estructura pensada para un solo llamado a la acción.',
          'Diseño responsive y carga rápida.',
          'Formulario de contacto y botón de WhatsApp.',
          'Posibilidad de pruebas A/B para mejorar resultados.',
          'SEO técnico básico on-page.',
        ],
      },
      {
        h2: 'Elementos de una landing page que funciona',
        bullets: [
          'Una propuesta de valor clara y visible, sin necesidad de hacer scroll.',
          'Un solo objetivo y un llamado a la acción evidente.',
          'Un formulario corto: pedir menos datos suele facilitar que lo completen.',
          'Pruebas de confianza reales (solo si existen y se pueden verificar).',
          'Velocidad de carga alta, sobre todo desde el móvil.',
        ],
      },
      {
        h2: 'Landing page o sitio web completo',
        paragraphs: [
          'Una landing page es ideal cuando quieres promocionar una oferta o servicio concreto, o cuando necesitas lanzar rápido. Un sitio web completo es mejor cuando tu negocio tiene varios servicios, necesitas explicar tu empresa o quieres posicionarte en Google con varias páginas.',
          'Si no estás seguro de cuál necesitas, te ayudamos a decidirlo.',
        ],
      },
      {
        h2: 'Plazo de entrega',
        paragraphs: [
          'Una landing page suele ser el proyecto más rápido de abordar, porque tiene un único objetivo. El plazo concreto depende del contenido y del alcance, y te lo proponemos después de conocer tu proyecto.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Sirve la landing page para campañas de anuncios?',
        a: 'Sí, está pensada para recibir tráfico de campañas. Podemos dejarla preparada para medir resultados con las herramientas de analítica que utilices; cuéntanos cuáles.',
      },
      {
        q: '¿Puede publicarse en mi propio dominio?',
        a: 'Sí. Desplegamos la landing en tu dominio; si aún no tienes uno, te orientamos sobre cómo elegirlo.',
      },
      {
        q: '¿Qué necesito para empezar?',
        a: 'Necesitamos saber qué quieres promocionar, a quién va dirigido y qué acción esperas del visitante. Si ya tienes textos, imágenes o logotipo, los aprovechamos.',
      },
      {
        q: '¿Puedo ampliarla después a un sitio web completo?',
        a: 'Sí. Puedes empezar con una landing page y ampliar más adelante con páginas de servicios, contacto y otros contenidos.',
      },
    ],
    related: ['/diseno-de-paginas-web/', '/seo-posicionamiento-web/', '/mantenimiento-web/'],
    whatsappMessage:
      'Hola Pallayweb, quiero cotizar una landing page.',
  },

  {
    path: '/seo-posicionamiento-web/',
    label: 'Posicionamiento SEO',
    metaTitle: 'Posicionamiento SEO y SEO técnico para webs | Pallayweb',
    metaDescription:
      'SEO técnico y de contenido para que tu web sea rastreable, rápida y fácil de encontrar en Google. Sin promesas irreales. Pide tu cotización.',
    eyebrow: 'Posicionamiento SEO',
    h1: 'Posicionamiento SEO para tu página web',
    intro:
      'El SEO es el trabajo técnico y de contenido que ayuda a que Google entienda tu web y la muestre a personas que buscan lo que ofreces. Combinamos SEO técnico, investigación de palabras clave y contenido útil para atraer tráfico cualificado de forma sostenible.',
    sections: [
      {
        h2: 'Qué es el SEO y qué no es',
        paragraphs: [
          'El SEO mejora las condiciones para que tu web aparezca en buscadores, pero nadie controla las posiciones de Google. Por eso no prometemos ni garantizamos el primer puesto, ni plazos exactos. Los resultados dependen de la competencia, de la antigüedad del sitio y de la calidad del contenido, y suelen tardar meses en consolidarse.',
        ],
      },
      {
        h2: 'Qué trabajamos',
        bullets: [
          'SEO técnico: rastreo e indexación, canonical, sitemap, robots.txt, datos estructurados y renderizado.',
          'Velocidad y Core Web Vitals.',
          'Investigación de palabras clave (keyword research) y estructura de páginas según lo que busca tu público.',
          'Contenido claro, útil y verificable para cada servicio o producto.',
          'Enlazado interno y metadatos (títulos y descripciones) por página.',
          'Reportes mensuales en los planes de SEO continuo.',
        ],
      },
      {
        h2: 'Cómo empezamos',
        paragraphs: [
          'Partimos de una auditoría para detectar barreras técnicas y oportunidades de contenido. Después priorizamos las acciones con mayor impacto, las implementamos y damos seguimiento con datos de Google Search Console.',
        ],
      },
      {
        h2: 'SEO para negocios que atienden a más de un país',
        paragraphs: [
          'Si tu negocio atiende a clientes de varios países, analizamos si realmente hacen falta versiones por idioma o región. No duplicamos páginas solo para añadir nombres de países: preferimos contenido útil y bien estructurado, con señales técnicas correctas.',
        ],
      },
      {
        h2: 'Contenido preparado para buscadores y asistentes de IA',
        paragraphs: [
          'Los buscadores y los sistemas de búsqueda basados en inteligencia artificial se apoyan en contenido claro, bien estructurado y consistente. Cuidamos los encabezados, los datos estructurados y la información sobre tu empresa y tus servicios. No existe una garantía de aparecer en respuestas de IA, pero un sitio ordenado y rastreable parte con ventaja.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Cuánto tarda en verse el resultado del SEO?',
        a: 'Normalmente varios meses. Depende de la competencia de tus palabras clave, de la antigüedad de tu sitio y de la calidad del contenido. Mientras tanto, medimos avances con Search Console: páginas indexadas, impresiones y clics.',
      },
      {
        q: '¿Garantizan aparecer en el primer lugar de Google?',
        a: 'No. Nadie puede garantizarlo. Lo que sí hacemos es eliminar barreras técnicas, mejorar el contenido y medir el avance con transparencia.',
      },
      {
        q: '¿Qué diferencia hay entre el SEO incluido en la web y el SEO mensual?',
        a: 'El SEO técnico on-page (metadatos, velocidad, semántica y datos estructurados) se incluye al construir el sitio. El SEO mensual añade trabajo continuo de contenido, seguimiento y mejoras.',
      },
      {
        q: '¿Necesito Google Search Console?',
        a: 'Sí, es recomendable. Es gratuito y muestra cómo ve Google tu sitio: qué páginas indexa, con qué búsquedas apareces y qué errores encuentra.',
      },
    ],
    related: ['/diseno-de-paginas-web/', '/tiendas-online/', '/mantenimiento-web/'],
    whatsappMessage:
      'Hola Pallayweb, quiero cotizar un servicio de SEO.',
  },

  {
    path: '/mantenimiento-web/',
    label: 'Mantenimiento web',
    metaTitle: 'Mantenimiento web y soporte técnico mensual | Pallayweb',
    metaDescription:
      'Planes de mantenimiento web: copias de seguridad, actualizaciones de seguridad, monitoreo de velocidad y soporte prioritario. Mantén tu sitio rápido y seguro.',
    eyebrow: 'Mantenimiento web',
    h1: 'Mantenimiento web y soporte técnico mensual',
    intro:
      'Un sitio web no se termina el día del lanzamiento: necesita actualizaciones, copias de seguridad y vigilancia para seguir siendo rápido y seguro. Ofrecemos planes mensuales de mantenimiento para que no tengas que preocuparte por la parte técnica.',
    sections: [
      {
        h2: 'Por qué una web necesita mantenimiento',
        paragraphs: [
          'Las tecnologías sobre las que funciona un sitio cambian con frecuencia: aparecen actualizaciones de seguridad, navegadores nuevos y exigencias de velocidad más altas. Sin mantenimiento, una web puede volverse lenta, quedar expuesta a vulnerabilidades o dejar de funcionar correctamente.',
        ],
      },
      {
        h2: 'Qué incluyen los planes de mantenimiento',
        bullets: [
          'Copias de seguridad (backups).',
          'Actualizaciones de seguridad.',
          'Monitoreo de velocidad.',
          'Soporte prioritario ante incidencias.',
          'Mejoras y ajustes continuos.',
        ],
      },
      {
        h2: 'Cómo funciona',
        paragraphs: [
          'El mantenimiento se contrata como un plan mensual. Al acordarlo definimos contigo qué tareas incluye, cómo nos comunicamos y cuáles son los tiempos de respuesta, de modo que sepas qué esperar desde el principio.',
          'Está pensado para los sitios que desarrollamos nosotros. Si tu web fue creada por otro equipo, cuéntanos cómo está hecha y evaluamos si podemos hacernos cargo.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Qué pasa si mi web deja de funcionar?',
        a: 'Con el soporte prioritario del plan, revisamos la incidencia y trabajamos para restablecer el servicio. Los tiempos de respuesta se acuerdan al contratar el plan.',
      },
      {
        q: '¿El mantenimiento incluye cambios de contenido?',
        a: 'Depende del plan. Los cambios de contenido y las mejoras se definen en la propuesta, para que sepas exactamente qué entra en la cuota mensual.',
      },
      {
        q: '¿Necesito mantenimiento si mi web es nueva?',
        a: 'Las webs nuevas incluyen un período de soporte según el plan contratado. Pasado ese período, conviene contar con un plan de mantenimiento para mantener la seguridad y la velocidad.',
      },
    ],
    related: ['/diseno-de-paginas-web/', '/tiendas-online/', '/seo-posicionamiento-web/'],
    whatsappMessage:
      'Hola Pallayweb, quiero información sobre el mantenimiento web.',
  },
];

export type ContactPageData = {
  path: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  checklist: string[];
  after: string[];
};

export const CONTACT_PAGE: ContactPageData = {
  path: '/contacto/',
  metaTitle: 'Contacto y cotización de proyectos web | Pallayweb',
  metaDescription:
    'Solicita una cotización para tu página web, tienda online o sistema web. Escríbenos por WhatsApp, correo o formulario y te respondemos lo antes posible.',
  h1: 'Solicita tu cotización',
  intro:
    'Cuéntanos qué necesitas y te respondemos con una propuesta y un presupuesto sin compromiso. Puedes escribirnos por WhatsApp, por correo o con el formulario de esta página.',
  checklist: [
    'Qué tipo de proyecto necesitas: página web, landing page, tienda online, sistema web, SEO o mantenimiento.',
    'A qué se dedica tu negocio y quiénes son tus clientes.',
    'Si ya tienes dominio, logotipo, textos o una web actual.',
    'Qué quieres lograr con el proyecto y para cuándo lo necesitas.',
    'En qué país y zona horaria te encuentras, para coordinar reuniones.',
  ],
  after: [
    'Te respondemos lo antes posible con una propuesta y presupuesto sin compromiso.',
    'Si avanzamos, agendamos una primera llamada en tu zona horaria y definimos alcance y cronograma.',
    'Trabajamos de forma 100% remota con herramientas colaborativas.',
  ],
};

export const HOME_META = {
  path: '/',
  metaTitle: 'Diseño y desarrollo web profesional | Pallayweb',
  metaDescription:
    'Pallayweb diseña y desarrolla páginas web, landing pages, tiendas online y sistemas web a medida. Trabajo 100% remoto para América y Europa. Cotiza hoy.',
};

export const NOT_FOUND_META = {
  metaTitle: 'Página no encontrada | Pallayweb',
  metaDescription: 'La página que buscas no existe o ha cambiado de dirección.',
};

/** Enlaces a páginas de servicio para footer y tarjetas de la home. */
export const SERVICE_NAV = SERVICE_PAGES.map((p) => ({
  label: p.label,
  href: p.path,
}));

/**
 * Páginas legales: RUTAS PREPARADAS, contenido PENDIENTE.
 * No se redacta texto legal ficticio. Las páginas muestran un aviso de
 * "documento en preparación", llevan noindex y no están en el sitemap ni en
 * el footer. Ver docs/LISTA-VERIFICACION-LEGAL.md.
 */
export type LegalPageData = {
  path: string;
  label: string;
  metaTitle: string;
  h1: string;
  facts: string[];
};

export const LEGAL_PAGES: LegalPageData[] = [
  {
    path: '/politica-de-privacidad/',
    label: 'Política de privacidad',
    metaTitle: 'Política de privacidad (en preparación) | Pallayweb',
    h1: 'Política de privacidad',
    facts: [
      'El formulario de contacto de este sitio no guarda tus datos en un servidor propio: al enviarlo se abre un chat de WhatsApp con tu mensaje ya redactado, y eres tú quien decide enviarlo.',
      'El código de este sitio no incluye herramientas de analítica ni de publicidad.',
    ],
  },
  {
    path: '/terminos-y-condiciones/',
    label: 'Términos y condiciones',
    metaTitle: 'Términos y condiciones (en preparación) | Pallayweb',
    h1: 'Términos y condiciones',
    facts: [],
  },
];
