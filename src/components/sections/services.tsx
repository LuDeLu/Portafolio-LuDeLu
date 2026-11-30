"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { useLanguage } from "@/contexts/language";
import { servicios } from "@/data/servicios";

/**
 * Enlaza desde el home a cada página de servicio. El texto del enlace es la
 * búsqueda que se quiere ganar ("Desarrollo de páginas web", "Software a
 * medida"): Google usa ese texto como señal de qué trata la página destino.
 */
const ServicesSection = () => {
  const { language } = useLanguage();
  const es = language === "es";

  return (
    <SectionWrapper id="servicios" className="w-full py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <SectionHeader
          id="servicios"
          title={es ? "Servicios" : "Services"}
          desc={
            es
              ? "Desarrollo web y software a medida desde Buenos Aires para empresas, pymes y profesionales de toda Argentina."
              : "Web development and custom software from Buenos Aires for companies and professionals across Argentina and abroad."
          }
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {servicios.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/servicios/${s.slug}`}
                className="group flex h-full flex-col rounded-xl border border-border/50 bg-background/60 backdrop-blur-sm p-5 hover:border-primary/50 transition-colors"
              >
                <span className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg text-foreground group-hover:text-primary transition-colors">
                    {s.nombre}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-primary/60 group-hover:text-primary transition-colors" />
                </span>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.metaDescription}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center">
          <Link href="/servicios" className="font-mono text-sm text-primary hover:underline">
            {es ? "Ver todos los servicios →" : "See all services →"}
          </Link>
        </p>
      </div>
    </SectionWrapper>
  );
};

export default ServicesSection;
