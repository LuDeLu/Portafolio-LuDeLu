'use client';

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Plus, MapPin } from "lucide-react";
import {
  SiNextdotjs,
  SiReact,
  SiNodedotjs,
  SiTypescript,
  SiTailwindcss,
  SiPostgresql,
  SiVuedotjs,
  SiPhp,
  SiPython,
  SiMongodb,
  SiMysql,
  SiDocker,
} from "react-icons/si";
import SectionWrapper from "../ui/section-wrapper";
import { useLanguage } from "@/contexts/language";
import { useLenis } from "@/lib/lenis";
import { config } from "@/data/config";
import { about, experience, projects } from "@/lib/seo";
import AboutTerminal from "../about-terminal";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, delay, ease: EASE },
});

const STACK = [
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "React", Icon: SiReact },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Tailwind", Icon: SiTailwindcss },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "Vue", Icon: SiVuedotjs },
  { name: "PHP", Icon: SiPhp },
  { name: "Python", Icon: SiPython },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "MySQL", Icon: SiMysql },
  { name: "Docker", Icon: SiDocker },
];

/** Año del primer trabajo listado → años de experiencia. */
const firstYear = Math.min(
  ...experience.map((e) => Number(e.startDate.match(/\d{4}/)?.[0] ?? 9999)),
);

const UI = {
  es: {
    orionKicker: "CEO & Fundador",
    orionText: "Agencia de marketing, software e infraestructura IT. Tres áreas, un socio al frente de cada una.",
    areas: ["Marketing", "Software", "IT"],
    myArea: "mi área",
    projects: "proyectos publicados",
    companies: "empresas",
    years: "años programando",
    stack: "Stack diario",
    location: "Base",
    localTime: "hora local",
    available: "Disponible para proyectos",
    faqKicker: "Preguntas frecuentes",
    faqStart: "Lo que más",
    faqHighlight: "me preguntan.",
    faqOther: "¿Tenés otra pregunta?",
    faqCta: "Escribime",
  },
  en: {
    orionKicker: "CEO & Founder",
    orionText: "Marketing, software and IT infrastructure agency. Three areas, one partner leading each.",
    areas: ["Marketing", "Software", "IT"],
    myArea: "my area",
    projects: "live projects",
    companies: "companies",
    years: "years coding",
    stack: "Daily stack",
    location: "Based in",
    localTime: "local time",
    available: "Available for projects",
    faqKicker: "FAQ",
    faqStart: "What people",
    faqHighlight: "ask me most.",
    faqOther: "Got another question?",
    faqCta: "Write me",
  },
} as const;

type UIText = (typeof UI)[keyof typeof UI];

/* ────────────────────────────────────────────────────────────────── */

const AboutSection = () => {
  const { language } = useLanguage();
  const c = about[language];
  const ui = UI[language];

  return (
    <SectionWrapper
      id="about"
      className="relative flex flex-col items-center justify-center py-24 md:py-36 z-10 overflow-hidden"
    >
      {/* Palabra gigante de fondo, solo decorativa */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-10 md:top-16 left-1/2 -translate-x-1/2 whitespace-nowrap font-display tracking-tighter leading-none text-[22vw] text-transparent opacity-[0.08]"
        style={{ WebkitTextStroke: "1px hsl(var(--primary))" }}
      >
        LuDeLu
      </div>

      <div className="relative w-full max-w-6xl px-6 md:px-12 mx-auto">
        {/* ── Encabezado ─────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-end mb-14 md:mb-20">
          <div>
            <motion.div {...reveal(0)} className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-primary/60" />
              <p className="text-xs md:text-sm font-mono text-primary/70 tracking-[0.3em] uppercase">
                {c.eyebrow}
              </p>
            </motion.div>
            <motion.h2
              {...reveal(0.1)}
              className="font-display tracking-tighter leading-[0.88] text-[clamp(2.5rem,4.8vw,4.75rem)] lg:whitespace-nowrap"
            >
              <span className="block text-foreground">{c.titleStart}</span>
              <span
                className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-secondary pb-[0.08em]"
                style={{ WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
              >
                {c.titleHighlight}
              </span>
            </motion.h2>
          </div>

          <motion.div {...reveal(0.25)} className="lg:pb-3">
            <div className="flex items-start gap-4">
              <div className="w-px self-stretch bg-gradient-to-b from-primary/70 via-primary/20 to-transparent shrink-0" />
              <div className="space-y-4">
                <p className="text-lg md:text-xl text-foreground leading-snug">{c.lead}</p>
                {c.paragraphs.map((p) => (
                  <p key={p} className="text-sm md:text-[15px] text-muted-foreground/90 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Bento ──────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 md:gap-5">
          <SpotlightCard className="md:col-span-4 md:row-span-2" delay={0}>
            <AboutTerminal />
          </SpotlightCard>

          <SpotlightCard className="md:col-span-2" delay={0.08} accent>
            <OrionCard ui={ui} />
          </SpotlightCard>

          <SpotlightCard className="md:col-span-2" delay={0.16}>
            <Stats ui={ui} />
          </SpotlightCard>

          <SpotlightCard className="md:col-span-3" delay={0.24}>
            <StackMarquee label={ui.stack} />
          </SpotlightCard>

          <SpotlightCard className="md:col-span-3" delay={0.32}>
            <Location ui={ui} />
          </SpotlightCard>
        </div>

        <Faq ui={ui} items={c.faq} />
      </div>
    </SectionWrapper>
  );
};

/* ── Tarjeta con brillo que sigue al mouse ─────────────────────────── */

const SpotlightCard = ({
  children,
  className,
  delay = 0,
  accent = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  accent?: boolean;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      {...reveal(delay)}
      className={cn(
        "group relative rounded-2xl p-px overflow-hidden",
        accent
          ? "bg-gradient-to-br from-primary/70 via-border/40 to-secondary/40"
          : "bg-border/40",
        className,
      )}
    >
      {/* borde iluminado */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(320px circle at var(--x, 50%) var(--y, 50%), hsl(272 61% 60% / 0.9), transparent 45%)",
        }}
      />
      <div className="relative h-full rounded-[calc(1rem-1px)] bg-card/85 backdrop-blur-md overflow-hidden">
        {/* brillo interior */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), hsl(272 61% 46% / 0.14), transparent 50%)",
          }}
        />
        <div className="relative h-full">{children}</div>
      </div>
    </motion.div>
  );
};

