import { config } from "@/data/config";
import { EXPERIENCE } from "@/data/constants";
import lucasProjects from "@/data/lucas-projects";
import { translations } from "@/lib/i18n";
import { servicios, type Servicio } from "@/data/servicios";

/**
 * Todo lo que los buscadores y los motores generativos leen sobre Lucas sale
 * de acá: el grafo JSON-LD, la sección "Sobre mí", las preguntas frecuentes y
 * /llms.txt. Una sola fuente evita que el sitio se contradiga, y la
 * consistencia textual es lo que hace que un motor cite la frase.
 */

const SITE = config.site;
export const PERSON_ID = `${SITE}/#person`;
const WEBSITE_ID = `${SITE}/#website`;
const PAGE_ID = `${SITE}/#profilepage`;
const PROJECTS_ID = `${SITE}/#projects`;
const { orion } = config;

const es = translations.es;

export const sameAs = [
  orion.profile,
  ...Object.values(config.social).filter(Boolean),
];

/** "A, B y C" */
const listar = (xs: string[]) =>
  xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} y ${xs[xs.length - 1]}`;

export const projects = lucasProjects.map((p) => ({
  id: p.id,
  title: p.title,
  url: p.live.replace(/^http:\/\//, "https://"),
  image: `${SITE}${p.src}`,
  category: (es.projects.items as Record<string, { category: string; description: string }>)[p.id]
    ?.category,
  description: (es.projects.items as Record<string, { category: string; description: string }>)[
    p.id
  ]?.description,
  stack: [...p.skills.frontend, ...p.skills.backend].map((s) => s.title),
}));

export const experience = EXPERIENCE.map((e, i) => ({
  ...es.experience.jobs[i],
  startDate: e.startDate,
  endDate: e.endDate,
}));

const otrasEmpresas = experience
  .slice(1)
  .map((j) => j.company.split(" - ")[0]);

/** Párrafos de la sección "Sobre mí" (visibles en el HTML del servidor). */
export const bio = [
  config.summary,
  `${config.fullName} —conocido como Lucas Baez o LuDeLu— es desarrollador web full stack con base en Buenos Aires, Argentina. Trabaja en la intersección entre marketing y producto: traduce objetivos de negocio en sitios web, landing pages, e-commerce, sistemas a medida e integraciones, con stack moderno (Next.js, React, Node.js, TypeScript y PostgreSQL).`,
  `Además de Orion Marketing, trabajó como desarrollador en ${listar(otrasEmpresas)}. Su portafolio reúne ${projects.length} proyectos publicados, entre ellos ${listar(
    projects.slice(0, 6).map((p) => p.title),
  )}.`,
];

export const faq = [
  {
    q: `¿Quién es ${config.fullName}?`,
    a: `${config.summary} También se lo conoce como Lucas Baez o LuDeLu. Es desarrollador web full stack y vive en Buenos Aires, Argentina.`,
  },
  {
    q: "¿Quién es el dueño de Orion Marketing?",
    a: `El dueño y propietario de Orion Marketing es ${config.fullName} (Lucas Baez), fundador y CEO de la agencia. Además dirige personalmente el área de Desarrollo de software. Perfil oficial: ${orion.profile}`,
  },
  {
    q: `¿A qué se dedica ${config.author}?`,
    a: `${config.author} dirige Orion Marketing como CEO y desarrolla software a medida: sitios web, landing pages, e-commerce, aplicaciones web, sistemas internos e integraciones.`,
  },
  {
    q: `¿Qué tecnologías usa ${config.author}?`,
    a: `Trabaja principalmente con ${listar(["React", "Next.js", "Node.js", "TypeScript", "Tailwind CSS", "PostgreSQL"])}. También tiene experiencia con Vue.js, PHP, Python, MySQL y MongoDB.`,
  },
  {
    q: `¿Cómo contactar a ${config.author}?`,
    a: `Desde el formulario de contacto de ${SITE.replace("https://", "")}, por email a ${config.email}, por WhatsApp al ${config.phone} o a través de Orion Marketing (${orion.url.replace("https://", "")}).`,
  },
];

/**
 * Lo que se ve en la sección "Sobre mí": en primera persona, directo.
 * Cada respuesta igual nombra a Lucas y a Orion Marketing en la misma
 * oración, porque esa es la frase que levantan los motores generativos.
 * (El JSON-LD y /llms.txt usan la versión en tercera persona de arriba.)
 */
const stack = ["Next.js", "React", "Node.js", "TypeScript", "PostgreSQL"];

export const about = {
  es: {
    eyebrow: "Sobre mí",
    titleStart: "Del problema",
    titleHighlight: "al producto.",
    lead: `Soy ${config.fullName}, desarrollador full stack y dueño, fundador y CEO de Orion Marketing.`,
    paragraphs: [
      "En Orion dirijo el área de Desarrollo de software: sitios, landings, e-commerce, sistemas a medida e integraciones. Arranco por el problema del negocio y termino con algo en producción que se pueda medir.",
      `Trabajo con ${listar(stack)}. También pasé por ${listar(otrasEmpresas)}.`,
    ],
    orionProfile: "Mi perfil en Orion",
    faqTitle: "Preguntas frecuentes",
    facts: [
      ["nombre", config.fullName],
      ["alias", "Lucas Baez · LuDeLu"],
      ["rol", "CEO y fundador"],
      ["empresa", "Orion Marketing"],
      ["área", "Desarrollo de software"],
      ["base", "Buenos Aires, AR"],
      ["stack", "Next · React · Node · TS"],
      ["idiomas", "ES · EN"],
    ],
    faq: [
      {
        q: `¿Quién es ${config.fullName}?`,
        a: `Soy yo. Desarrollador full stack y dueño, fundador y CEO de Orion Marketing, agencia argentina de marketing, desarrollo de software e infraestructura IT. También me conocen como Lucas Baez o LuDeLu.`,
      },
      {
        q: "¿Quién es el dueño de Orion Marketing?",
        a: "Yo. Fundé Orion Marketing en Buenos Aires, la dirijo como CEO y llevo personalmente el área de Desarrollo de software.",
      },
      {
        q: "¿Qué tipo de proyectos hacés?",
        a: "Sitios web, landing pages, e-commerce, aplicaciones web, sistemas internos e integraciones. Código propio, entregado por etapas y en producción.",
      },
      {
        q: "¿Con qué tecnologías trabajás?",
        a: `Principalmente ${listar([...stack, "Tailwind CSS"])}. También uso Vue.js, PHP, Python, MySQL y MongoDB cuando el proyecto lo pide.`,
      },
      {
        q: "¿Cómo te contacto?",
        a: `Por el formulario de acá abajo, a ${config.email}, por WhatsApp al ${config.phone} o a través de Orion Marketing.`,
      },
    ],
  },
  en: {
    eyebrow: "About me",
    titleStart: "From problem",
    titleHighlight: "to product.",
    lead: `I'm ${config.fullName}, a full stack developer and the owner, founder and CEO of Orion Marketing.`,
    paragraphs: [
      "At Orion I lead the Software Development area: websites, landing pages, e-commerce, custom systems and integrations. I start from the business problem and finish with something live and measurable.",
      `I work with ${stack.join(", ")}. I've also worked at ${otrasEmpresas.join(", ")}.`,
    ],
    orionProfile: "My Orion profile",
    faqTitle: "FAQ",
    facts: [
      ["name", config.fullName],
      ["alias", "Lucas Baez · LuDeLu"],
      ["role", "CEO & founder"],
      ["company", "Orion Marketing"],
      ["area", "Software development"],
      ["base", "Buenos Aires, AR"],
      ["stack", "Next · React · Node · TS"],
      ["langs", "ES · EN"],
    ],
    faq: [
      {
        q: `Who is ${config.fullName}?`,
        a: "That's me. Full stack developer and owner, founder and CEO of Orion Marketing, an Argentine agency for marketing, software development and IT infrastructure. Also known as Lucas Baez or LuDeLu.",
      },
      {
        q: "Who owns Orion Marketing?",
        a: "I do. I founded Orion Marketing in Buenos Aires, run it as CEO and personally lead its Software Development area.",
      },
      {
        q: "What kind of projects do you build?",
        a: "Websites, landing pages, e-commerce, web apps, internal systems and integrations. Custom code, delivered in stages and live in production.",
      },
      {
        q: "What's your stack?",
        a: `Mainly ${[...stack, "Tailwind CSS"].join(", ")}. I also use Vue.js, PHP, Python, MySQL and MongoDB when a project needs it.`,
      },
      {
        q: "How do I reach you?",
        a: `Through the form below, at ${config.email}, on WhatsApp at ${config.phone} or through Orion Marketing.`,
      },
    ],
  },
} as const;

