'use client';

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import SectionWrapper from "../ui/section-wrapper";
import { Button } from "../ui/button";
import { useLanguage } from "@/contexts/language";
import { config } from "@/data/config";
import { about } from "@/lib/seo";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * "Sobre mí": mismo lenguaje visual que el hero (eyebrow mono, título display
 * con degradé, terminal con chips flotantes). Los textos salen de
 * src/lib/seo.ts y se renderizan en el servidor, así los rastreadores de IA
 * los leen aunque no ejecuten JavaScript.
 */
const AboutSection = () => {
  const { language } = useLanguage();
  const c = about[language];

  return (
    <SectionWrapper
      id="about"
      className="relative flex flex-col items-center justify-center py-24 md:py-36 z-10"
    >
      <div className="w-full max-w-6xl px-6 md:px-12 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-14 lg:gap-20 items-center">
          {/* ── Texto ─────────────────────────────────────────── */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: EASE }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="h-px w-8 bg-primary/60" />
              <p className="text-xs md:text-sm font-mono text-primary/70 tracking-[0.3em] uppercase">
                {c.eyebrow}
              </p>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
              className="font-display tracking-tighter leading-[0.9] text-[clamp(2.75rem,4.6vw,4.75rem)] mb-8"
            >
              <span className="block text-foreground">{c.titleStart}</span>
              <span
                className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-secondary pb-[0.08em]"
                style={{ WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
              >
                {c.titleHighlight}
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
              className="flex items-start gap-4 mb-6"
            >
              <div className="w-px self-stretch bg-gradient-to-b from-primary/70 to-transparent shrink-0" />
              <p className="text-lg md:text-xl text-foreground leading-snug max-w-xl">
                {c.lead}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.35, ease: EASE }}
              className="space-y-4 pl-5 mb-10"
            >
              {c.paragraphs.map((p) => (
                <p
                  key={p}
                  className="text-sm md:text-base text-muted-foreground/90 leading-relaxed max-w-xl"
                >
                  {p}
                </p>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.45, ease: EASE }}
              className="flex flex-wrap items-center gap-3 pl-5"
            >
              <Link href={config.orion.profile} target="_blank" rel="noopener">
                <Button
                  variant="outline"
                  className="flex items-center gap-2 font-mono text-sm tracking-wider border-primary/40 hover:border-primary hover:bg-primary/5 px-6 group"
                >
                  {c.orionProfile}
                  <ArrowUpRight
                    size={15}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </Button>
              </Link>
              <Link href={config.orion.url} target="_blank" rel="noopener">
                <Button
                  variant="ghost"
                  className="font-mono text-xs tracking-wider text-muted-foreground hover:text-foreground"
                >
                  orionmkt.com.ar
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* ── Terminal ──────────────────────────────────────── */}
          <WhoAmI facts={c.facts} chips={c.chips} />
        </div>

        <Faq title={c.faqTitle} items={c.faq} />
      </div>
    </SectionWrapper>
  );
};

const CHIP_COLORS = [
  "border-purple-500/40 bg-purple-500/10 text-purple-300 -top-5 -right-3",
  "border-sky-500/40 bg-sky-500/10 text-sky-300 -bottom-5 left-6",
];

const WhoAmI = ({
  facts,
  chips,
}: {
  facts: readonly (readonly [string, string])[];
  chips: readonly { label: string; value: string }[];
}) => (
  <motion.div
    initial={{ opacity: 0, y: 24, scale: 0.97 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
    className="relative w-full max-w-[460px] mx-auto lg:ml-auto"
  >
    {chips.map((chip, i) => (
      <motion.div
        key={chip.label}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
        className={cn(
          "absolute z-20 border rounded-lg px-3 py-1.5 backdrop-blur-sm shadow-lg flex items-center gap-1.5 pointer-events-none",
          CHIP_COLORS[i % CHIP_COLORS.length],
        )}
      >
        <span className="text-[10px] font-mono opacity-60">{chip.label}</span>
        <span className="text-sm font-bold font-mono">{chip.value}</span>
      </motion.div>
    ))}

    <div className="rounded-xl border border-border/50 overflow-hidden shadow-2xl shadow-primary/10 bg-card/60 backdrop-blur-md">
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border/40 bg-muted/30">
        <span className="w-3 h-3 rounded-full bg-red-500/70" />
        <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
        <span className="w-3 h-3 rounded-full bg-green-500/70" />
        <span className="ml-3 text-[10px] font-mono text-muted-foreground/50 tracking-wider">
          ~/lucas — zsh
        </span>
      </div>

      <div className="px-5 py-5 font-mono text-xs md:text-[13px] leading-6">
        <p>
          <span className="text-emerald-400">➜</span>{" "}
          <span className="text-sky-300">~</span>{" "}
          <span className="text-foreground">whoami</span>
        </p>
        <dl className="mt-2 grid grid-cols-[5.5rem_1fr] gap-x-3">
          {facts.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-emerald-300/80">{k}</dt>
              <dd className={cn(k === "nombre" || k === "name" ? "text-amber-300" : "text-foreground/85")}>
                {v}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-3">
          <span className="text-emerald-400">➜</span>{" "}
          <span className="text-sky-300">~</span>{" "}
          <span className="inline-block w-[7px] h-[14px] bg-purple-400 align-middle animate-pulse" />
        </p>
      </div>

      <div className="flex items-center justify-between px-4 py-1.5 border-t border-border/30 bg-muted/20">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[9px] font-mono text-muted-foreground/40">online</span>
        </div>
        <span className="text-[9px] font-mono text-muted-foreground/30">Buenos Aires · UTC−3</span>
      </div>
    </div>

    <div
      className="absolute -inset-8 -z-10 rounded-full opacity-20 blur-3xl"
      style={{ background: "radial-gradient(circle, hsl(272 61% 46% / 0.5) 0%, transparent 70%)" }}
    />
  </motion.div>
);

const Faq = ({
  title,
  items,
}: {
  title: string;
  items: readonly { q: string; a: string }[];
}) => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mt-24 md:mt-32">
      <div className="flex items-center gap-3 mb-8">
        <span className="h-px w-8 bg-primary/60" />
        <h3 className="text-xs md:text-sm font-mono text-primary/70 tracking-[0.3em] uppercase">
          {title}
        </h3>
      </div>

      <ul className="border-t border-border/40">
        {items.map(({ q, a }, i) => {
          const isOpen = open === i;
          return (
            <li key={q} className="border-b border-border/40">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="w-full flex items-center gap-5 md:gap-8 py-5 md:py-6 text-left group"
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
                    "flex-1 text-base md:text-xl font-medium transition-colors",
                    isOpen ? "text-foreground" : "text-foreground/75 group-hover:text-foreground",
                  )}
                >
                  {q}
                </span>
                <Plus
                  className={cn(
                    "w-4 h-4 shrink-0 transition-transform duration-300",
                    isOpen ? "rotate-45 text-primary" : "text-muted-foreground/60",
                  )}
                />
              </button>

              {/* La respuesta queda siempre en el DOM (solo se colapsa), así
                  forma parte del HTML que leen buscadores y motores de IA. */}
              <motion.div
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="overflow-hidden"
              >
                <p className="pb-6 pl-[calc(1.25rem+1.25rem)] md:pl-[calc(1.25rem+2rem)] pr-8 text-sm md:text-base text-muted-foreground leading-relaxed max-w-3xl">
                  {a}
                </p>
              </motion.div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default AboutSection;
