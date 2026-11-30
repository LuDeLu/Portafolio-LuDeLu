import type { Metadata } from "next";
import Link from "next/link";
import { config } from "@/data/config";
import { servicios } from "@/data/servicios";
import { buildServiciosJsonLd } from "@/lib/seo";
import { Breadcrumbs, Card, ContactCta, Eyebrow } from "@/components/servicios/ui";

const TITLE = "Servicios de desarrollo web y software · Lucas Baez";
const DESCRIPTION =
  "Lucas Baez, desarrollador full stack en Buenos Aires y CEO de Orion Marketing: páginas web, landing pages, tiendas online, software a medida, SEO técnico y GEO.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/servicios" },
  openGraph: {
    type: "website",
    url: "/servicios",
    title: TITLE,
    description: DESCRIPTION,
    siteName: `${config.fullName} · Portafolio`,
    locale: "es_AR",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function ServiciosPage() {
  return (
    <main className="relative z-10 mx-auto max-w-5xl px-6 md:px-8 pt-28 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildServiciosJsonLd()) }}
      />
      <Breadcrumbs items={[{ name: config.author, href: "/" }, { name: "Servicios" }]} />

      <header className="mb-12">
        <Eyebrow>Servicios</Eyebrow>
        <h1 className="font-display tracking-tighter leading-[0.95] text-4xl md:text-6xl text-foreground mb-6">
          Desarrollo web y software a medida en Buenos Aires
        </h1>
        <p className="text-lg text-foreground/90 leading-relaxed max-w-3xl">
          Soy {config.fullName} (Lucas Baez), desarrollador web full stack y dueño, fundador y CEO
          de Orion Marketing. Estos son los servicios que hago yo mismo, para empresas, pymes y
          profesionales de Buenos Aires y de toda Argentina.
        </p>
      </header>

      <ul className="grid gap-4 sm:grid-cols-2">
        {servicios.map((s) => (
          <li key={s.slug}>
            <Link href={`/servicios/${s.slug}`} className="group block h-full">
              <Card className="h-full group-hover:border-primary/50 transition-colors">
                <h2 className="font-display text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                  {s.nombre}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.metaDescription}</p>
                <span className="mt-4 inline-block font-mono text-xs text-primary">Ver servicio →</span>
              </Card>
            </Link>
          </li>
        ))}
      </ul>

      <ContactCta titulo="¿Tenés un proyecto en mente?" />
    </main>
  );
}