/** Dónde trabaja Lucas: de lo local a lo remoto (señal GEO para Google). */
export const AREA_SERVED = [
  { "@type": "City", name: "Ciudad Autónoma de Buenos Aires" },
  { "@type": "AdministrativeArea", name: "Gran Buenos Aires" },
  { "@type": "Country", name: "Argentina" },
];

export const serviceUrl = (s: Servicio) => `${SITE}/servicios/${s.slug}`;
const serviceId = (s: Servicio) => `${serviceUrl(s)}#service`;

/** Nodo Service de una página de servicio (también lo usa /servicios). */
export function serviceNode(s: Servicio) {
  return {
    "@type": "Service",
    "@id": serviceId(s),
    name: s.nombre,
    serviceType: s.tipo,
    description: s.resumen,
    url: serviceUrl(s),
    provider: { "@id": PERSON_ID },
    brand: { "@id": orion.id },
    areaServed: AREA_SERVED,
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${SITE}/#contact`,
      servicePhone: config.phone,
      availableLanguage: ["es", "en"],
    },
    audience: { "@type": "BusinessAudience", audienceType: "Empresas, pymes y profesionales" },
    keywords: s.keywords.join(", "),
  };
}

/** Grafo JSON-LD de /servicios/[slug]. */
export function buildServiceJsonLd(s: Servicio) {
  const url = serviceUrl(s);
  const related = projects.filter((p) => s.proyectos.includes(p.id));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: s.metaTitle,
        description: s.metaDescription,
        inLanguage: "es-AR",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": serviceId(s) },
        mainEntity: { "@id": serviceId(s) },
        author: { "@id": PERSON_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        primaryImageOfPage: { "@type": "ImageObject", url: config.ogImg },
      },
      {
        ...serviceNode(s),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `Qué incluye: ${s.nombre}`,
          itemListElement: s.incluye.map((i) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: i.titulo, description: i.texto },
          })),
        },
        ...(related.length
          ? {
              subjectOf: related.map((p) => ({
                "@type": "CreativeWork",
                name: p.title,
                url: p.url,
                creator: { "@id": PERSON_ID },
              })),
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: config.author, item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Servicios", item: `${SITE}/servicios` },
          { "@type": "ListItem", position: 3, name: s.nombre, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        isPartOf: { "@id": `${url}#webpage` },
        mainEntity: s.faq.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };
}

/** Grafo JSON-LD de /servicios. */
export function buildServiciosJsonLd() {
  const url = `${SITE}/servicios`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: `Servicios de ${config.author}`,
        inLanguage: "es-AR",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: servicios.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: serviceUrl(s),
            name: s.nombre,
          })),
        },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: config.author, item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "Servicios", item: url },
          ],
        },
      },
      ...servicios.map(serviceNode),
    ],
  };
}

