'use client';

import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { useLanguage } from "@/contexts/language";
import { config } from "@/data/config";
import { bio, bioEn, faq, faqEn } from "@/lib/seo";

/**
 * "Sobre mí": responde en texto plano —y en el HTML del servidor— las
 * preguntas que la gente le hace a Google y a los asistentes de IA sobre
 * Lucas. Los textos salen de src/lib/seo.ts, igual que el JSON-LD y
 * /llms.txt, para que las tres superficies digan exactamente lo mismo.
 */
const AboutSection = () => {
  const { language } = useLanguage();
  const isEs = language === "es";
  const paragraphs = isEs ? bio : bioEn;
  const questions = isEs ? faq : faqEn;

  return (
    <SectionWrapper
      id="about"
      className="flex flex-col items-center justify-center py-20 md:py-32 z-10"
    >
      <div className="w-full max-w-3xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="about"
          title={isEs ? "Sobre mí" : "About me"}
          desc={isEs ? `¿Quién es ${config.fullName}?` : `Who is ${config.fullName}?`}
        />

        <article
          className="rounded-2xl border border-border/40 bg-card/60 backdrop-blur-sm px-6 py-6 md:px-8 md:py-8 space-y-4"
        >
          {paragraphs.map((p, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? "text-base md:text-lg text-foreground leading-relaxed"
                  : "text-sm md:text-base text-muted-foreground leading-relaxed"
              }
            >
              {p}
            </p>
          ))}

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href={config.orion.profile}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-primary border border-primary/30 rounded-full px-3 py-1.5 hover:bg-primary/10 transition-colors"
            >
              {isEs ? "Perfil en Orion Marketing" : "Orion Marketing profile"}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href={config.orion.url}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-muted-foreground border border-border/50 rounded-full px-3 py-1.5 hover:text-primary hover:border-primary/40 transition-colors"
            >
              orionmkt.com.ar
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </article>

        <div className="mt-10">
          <h3 className="text-lg font-bold text-foreground mb-4">
            {isEs ? "Preguntas frecuentes" : "Frequently asked questions"}
          </h3>
          <div className="flex flex-col gap-3">
            {questions.map(({ q, a }) => (
              <details
                key={q}
                className="group rounded-xl border border-border/40 bg-card/40 px-5 py-4 open:border-primary/30"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm md:text-base font-medium text-foreground">
                  {q}
                  <ChevronDown className="w-4 h-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;
