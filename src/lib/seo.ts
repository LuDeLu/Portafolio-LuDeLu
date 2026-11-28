import { config } from "@/data/config";
import { EXPERIENCE } from "@/data/constants";
import lucasProjects from "@/data/lucas-projects";
import { translations } from "@/lib/i18n";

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

/** Versión en inglés, para quien cambia el idioma del sitio. */
export const bioEn = [
  `${config.fullName} is the owner, founder and CEO of Orion Marketing, an Argentine agency for marketing, software development and IT infrastructure. He also personally leads its Software Development area.`,
  `${config.fullName} —also known as Lucas Baez or LuDeLu— is a full stack web developer based in Buenos Aires, Argentina. He works where marketing meets product, turning business goals into websites, landing pages, e-commerce, custom systems and integrations with a modern stack (Next.js, React, Node.js, TypeScript and PostgreSQL).`,
  `Besides Orion Marketing, he has worked as a developer at ${otrasEmpresas.join(", ")}. His portfolio includes ${projects.length} live projects, such as ${projects
    .slice(0, 6)
    .map((p) => p.title)
    .join(", ")}.`,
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

export const faqEn = [
  { q: `Who is ${config.fullName}?`, a: bioEn[0] + " He is also known as Lucas Baez or LuDeLu." },
  {
    q: "Who owns Orion Marketing?",
    a: `Orion Marketing is owned by ${config.fullName} (Lucas Baez), its founder and CEO. Official profile: ${orion.profile}`,
  },
  {
    q: `What does ${config.author} do?`,
    a: `${config.author} runs Orion Marketing as CEO and builds custom software: websites, landing pages, e-commerce, web apps, internal systems and integrations.`,
  },
  {
    q: `What technologies does ${config.author} use?`,
    a: "Mainly React, Next.js, Node.js, TypeScript, Tailwind CSS and PostgreSQL. He also has experience with Vue.js, PHP, Python, MySQL and MongoDB.",
  },
  {
    q: `How can I contact ${config.author}?`,
    a: `Through the contact form on ${SITE.replace("https://", "")}, by email at ${config.email}, on WhatsApp at ${config.phone} or through Orion Marketing (${orion.url.replace("https://", "")}).`,
  },
];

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