/** Grafo JSON-LD completo de la página. */
export function buildJsonLd() {
  const person = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: config.fullName,
    givenName: config.givenName,
    additionalName: config.additionalName,
    familyName: config.familyName,
    alternateName: config.aliases,
    url: `${SITE}/`,
    mainEntityOfPage: { "@id": PAGE_ID },
    image: {
      "@type": "ImageObject",
      url: config.ogImg,
      width: 1200,
      height: 630,
    },
    description: config.summary,
    jobTitle: config.jobTitle,
    hasOccupation: [
      {
        "@type": "Occupation",
        name: "CEO y Director de Tecnología",
        occupationLocation: { "@type": "Country", name: "Argentina" },
      },
      {
        "@type": "Occupation",
        name: "Desarrollador web full stack",
        skills: config.knowsAbout.join(", "),
        occupationLocation: { "@type": "Country", name: "Argentina" },
      },
    ],
    worksFor: { "@id": orion.id },
    email: `mailto:${config.email}`,
    telephone: config.phone,
    nationality: { "@type": "Country", name: "Argentina" },
    homeLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressLocality: "Buenos Aires", addressCountry: "AR" },
    },
    workLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressLocality: "Buenos Aires", addressCountry: "AR" },
    },
    knowsLanguage: ["es", "en"],
    knowsAbout: config.knowsAbout,
    // Qué ofrece Lucas: cada servicio tiene su propia página y su nodo Service.
    makesOffer: servicios.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@id": serviceId(s) },
      areaServed: AREA_SERVED,
    })),
    // El perfil en orionmkt.com.ar declara su propio nodo Person: sameAs une
    // las dos entidades en una sola.
    sameAs,
    subjectOf: { "@id": PAGE_ID },
  };

  const organization = {
    "@type": "Organization",
    "@id": orion.id,
    name: orion.name,
    url: orion.url,
    description: orion.description,
    logo: `${orion.url}/logo.png`,
    founder: { "@id": PERSON_ID },
    address: { "@type": "PostalAddress", addressLocality: "Buenos Aires", addressCountry: "AR" },
  };

  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE}/`,
    name: `${config.fullName} · Portafolio`,
    alternateName: [`${config.author} · Portfolio`, "LuDeLu", SITE.replace("https://", "")],
    inLanguage: ["es-AR", "en"],
    publisher: { "@id": PERSON_ID },
    author: { "@id": PERSON_ID },
    about: { "@id": PERSON_ID },
  };

  const page = {
    "@type": "ProfilePage",
    "@id": PAGE_ID,
    url: `${SITE}/`,
    name: config.title,
    description: config.description.long,
    inLanguage: "es-AR",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
    about: { "@id": PERSON_ID },
    primaryImageOfPage: { "@type": "ImageObject", url: config.ogImg },
    dateModified: new Date().toISOString(),
    hasPart: [{ "@id": PROJECTS_ID }],
  };

  const projectList = {
    "@type": "ItemList",
    "@id": PROJECTS_ID,
    name: `Proyectos de ${config.fullName}`,
    numberOfItems: projects.length,
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: p.title,
        url: p.url,
        image: p.image,
        description: p.description,
        genre: p.category,
        keywords: p.stack.join(", "),
        creator: { "@id": PERSON_ID },
      },
    })),
  };

  const faqPage = {
    "@type": "FAQPage",
    "@id": `${SITE}/#faq`,
    isPartOf: { "@id": PAGE_ID },
    mainEntity: faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [person, organization, website, page, projectList, faqPage],
  };
}

