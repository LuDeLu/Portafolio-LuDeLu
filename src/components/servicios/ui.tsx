import Link from "next/link";
import { config } from "@/data/config";

/**
 * Piezas compartidas por /servicios y /servicios/[slug]. Son componentes de
 * servidor a propósito: todo el texto llega en el HTML inicial, que es lo
 * único que leen los rastreadores de IA que no ejecutan JavaScript.
 */

export const WHATSAPP = `https://wa.me/${config.phone.replace(/\D/g, "")}`;

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Migas de pan" className="mb-8">
      <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
        {items.map((it, i) => (
          <li key={it.name} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true" className="text-primary/50">/</span>}
            {it.href ? (
              <Link href={it.href} className="hover:text-primary transition-colors">
                {it.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-foreground/80">
                {it.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 mb-4 text-xs font-mono text-primary/80 tracking-[0.3em] uppercase">
      <span className="h-px w-8 bg-primary/60" />
      {children}
    </p>
  );
}

export function H2({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="font-display tracking-tight text-2xl md:text-3xl text-foreground mb-6">
      {children}
    </h2>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-xl border border-border/50 bg-background/60 backdrop-blur-sm p-5 ${className}`}
    >
      {children}
    </div>
  );
}

export function ContactCta({ titulo }: { titulo: string }) {
  return (
    <section
      aria-labelledby="cta"
      className="mt-20 rounded-2xl border border-primary/30 bg-primary/5 backdrop-blur-sm p-8 md:p-10"
    >
      <h2 id="cta" className="font-display tracking-tight text-2xl md:text-3xl text-foreground mb-3">
        {titulo}
      </h2>
      <p className="text-muted-foreground max-w-2xl mb-6">
        Contame qué necesitás y te respondo yo, {config.author}. Trabajo desde Buenos Aires con
        clientes de toda Argentina, de forma directa o a través de{" "}
        <a href={config.orion.url} className="text-primary hover:underline" rel="noopener">
          Orion Marketing
        </a>
        .
      </p>
      <div className="flex flex-wrap gap-3 font-mono text-sm">
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md bg-primary px-5 py-2.5 text-primary-foreground shadow-lg shadow-primary/30 hover:opacity-90 transition-opacity"
        >
          Escribime por WhatsApp
        </a>
        <a
          href="/#contact"
          className="rounded-md border border-primary/40 px-5 py-2.5 text-foreground hover:border-primary hover:bg-primary/5 transition-colors"
        >
          Formulario de contacto
        </a>
        <a
          href={`mailto:${config.email}`}
          className="rounded-md px-5 py-2.5 text-muted-foreground hover:text-foreground transition-colors"
        >
          {config.email}
        </a>
      </div>
    </section>
  );
}
