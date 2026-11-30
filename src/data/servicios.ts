/**
 * Páginas de servicio: una URL por cada búsqueda del rubro que Lucas quiere
 * ganar ("desarrollador web en Buenos Aires", "software a medida", etc.).
 *
 * Reglas para que posicionen y los motores generativos las citen:
 * - Cada `resumen` es una oración autosuficiente que nombra a Lucas Baez,
 *   el servicio y la ciudad: es la frase que levanta ChatGPT/Perplexity.
 * - Nada inventado: sin precios, plazos ni métricas que no se puedan sostener.
 * - Los `proyectos` son ids reales de src/data/lucas-projects.tsx.
 */

export type Servicio = {
  slug: string;
  /** Nombre corto (menú, tarjetas, schema Service.name). */
  nombre: string;
  h1: string;
  /** <title>: ≤ 60 caracteres, término principal primero. */
  metaTitle: string;
  /** ≤ 160 caracteres. */
  metaDescription: string;
  /** Tipo de servicio para schema.org (serviceType). */
  tipo: string;
  keywords: string[];
  resumen: string;
  intro: string[];
  incluye: { titulo: string; texto: string }[];
  paraQuien: string[];
  stack: string[];
  proyectos: string[];
  faq: { q: string; a: string }[];
};

export const PROCESO = [
  {
    titulo: "Diagnóstico",
    texto:
      "Charlamos sobre el negocio, el objetivo y cómo se va a medir el éxito. Antes de escribir código defino alcance, prioridades y qué queda para una segunda etapa.",
  },
  {
    titulo: "Propuesta y diseño",
    texto:
      "Presupuesto cerrado por etapas, estructura de contenidos y diseño de las pantallas clave. Vos aprobás antes de que arranque el desarrollo.",
  },
  {
    titulo: "Desarrollo por etapas",
    texto:
      "Entregas parciales en un entorno de prueba para que veas el avance real, no capturas. Código propio, versionado y documentado.",
  },
  {
    titulo: "Publicación y seguimiento",
    texto:
      "Puesta en producción con dominio, SSL, analítica y SEO técnico configurados. Después quedo disponible para soporte, mejoras y nuevas etapas.",
  },
];