/* ── Orion ─────────────────────────────────────────────────────────── */

const OrionCard = ({ ui }: { ui: UIText }) => (
  <Link
    href={config.orion.profile}
    target="_blank"
    rel="noopener"
    className="flex flex-col h-full p-6 group/orion"
  >
    <div className="flex items-start justify-between">
      <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-primary/80">
        {ui.orionKicker}
      </span>
      <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover/orion:text-primary group-hover/orion:translate-x-0.5 group-hover/orion:-translate-y-0.5 transition-all" />
    </div>
    <p className="mt-4 font-display text-3xl tracking-tight leading-none text-foreground">
      Orion
      <br />
      Marketing
    </p>
    <p className="mt-3 text-xs text-muted-foreground leading-relaxed">{ui.orionText}</p>
    <div className="mt-auto pt-5 flex flex-wrap gap-1.5">
      {ui.areas.map((a) => {
        const mine = a === "Software";
        return (
          <span
            key={a}
            className={cn(
              "text-[10px] font-mono px-2.5 py-1 rounded-full border",
              mine
                ? "border-primary/50 bg-primary/15 text-foreground"
                : "border-border/50 text-muted-foreground",
            )}
          >
            {a}
            {mine && <span className="text-primary/80"> · {ui.myArea}</span>}
          </span>
        );
      })}
    </div>
  </Link>
);

/* ── Números ───────────────────────────────────────────────────────── */

const Stats = ({ ui }: { ui: UIText }) => {
  const years = new Date().getFullYear() - firstYear;
  return (
    <div className="flex flex-col h-full p-6">
      <div className="flex items-end gap-3">
        <span
          className="font-display text-7xl tracking-tighter leading-[0.8] text-transparent bg-clip-text bg-gradient-to-br from-foreground via-purple-300 to-primary"
          style={{ WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
        >
          {projects.length}
        </span>
        <span className="pb-1 text-xs font-mono text-muted-foreground leading-tight max-w-[6rem]">
          {ui.projects}
        </span>
      </div>
      <div className="mt-auto pt-6 grid grid-cols-2 gap-4">
        <div className="pt-4 border-t border-border/40">
          <p className="font-display text-2xl text-foreground leading-none">{experience.length}</p>
          <p className="mt-1.5 text-[10px] font-mono uppercase tracking-wider text-muted-foreground/70">
            {ui.companies}
          </p>
        </div>
        <div className="pt-4 border-t border-border/40">
          <p className="font-display text-2xl text-foreground leading-none">+{years}</p>
          <p className="mt-1.5 text-[10px] font-mono uppercase tracking-wider text-muted-foreground/70">
            {ui.years}
          </p>
        </div>
      </div>
    </div>
  );
};

/* ── Stack en marquesina ───────────────────────────────────────────── */

const StackMarquee = ({ label }: { label: string }) => (
  <div className="flex flex-col justify-center h-full py-6">
    <span className="px-6 text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground/70">
      {label}
    </span>
    <div
      className="relative mt-5 overflow-hidden"
      style={{
        maskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
        WebkitMaskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
      }}
    >
      <motion.div
        className="flex w-max gap-3"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {[...STACK, ...STACK].map(({ name, Icon }, i) => (
          <span
            key={i}
            aria-hidden={i >= STACK.length}
            className="flex items-center gap-2 rounded-xl border border-border/50 bg-muted/20 px-4 py-2.5 text-sm text-foreground/80 whitespace-nowrap"
          >
            <Icon className="w-4 h-4 text-primary/90" />
            {name}
          </span>
        ))}
      </motion.div>
    </div>
  </div>
);

/* ── Ubicación con reloj en vivo ───────────────────────────────────── */

const Location = ({ ui }: { ui: UIText }) => {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("es-AR", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "America/Argentina/Buenos_Aires",
      }).format(new Date());
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex h-full items-center justify-between gap-6 p-6">
      <div>
        <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground/70">
          <MapPin className="w-3 h-3" />
          {ui.location}
        </span>
        <p className="mt-2 font-display text-2xl md:text-3xl tracking-tight text-foreground leading-none">
          Buenos Aires
        </p>
        <p className="mt-3 flex items-center gap-2 text-xs text-emerald-300/90">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          {ui.available}
        </p>
      </div>
      <div className="text-right">
        <p className="font-mono text-3xl md:text-4xl tabular-nums text-foreground/90 leading-none">
          {time ?? "--:--"}
        </p>
        <p className="mt-2 text-[10px] font-mono uppercase tracking-wider text-muted-foreground/60">
          {ui.localTime} · UTC−3
        </p>
      </div>
    </div>
  );
};

