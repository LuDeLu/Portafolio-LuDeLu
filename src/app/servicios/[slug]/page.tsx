import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { config } from "@/data/config";
import { PROCESO, getServicio, servicios } from "@/data/servicios";
import { buildServiceJsonLd, projects } from "@/lib/seo";
import { Breadcrumbs, Card, ContactCta, Eyebrow, H2 } from "@/components/servicios/ui";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicios.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const s = getServicio(params.slug);
  if (!s) return {};
  const path = `/servicios/${s.slug}`;
  return {
    // absolute: el título ya termina en "· Lucas Baez".
    title: { absolute: s.metaTitle },
    description: s.metaDescription,
    keywords: [...s.keywords, config.author, config.fullName, "Orion Marketing"],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title: s.metaTitle,
      description: s.metaDescription,
      siteName: `${config.fullName} · Portafolio`,
      locale: "es_AR",
    },
    twitter: { card: "summary_large_image", title: s.metaTitle, description: s.metaDescription },
  };
}

export default function ServicioPage({ params }: Props) {
  const s = getServicio(params.slug);
  if (!s) notFound();

  const relacionados = projects.filter((p) => s.proyectos.includes(p.id));
  const otros = servicios.filter((o) => o.slug !== s.slug);

  return (
    <main className="relative z-10 mx-auto max-w-5xl px-6 md:px-8 pt-28 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildServiceJsonLd(s)) }}
      />

      <Breadcrumbs
        items={[
          { name: config.author, href: "/" },
          { name: "Servicios", href: "/servicios" },
          { name: s.nombre },
        ]}
      />

      <header className="mb-14">
        <Eyebrow>{s.tipo}</Eyebrow>
        <h1 className="font-display tracking-tighter leading-[0.95] text-4xl md:text-6xl text-foreground mb-6">
          {s.h1}
        </h1>
        {/* La oración que citan los motores generativos: visible, no oculta. */}
        <p className="text-lg md:text-xl text-foreground/90 leading-relaxed max-w-3xl mb-6">
          {s.resumen}
        </p>
        {s.intro.map((p) => (
          <p key={p} className="text-muted-foreground leading-relaxed max-w-3xl mb-4">
            {p}
          </p>
        ))}
      </header>

      <section aria-labelledby="incluye" className="mb-16">
        <H2 id="incluye">Qué incluye</H2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.incluye.map((i) => (
            <Card key={i.titulo}>
              <h3 className="font-mono text-sm text-primary mb-2">{i.titulo}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{i.texto}</p>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="para-quien" className="mb-16 grid gap-10 md:grid-cols-2">
        <div>
          <H2 id="para-quien">Para quién es</H2>
          <ul className="space-y-3">
            {s.paraQuien.map((x) => (
              <li key={x} className="flex gap-3 text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display tracking-tight text-2xl md:text-3xl text-foreground mb-6">
            Tecnologías
          </h2>
          <ul className="flex flex-wrap gap-2">
            {s.stack.map((t) => (
              <li
                key={t}
                className="rounded-full border border-border/60 px-3 py-1 font-mono text-xs text-foreground/80"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="proceso" className="mb-16">
        <H2 id="proceso">Cómo trabajo</H2>
        <ol className="grid gap-4 md:grid-cols-4">
          {PROCESO.map((p, i) => (
            <li key={p.titulo}>
              <Card className="h-full">
                <span className="font-mono text-xs text-primary/70">0{i + 1}</span>
                <h3 className="font-display text-lg text-foreground mt-1 mb-2">{p.titulo}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.texto}</p>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      {relacionados.length > 0 && (
        <section aria-labelledby="proyectos" className="mb-16">
          <H2 id="proyectos">Proyectos de {s.nombre.toLowerCase()}</H2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relacionados.map((p) => (
              <a
                key={p.id}
                href={p.url}
                target="_blank"
                rel="noopener"
                className="group rounded-xl border border-border/50 bg-background/60 overflow-hidden hover:border-primary/50 transition-colors"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <Image
                    src={p.image.replace(config.site, "")}
                    alt={`${p.title}: ${p.category ?? "proyecto"} desarrollado por ${config.author}`}
                    fill
                    sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-foreground">{p.title}</h3>
                  {p.description && (
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{p.description}</p>
                  )}
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="faq" className="mb-16">
        <H2 id="faq">Preguntas frecuentes</H2>
        <div className="space-y-3">
          {s.faq.map(({ q, a }) => (
            <details
              key={q}
              open
              className="group rounded-xl border border-border/50 bg-background/60 p-5 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="cursor-pointer list-none font-medium text-foreground flex justify-between gap-4">
                {q}
                <span className="text-primary transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="otros">
        <H2 id="otros">Otros servicios</H2>
        <ul className="flex flex-wrap gap-2">
          {otros.map((o) => (
            <li key={o.slug}>
              <Link
                href={`/servicios/${o.slug}`}
                className="inline-block rounded-full border border-border/60 px-4 py-2 font-mono text-xs text-foreground/80 hover:border-primary hover:text-primary transition-colors"
              >
                {o.nombre}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ContactCta titulo={`¿Hablamos de tu proyecto de ${s.nombre.toLowerCase()}?`} />
    </main>
  );
}