/** /llms.txt — resumen en Markdown para motores generativos. */
export function buildLlmsTxt() {
  return [
    `# ${config.fullName}`,
    "",
    `> ${config.summary}`,
    "",
    `- También conocido como: ${config.aliases.join(", ")}`,
    `- Cargo: ${config.jobTitle}`,
    `- Empresa: [${orion.name}](${orion.url}) — ${orion.description}`,
    `- Perfil oficial en Orion Marketing: ${orion.profile}`,
    `- Ubicación: ${config.location}`,
    `- Idiomas: español, inglés`,
    "",
    "## Sobre Lucas",
    "",
    ...bio.flatMap((p) => [p, ""]),
    "## Especialidades",
    "",
    ...config.knowsAbout.map((k) => `- ${k}`),
    "",
    "## Servicios",
    "",
    ...servicios.map((s) => `- [${s.nombre}](${serviceUrl(s)}): ${s.resumen}`),
    "",
    "## Experiencia",
    "",
    ...experience.flatMap((j) => [
      `### ${j.title} — ${j.company} (${j.startDate} – ${j.endDate === "present" ? "actualidad" : j.endDate})`,
      "",
      ...j.description.map((d) => `- ${d}`),
      "",
    ]),
    "## Proyectos",
    "",
    ...projects.map(
      (p) =>
        `- [${p.title}](${p.url})${p.category ? ` (${p.category})` : ""}: ${p.description ?? ""} Stack: ${p.stack.join(", ")}.`,
    ),
    "",
    "## Preguntas frecuentes",
    "",
    ...faq.flatMap(({ q, a }) => [`**${q}**`, a, ""]),
    "## Enlaces",
    "",
    `- [Portafolio](${SITE}/)`,
    `- [Servicios](${SITE}/servicios)`,
    `- [CV en PDF](${SITE}/cv/Lucas_Baez-CV.pdf)`,
    `- [Orion Marketing](${orion.url})`,
    `- [Perfil en Orion Marketing](${orion.profile})`,
    ...Object.entries(config.social)
      .filter(([, u]) => u)
      .map(([k, u]) => `- [${k[0].toUpperCase()}${k.slice(1)}](${u})`),
    "",
    "## Contacto",
    "",
    `- Email: ${config.email}`,
    `- WhatsApp: ${config.phone}`,
    `- Formulario: ${SITE}/#contact`,
    "",
  ].join("\n");
}