/* ── Preguntas frecuentes ──────────────────────────────────────────── */

const Faq = ({
  ui,
  items,
}: {
  ui: UIText;
  items: readonly { q: string; a: string }[];
}) => {
  const [open, setOpen] = useState<number | null>(0);
  const lenis = useLenis();

  const goContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (lenis) lenis.scrollTo("#contact", { duration: 1.6 });
    else document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="mt-28 md:mt-40 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">
      <motion.div {...reveal(0)} className="lg:sticky lg:top-28 self-start">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-8 bg-primary/60" />
          <h3 className="text-xs md:text-sm font-mono text-primary/70 tracking-[0.3em] uppercase">
            {ui.faqKicker}
          </h3>
        </div>
        <p className="font-display tracking-tighter leading-[0.9] text-[clamp(2.25rem,3.8vw,3.75rem)]">
          <span className="block text-foreground">{ui.faqStart}</span>
          <span
            className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-secondary pb-[0.08em]"
            style={{ WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
          >
            {ui.faqHighlight}
          </span>
        </p>
        <p className="mt-6 text-sm text-muted-foreground">
          {ui.faqOther}{" "}
          <a
            href="#contact"
            onClick={goContact}
            className="text-foreground underline decoration-primary/60 underline-offset-4 hover:decoration-primary"
          >
            {ui.faqCta} →
          </a>
        </p>
      </motion.div>

      <ul className="flex flex-col gap-3">
        {items.map(({ q, a }, i) => {
          const isOpen = open === i;
          return (
            <motion.li
              key={q}
              {...reveal(i * 0.06)}
              className={cn(
                "rounded-2xl border transition-colors duration-300",
                isOpen
                  ? "border-primary/40 bg-card/70 shadow-[0_0_40px_-12px_hsl(272_61%_46%/0.45)]"
                  : "border-border/40 bg-card/30 hover:border-border/80",
              )}
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="w-full flex items-center gap-5 px-5 md:px-6 py-5 text-left"
              >
                <span
                  className={cn(
                    "font-mono text-xs tabular-nums transition-colors",
                    isOpen ? "text-primary" : "text-muted-foreground/40",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "flex-1 text-base md:text-lg font-medium transition-colors",
                    isOpen ? "text-foreground" : "text-foreground/75",
                  )}
                >
                  {q}
                </span>
                <span
                  className={cn(
                    "flex items-center justify-center w-8 h-8 rounded-full border shrink-0 transition-all duration-300",
                    isOpen
                      ? "rotate-45 border-primary/60 bg-primary/15 text-primary"
                      : "border-border/50 text-muted-foreground/70",
                  )}
                >
                  <Plus className="w-4 h-4" />
                </span>
              </button>

              {/* La respuesta queda siempre en el DOM (solo se colapsa), así
                  forma parte del HTML que leen buscadores y motores de IA. */}
              <motion.div
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="overflow-hidden"
              >
                <p className="pb-6 pl-[3.25rem] md:pl-[3.5rem] pr-14 text-sm md:text-[15px] text-muted-foreground leading-relaxed">
                  {a}
                </p>
              </motion.div>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
};

export default AboutSection;