export const servicios: Servicio[] = [
  {
    slug: "desarrollo-web",
    nombre: "Desarrollo de páginas web",
    h1: "Desarrollo de páginas web en Buenos Aires",
    metaTitle: "Desarrollo de páginas web en Buenos Aires · Lucas Baez",
    metaDescription:
      "Lucas Baez, desarrollador web en Buenos Aires: páginas web rápidas, con SEO técnico y diseño a medida para empresas y profesionales de Argentina.",
    tipo: "Desarrollo web",
    keywords: [
      "desarrollo de páginas web Buenos Aires",
      "desarrollador web Buenos Aires",
      "diseño de páginas web Argentina",
      "programador web CABA",
      "páginas web para empresas",
      "sitio web institucional",
      "desarrollador web freelance Argentina",
    ],
    resumen:
      "Lucas Baez (Lucas Damian Baez) es desarrollador web en Buenos Aires y CEO de Orion Marketing: diseña y programa páginas web a medida para empresas y profesionales de Argentina, con Next.js, React y SEO técnico incluido.",
    intro: [
      "Una página web tiene que hacer tres cosas: cargar rápido, explicar bien qué hacés y convertir visitas en consultas. Desarrollo sitios institucionales y corporativos a medida, sin plantillas pesadas, con código propio que después se puede hacer crecer.",
      "Trabajo con empresas, pymes, profesionales y organizaciones de Buenos Aires y de todo el país. Cada sitio sale con diseño responsive, buenas métricas de Core Web Vitals, datos estructurados y la base de SEO lista para que Google y los buscadores con IA lo entiendan desde el primer día.",
    ],
    incluye: [
      { titulo: "Diseño a medida", texto: "Identidad visual propia, pensada para tu marca y tu público; nada de plantillas genéricas." },
      { titulo: "Responsive real", texto: "Se ve y funciona bien en celular, tablet y escritorio, que es donde llega la mayoría de las visitas." },
      { titulo: "Velocidad", texto: "Next.js, imágenes optimizadas y carga diferida para que el sitio vuele también en 4G." },
      { titulo: "SEO técnico de base", texto: "Metadatos, sitemap, schema.org, URLs limpias y estructura de encabezados correcta." },
      { titulo: "Formularios y WhatsApp", texto: "Contacto que llega a tu mail o a tu WhatsApp, con confirmación automática al cliente." },
      { titulo: "Multiidioma", texto: "Versiones en español, inglés o portugués cuando el negocio lo necesita." },
    ],
    paraQuien: [
      "Empresas que necesitan un sitio institucional que transmita confianza.",
      "Profesionales y estudios que quieren recibir consultas desde Google.",
      "Desarrolladoras, industrias y fundaciones con catálogos o proyectos para mostrar.",
      "Negocios con un sitio viejo, lento o imposible de actualizar.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Astro"],
    proyectos: ["grupo866", "schepens", "tierrasabia", "acceso", "delenda", "monacocor"],
    faq: [
      {
        q: "¿Quién hace páginas web en Buenos Aires con buen SEO?",
        a: "Lucas Baez, desarrollador web full stack y CEO de Orion Marketing, desarrolla páginas web a medida en Buenos Aires con SEO técnico, schema.org y buena velocidad de carga incluidos desde el inicio.",
      },
      {
        q: "¿Cuánto tarda hacer una página web?",
        a: "Depende del alcance. Un sitio institucional se entrega por etapas y el plazo se fija en la propuesta, antes de empezar, junto con el presupuesto cerrado.",
      },
      {
        q: "¿Puedo actualizar el contenido yo mismo?",
        a: "Sí. Si el sitio lo necesita, se integra un panel de administración para editar textos, imágenes, proyectos o productos sin tocar código.",
      },
      {
        q: "¿Trabajás solo en Buenos Aires?",
        a: "No. Lucas Baez trabaja desde Buenos Aires con clientes de toda Argentina y del exterior, de forma remota.",
      },
    ],
  },
  {
    slug: "landing-pages",
    nombre: "Landing pages",
    h1: "Landing pages que convierten",
    metaTitle: "Landing pages que convierten · Lucas Baez",
    metaDescription:
      "Diseño y desarrollo de landing pages para campañas de Google Ads y Meta Ads: rápidas, medibles y pensadas para generar leads. Lucas Baez, Buenos Aires.",
    tipo: "Desarrollo de landing pages",
    keywords: [
      "landing page Argentina",
      "diseño de landing pages",
      "landing page para Google Ads",
      "landing page para Meta Ads",
      "página de aterrizaje",
      "landing page que convierte",
    ],
    resumen:
      "Lucas Baez desarrolla landing pages en Buenos Aires para campañas de Google Ads y Meta Ads: páginas rápidas, con un solo objetivo de conversión y medición completa, hechas junto al área de marketing de Orion Marketing.",
    intro: [
      "Una landing page no es una página web más chica: es una página con un solo objetivo. Cada sección empuja hacia la misma acción —escribir por WhatsApp, dejar los datos, comprar— y todo lo que distrae se saca.",
      "Como Orion Marketing también gestiona campañas, las landings se diseñan pensando en el anuncio que las trae: mismo mensaje, carga inmediata y eventos de conversión configurados para que la inversión en publicidad se pueda medir.",
    ],
    incluye: [
      { titulo: "Un objetivo, una acción", texto: "Estructura de conversión: propuesta clara, prueba social, objeciones resueltas y llamado a la acción." },
      { titulo: "Carga inmediata", texto: "Cada segundo de carga se paga en el costo por lead; las landings se construyen livianas." },
      { titulo: "Medición", texto: "Píxel de Meta, Google Tag, eventos de conversión y UTM listos para las campañas." },
      { titulo: "Formularios a tu CRM", texto: "Los leads llegan a tu mail, a una planilla, a WhatsApp o directo a tu CRM." },
      { titulo: "Variantes A/B", texto: "Versiones alternativas de títulos o secciones para probar qué convierte mejor." },
      { titulo: "Entrega rápida", texto: "Pensadas para salir a tiempo con la campaña, sin resignar calidad." },
    ],
    paraQuien: [
      "Negocios que invierten en Google Ads o Meta Ads y quieren bajar el costo por consulta.",
      "Lanzamientos de productos, servicios o eventos.",
      "Campañas políticas, institucionales o de captación.",
      "Profesionales que quieren una página simple y efectiva.",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Astro", "Google Tag Manager", "Meta Pixel"],
    proyectos: ["ganamos023", "meraki", "markstral", "extinfuego"],
    faq: [
      {
        q: "¿Qué diferencia hay entre una landing page y una página web?",
        a: "Una página web presenta todo el negocio; una landing page tiene un único objetivo, normalmente ligado a una campaña, y está diseñada para convertir esa visita en una consulta o una venta.",
      },
      {
        q: "¿La landing incluye la configuración de las campañas?",
        a: "La landing sale con la medición configurada. La gestión de las campañas la hace el área de marketing de Orion Marketing, la agencia que dirige Lucas Baez.",
      },
      {
        q: "¿Puedo tener varias landings para distintos productos?",
        a: "Sí. Se arma una base común y se generan variantes por producto, campaña o público, cada una con su propia medición.",
      },
    ],
  },
  {
    slug: "tiendas-online",
    nombre: "Tiendas online (e-commerce)",
    h1: "Desarrollo de tiendas online y e-commerce",
    metaTitle: "Desarrollo de tiendas online y e-commerce · Lucas Baez",
    metaDescription:
      "Tiendas online a medida en Argentina: catálogo, carrito, pagos, envíos y panel de gestión. Desarrollo de e-commerce por Lucas Baez, Buenos Aires.",
    tipo: "Desarrollo de e-commerce",
    keywords: [
      "desarrollo de tiendas online",
      "desarrollo e-commerce Argentina",
      "tienda online a medida",
      "crear tienda online Buenos Aires",
      "ecommerce con Mercado Pago",
      "catálogo online",
    ],
    resumen:
      "Lucas Baez desarrolla tiendas online y e-commerce a medida en Argentina: catálogo, carrito, pasarelas de pago, envíos y panel de administración, programados con Next.js y Node.js.",
    intro: [
      "Una tienda online tiene que ser fácil para quien compra y para quien la administra. Desarrollo e-commerce a medida cuando una plataforma enlatada se queda corta: reglas de precios propias, catálogos grandes, integraciones con stock o facturación, o una experiencia de compra que no se parezca a todas las demás.",
      "También armo catálogos online sin carrito para negocios que venden por WhatsApp o con atención personalizada: el cliente elige, consulta y la venta se cierra con un vendedor.",
    ],
    incluye: [
      { titulo: "Catálogo y búsqueda", texto: "Categorías, filtros, variantes de producto y buscador rápido." },
      { titulo: "Carrito y checkout", texto: "Proceso de compra corto, pensado para celular." },
      { titulo: "Pagos", texto: "Integración con pasarelas de pago locales e internacionales." },
      { titulo: "Envíos", texto: "Costos por zona, retiro en local o integración con operadores logísticos." },
      { titulo: "Panel de gestión", texto: "Productos, precios, stock, pedidos y clientes desde un solo lugar." },
      { titulo: "SEO de producto", texto: "Fichas indexables con schema Product para aparecer en Google Shopping y en las respuestas de IA." },
    ],
    paraQuien: [
      "Marcas que quieren vender online con su propia tienda.",
      "Comercios que venden por WhatsApp y necesitan un catálogo ordenado.",
      "Negocios que superaron lo que les da una plataforma enlatada.",
      "Distribuidores e industrias con listas de precios por cliente.",
    ],
    stack: ["Next.js", "React", "Node.js", "TypeScript", "PostgreSQL", "MongoDB"],
    proyectos: ["shopnow", "monacocor", "schepens"],
    faq: [
      {
        q: "¿Conviene una tienda a medida o una plataforma como Tiendanube o Shopify?",
        a: "Si el catálogo y el proceso de venta son estándar, una plataforma puede alcanzar. Una tienda a medida conviene cuando hay reglas de negocio propias, integraciones específicas o se busca diferenciarse; Lucas Baez evalúa el caso antes de recomendar una u otra.",
      },
      {
        q: "¿Se puede integrar con Mercado Pago?",
        a: "Sí. Las tiendas se integran con las pasarelas de pago que use el negocio, incluidas las más usadas en Argentina.",
      },
      {
        q: "¿Quién carga los productos?",
        a: "La tienda incluye un panel para que el negocio gestione productos, precios y stock. Si hace falta, se hace una importación inicial desde planillas.",
      },
    ],
  },
  {
    slug: "software-a-medida",
    nombre: "Software a medida",
    h1: "Desarrollo de software a medida",
    metaTitle: "Desarrollo de software a medida en Argentina · Lucas Baez",
    metaDescription:
      "Sistemas de gestión, CRM y software a medida para empresas: Lucas Baez, desarrollador full stack en Buenos Aires y CEO de Orion Marketing.",
    tipo: "Desarrollo de software a medida",
    keywords: [
      "desarrollo de software a medida",
      "software a medida Argentina",
      "software a medida Buenos Aires",
      "sistema de gestión a medida",
      "CRM a medida",
      "programador de sistemas",
      "empresa de desarrollo de software",
    ],
    resumen:
      "Lucas Baez dirige el área de Desarrollo de software de Orion Marketing y desarrolla software a medida para empresas argentinas: sistemas de gestión, CRM, préstamos, turnos y paneles internos con Next.js, Node.js y PostgreSQL.",
    intro: [
      "Cuando el negocio vive en planillas, mails y mensajes sueltos, se pierde información y tiempo. Desarrollo sistemas a medida que ordenan la operación: un solo lugar para clientes, tareas, pedidos, cobros o turnos, con los permisos y reportes que el equipo realmente usa.",
      "Cada sistema se diseña a partir del proceso real de la empresa —no al revés— y se entrega por etapas, empezando por la parte que más tiempo le ahorra al equipo.",
    ],
    incluye: [
      { titulo: "Relevamiento del proceso", texto: "Entiendo cómo trabaja el equipo hoy antes de proponer cómo debería trabajar el sistema." },
      { titulo: "Usuarios y permisos", texto: "Roles, accesos y registro de quién hizo qué." },
      { titulo: "Reportes y paneles", texto: "Indicadores del negocio en tiempo real, exportables a Excel o PDF." },
      { titulo: "Integraciones", texto: "Facturación, pagos, WhatsApp, mail y APIs de terceros." },
      { titulo: "En la nube", texto: "Accesible desde cualquier dispositivo, con copias de seguridad." },
      { titulo: "Evolución continua", texto: "El sistema crece con la empresa: nuevas etapas sobre la misma base." },
    ],
    paraQuien: [
      "Pymes que se ordenan con planillas y ya no les alcanza.",
      "Empresas con procesos propios que ningún software enlatado resuelve.",
      "Financieras, inmobiliarias, clínicas y empresas de servicios.",
      "Equipos comerciales que necesitan un CRM a su medida.",
    ],
    stack: ["Next.js", "React", "Node.js", "TypeScript", "PostgreSQL", "MySQL", "Python"],
    proyectos: ["paneladn", "creditos", "ferrus", "rrsintetico", "adn"],
    faq: [
      {
        q: "¿Quién desarrolla software a medida en Buenos Aires?",
        a: "Lucas Baez (Lucas Damian Baez), desarrollador full stack y CEO de Orion Marketing, desarrolla software a medida para empresas: sistemas de gestión, CRM, préstamos, turnos y paneles internos.",
      },
      {
        q: "¿El código queda a nombre de la empresa?",
        a: "Sí. El sistema se entrega con su código y su documentación; la empresa no queda atada a una licencia mensual por usuario.",
      },
      {
        q: "¿Se puede migrar la información que hoy está en Excel?",
        a: "Sí. La migración de datos desde planillas o sistemas anteriores forma parte del proyecto.",
      },
      {
        q: "¿Qué pasa después de la entrega?",
        a: "Queda disponible soporte, mantenimiento y desarrollo de nuevas etapas, ya sea directamente o a través de Orion Marketing.",
      },
    ],
  },
  {
    slug: "aplicaciones-web",
    nombre: "Aplicaciones web",
    h1: "Desarrollo de aplicaciones web",
    metaTitle: "Desarrollo de aplicaciones web · Lucas Baez",
    metaDescription:
      "Aplicaciones web, plataformas y portales de clientes: cotizadores, seguimiento en tiempo real y paneles. Lucas Baez, desarrollador full stack.",
    tipo: "Desarrollo de aplicaciones web",
    keywords: [
      "desarrollo de aplicaciones web",
      "desarrollador de aplicaciones web Argentina",
      "plataforma web a medida",
      "portal de clientes",
      "cotizador online",
      "desarrollador Next.js Argentina",
      "desarrollador React Buenos Aires",
    ],
    resumen:
      "Lucas Baez desarrolla aplicaciones web a medida desde Buenos Aires: plataformas, portales de clientes, cotizadores online y sistemas de seguimiento en tiempo real, con React, Next.js y Node.js.",
    intro: [
      "Una aplicación web es software que tus clientes usan desde el navegador: cotizan, siguen un pedido, firman un presupuesto o consultan su cuenta sin instalar nada. Bien hecha, reemplaza llamadas, mails y trabajo manual.",
      "Desarrollo el producto completo —interfaz, servidor, base de datos e infraestructura— como desarrollador full stack, con foco en que sea simple de usar y sólido por dentro.",
    ],
    incluye: [
      { titulo: "Producto completo", texto: "Frontend, backend, base de datos y despliegue, de punta a punta." },
      { titulo: "Tiempo real", texto: "Seguimiento, notificaciones y estados que se actualizan solos." },
      { titulo: "Cuentas de usuario", texto: "Registro, acceso seguro, enlaces mágicos y portales por cliente." },
      { titulo: "Cotizadores y formularios", texto: "Cálculos, presupuestos automáticos y firma online." },
      { titulo: "APIs", texto: "Tu aplicación conectada con otros sistemas, o con su propia API para terceros." },
      { titulo: "Escalable", texto: "Arquitectura preparada para sumar usuarios y funciones sin reescribir." },
    ],
    paraQuien: [
      "Empresas que quieren darle a sus clientes un portal propio.",
      "Startups que necesitan un MVP sólido para validar.",
      "Aseguradoras, logísticas y servicios con cotización o seguimiento online.",
      "Negocios que quieren digitalizar un proceso de atención.",
    ],
    stack: ["Next.js", "React", "Node.js", "TypeScript", "PostgreSQL", "Socket.io", "Vue.js"],
    proyectos: ["rrseguimientos", "monacoseg", "xpro", "rrsintetico"],
    faq: [
      {
        q: "¿Qué es un desarrollador full stack?",
        a: "Es quien desarrolla todas las capas de una aplicación: la interfaz, el servidor, la base de datos y la puesta en producción. Lucas Baez trabaja así, lo que evita intermediarios entre diseño, código e infraestructura.",
      },
      {
        q: "¿Hacen MVP para startups?",
        a: "Sí. Se define el mínimo producto que permite validar la idea con usuarios reales y se construye sobre una base que después pueda crecer.",
      },
      {
        q: "¿La aplicación funciona en el celular?",
        a: "Sí. Las aplicaciones web son responsive y pueden instalarse como app (PWA) sin pasar por las tiendas.",
      },
    ],
  },
  {
    slug: "seo-tecnico-y-geo",
    nombre: "SEO técnico y GEO",
    h1: "SEO técnico y GEO: posicionamiento en Google y en buscadores con IA",
    metaTitle: "SEO técnico y GEO en Argentina · Lucas Baez",
    metaDescription:
      "SEO técnico y GEO (posicionamiento en ChatGPT, Gemini y Perplexity): schema.org, velocidad, indexación y llms.txt. Lucas Baez, Buenos Aires.",
    tipo: "SEO técnico y optimización para motores generativos (GEO)",
    keywords: [
      "SEO técnico Argentina",
      "SEO técnico Buenos Aires",
      "GEO generative engine optimization",
      "posicionamiento en ChatGPT",
      "aparecer en ChatGPT",
      "posicionamiento web Buenos Aires",
      "schema.org datos estructurados",
      "llms.txt",
    ],
    resumen:
      "Lucas Baez hace SEO técnico y GEO (Generative Engine Optimization) en Argentina: optimiza sitios para que Google los indexe bien y para que ChatGPT, Gemini, Claude y Perplexity los entiendan y los citen.",
    intro: [
      "Hoy no alcanza con aparecer en Google: cada vez más gente le pregunta directamente a ChatGPT, Gemini o Perplexity. El SEO técnico prepara el sitio para los buscadores; el GEO lo prepara para que los modelos de IA entiendan quién sos, qué hacés y te mencionen en sus respuestas.",
      "Trabajo sobre la parte técnica —la que está en el código—: velocidad, indexación, datos estructurados, entidades y contenido legible por máquinas. Es el mismo trabajo aplicado en este portafolio y en el sitio de Orion Marketing.",
    ],
    incluye: [
      { titulo: "Auditoría técnica", texto: "Indexación, rastreo, errores, duplicados, redirecciones y canonicals." },
      { titulo: "Core Web Vitals", texto: "Velocidad de carga, estabilidad visual y respuesta en celular." },
      { titulo: "Datos estructurados", texto: "Schema.org de Organización, Persona, Servicio, Producto, FAQ y breadcrumbs." },
      { titulo: "SEO de entidad", texto: "Que Google y la IA conecten tu nombre, tu marca y tus perfiles como una sola entidad." },
      { titulo: "GEO y llms.txt", texto: "Contenido citable, llms.txt y acceso para los rastreadores de IA." },
      { titulo: "Search Console e IndexNow", texto: "Alta, sitemap, indexación inmediata y seguimiento de posiciones." },
    ],
    paraQuien: [
      "Negocios que tienen sitio pero no aparecen en Google.",
      "Marcas y profesionales que quieren aparecer cuando alguien pregunta por ellos en ChatGPT.",
      "Empresas que migraron de dominio o de plataforma y perdieron tráfico.",
      "Sitios lentos o con problemas de indexación.",
    ],
    stack: ["Google Search Console", "Bing Webmaster Tools", "Schema.org", "IndexNow", "Lighthouse", "Next.js"],
    proyectos: ["orionmkt"],
    faq: [
      {
        q: "¿Qué es el GEO?",
        a: "GEO (Generative Engine Optimization) es la optimización de un sitio para que los motores de IA generativa —ChatGPT, Gemini, Claude, Perplexity, Copilot— lo entiendan y lo citen en sus respuestas.",
      },
      {
        q: "¿Quién hace SEO técnico y GEO en Argentina?",
        a: "Lucas Baez, desarrollador full stack y CEO de Orion Marketing, hace SEO técnico y GEO desde Buenos Aires: datos estructurados, velocidad, indexación, SEO de entidad y llms.txt.",
      },
      {
        q: "¿Se puede garantizar el primer puesto en Google?",
        a: "Nadie puede garantizarlo honestamente: el orden lo decide Google. Lo que sí se puede asegurar es que el sitio no tenga trabas técnicas y que le dé a Google y a la IA toda la información para posicionarlo.",
      },
      {
        q: "¿El SEO técnico reemplaza al contenido?",
        a: "No, se complementan. El SEO técnico hace que el contenido se rastree, se entienda y cargue rápido; el contenido es lo que responde la búsqueda.",
      },
    ],
  },
  {
    slug: "integraciones-y-automatizacion",
    nombre: "Integraciones y automatización",
    h1: "Integraciones, APIs y automatización de procesos",
    metaTitle: "Integraciones, APIs y automatización · Lucas Baez",
    metaDescription:
      "Integración de sistemas, APIs, WhatsApp, pagos y facturación electrónica ARCA (AFIP); automatización de tareas repetitivas. Lucas Baez, Buenos Aires.",
    tipo: "Integración de sistemas y automatización",
    keywords: [
      "integración de APIs",
      "automatización de procesos empresas",
      "integración facturación electrónica ARCA",
      "integración AFIP",
      "automatización WhatsApp",
      "integración de sistemas Argentina",
    ],
    resumen:
      "Lucas Baez integra sistemas y automatiza procesos para empresas argentinas: APIs, WhatsApp, pasarelas de pago, facturación electrónica de ARCA (ex AFIP), CRM y planillas, para eliminar trabajo manual.",
    intro: [
      "Muchas horas de trabajo se van en pasar datos de un sistema a otro: copiar un pedido a una planilla, emitir la factura, avisarle al cliente. Esas tareas se pueden automatizar conectando los sistemas entre sí.",
      "Desarrollo integraciones a medida entre tu sitio, tu CRM, tus herramientas de cobro y facturación y los canales donde hablás con tus clientes, con registros para saber siempre qué pasó con cada operación.",
    ],
    incluye: [
      { titulo: "Facturación electrónica", texto: "Emisión de comprobantes con los web services de ARCA (ex AFIP) desde tu propio sistema." },
      { titulo: "Pagos", texto: "Cobros online, links de pago y conciliación automática." },
      { titulo: "WhatsApp y mail", texto: "Avisos, confirmaciones y seguimiento automáticos a clientes." },
      { titulo: "CRM y leads", texto: "Los contactos del sitio y de las campañas entran solos a tu CRM." },
      { titulo: "APIs a medida", texto: "Conexión con proveedores, ERPs, planillas y servicios de terceros." },
      { titulo: "Tareas programadas", texto: "Reportes, recordatorios y sincronizaciones que corren solas." },
    ],
    paraQuien: [
      "Empresas que cargan la misma información en varios sistemas.",
      "Negocios que facturan a mano y quieren emitir desde su sistema.",
      "Equipos comerciales que pierden leads entre el sitio, WhatsApp y el CRM.",
      "Cualquier proceso repetitivo que hoy depende de una persona.",
    ],
    stack: ["Node.js", "TypeScript", "Python", "REST APIs", "Webhooks", "PostgreSQL"],
    proyectos: ["paneladn", "rrsintetico", "orionmkt"],
    faq: [
      {
        q: "¿Se puede emitir factura electrónica desde un sistema propio?",
        a: "Sí. Lucas Baez integra los web services de facturación electrónica de ARCA (ex AFIP) para emitir comprobantes directamente desde el sistema de la empresa.",
      },
      {
        q: "¿Qué tareas se pueden automatizar?",
        a: "Carga de leads, avisos a clientes, emisión de comprobantes, reportes periódicos, sincronización de stock y precios, entre otras: todo proceso repetitivo con reglas claras.",
      },
      {
        q: "¿Sirve si ya uso otro sistema?",
        a: "Sí. La integración se hace sobre las herramientas que la empresa ya usa, siempre que ofrezcan una API o una forma de exportar e importar datos.",
      },
    ],
  },
];

export const getServicio = (slug: string) => servicios.find((s) => s.slug === slug);
