'use client';

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { LuDeLuMark } from "@/components/logos/ludelu";
import { useLanguage } from "@/contexts/language";
import { config } from "@/data/config";
import { about, experience, projects } from "@/lib/seo";
import { cn } from "@/lib/utils";

/**
 * Terminal interactiva de "Sobre mí": cada comando se tipea solo y muestra su
 * salida. Todas las salidas están en el HTML del servidor (las inactivas con
 * `hidden`), así buscadores y motores de IA leen el contenido completo.
 */

type CmdId = "whoami" | "work" | "orion" | "contact";

const COMMANDS: { id: CmdId; line: string }[] = [
  { id: "whoami", line: "neofetch --whoami" },
  { id: "work", line: "ls ~/work" },
  { id: "orion", line: "cat orion.txt" },
  { id: "contact", line: "contact --all" },
];

const CHIP_LABEL: Record<CmdId, string> = {
  whoami: "whoami",
  work: "ls work",
  orion: "orion",
  contact: "contact",
};

const TEXT = {
  es: {
    uptime: "uptime",
    years: "años",
    total: "total",
    projects: "proyectos",
    orionDesc:
      "Agencia argentina de marketing, desarrollo de software e infraestructura IT. Tres áreas, un socio al frente de cada una.",
    areas: "áreas",
    me: "← yo",
    profile: "perfil",
    form: "formulario",
    formLink: "abajo ↓",
    hint: "probá un comando",
  },
  en: {
    uptime: "uptime",
    years: "years",
    total: "total",
    projects: "projects",
    orionDesc:
      "Argentine agency for marketing, software development and IT infrastructure. Three areas, one partner leading each.",
    areas: "areas",
    me: "← me",
    profile: "profile",
    form: "form",
    formLink: "below ↓",
    hint: "try a command",
  },
} as const;

const firstYear = Math.min(
  ...experience.map((e) => Number(e.startDate.match(/\d{4}/)?.[0] ?? 9999)),
);

const TYPE_MS = 42;

export default function AboutTerminal() {
  const { language } = useLanguage();
  const t = TEXT[language];
  const c = about[language];

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  const [cmd, setCmd] = useState<CmdId>("whoami");
  // Arranca "completo" para que el HTML del servidor tenga la salida entera.
  const [typed, setTyped] = useState(COMMANDS[0].line.length);
  const line = COMMANDS.find((x) => x.id === cmd)!.line;
  const done = typed >= line.length;

  const run = (id: CmdId) => {
    setCmd(id);
    setTyped(0);
  };

  // Primera vez que entra en pantalla: tipea el comando inicial.
  useEffect(() => {
    if (inView) setTyped(0);
  }, [inView]);

  useEffect(() => {
    if (typed >= line.length) return;
    const id = setTimeout(() => setTyped((n) => n + 1), TYPE_MS);
    return () => clearTimeout(id);
  }, [typed, line]);

  const years = new Date().getFullYear() - firstYear;

  return (
    <div ref={ref} className="flex flex-col h-full min-h-[440px]">
      {/* ── Barra de título ── */}
      <div className="relative flex items-center px-5 py-3.5 border-b border-border/40 bg-muted/20">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]/80" />
          <span className="w-3 h-3 rounded-full bg-[#febc2e]/80" />
          <span className="w-3 h-3 rounded-full bg-[#28c840]/80" />
        </div>
        <span className="absolute left-1/2 -translate-x-1/2 text-[11px] font-mono text-muted-foreground/60 tracking-wide">
          lucas@orion: ~
        </span>
        <span className="ml-auto text-[10px] font-mono text-muted-foreground/40 border border-border/40 rounded px-1.5 py-0.5">
          zsh
        </span>
      </div>

      {/* ── Cuerpo ── */}
      <div
        className="relative flex-1 px-5 md:px-7 py-5 md:py-6 font-mono text-[12.5px] md:text-[13px] leading-6 overflow-hidden"
        style={{
          backgroundImage:
            "radial-gradient(hsl(var(--foreground) / 0.035) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      >
        <Prompt>
          <span className="text-foreground">{line.slice(0, typed)}</span>
          <span
            className={cn(
              "inline-block w-[8px] h-[15px] -mb-[2px] ml-0.5 bg-purple-400",
              done ? "animate-pulse" : "",
            )}
          />
        </Prompt>

        <div className="mt-4">
          <Output active={cmd === "whoami"} show={done}>
            <div className="flex flex-col sm:flex-row gap-6 md:gap-9">
              <div className="relative shrink-0 self-start">
                <div className="absolute inset-0 blur-2xl bg-primary/40 rounded-full scale-75" />
                <LuDeLuMark className="relative h-24 w-24 md:h-32 md:w-32 drop-shadow-[0_0_18px_hsl(272_61%_46%/0.6)]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">
                  <span className="text-emerald-300">lucas</span>
                  <span className="text-muted-foreground">@</span>
                  <span className="text-purple-300">orion</span>
                </p>
                <p className="text-muted-foreground/40 leading-3 mb-1">───────────────</p>
                <dl className="grid grid-cols-[5.5rem_1fr] gap-x-2">
                  {c.facts.map(([k, v], i) => (
                    <Row key={k} k={k} v={v} highlight={i === 0} />
                  ))}
                  <Row k={t.uptime} v={`+${years} ${t.years}`} />
                </dl>
                <div className="mt-3 flex gap-1" aria-hidden="true">
                  {[
                    "bg-slate-700",
                    "bg-red-400",
                    "bg-emerald-400",
                    "bg-amber-300",
                    "bg-sky-400",
                    "bg-purple-400",
                    "bg-cyan-300",
                    "bg-slate-200",
                  ].map((b) => (
                    <span key={b} className={cn("w-5 h-3 rounded-[2px]", b)} />
                  ))}
                </div>
              </div>
            </div>
          </Output>

          <Output active={cmd === "work"} show={done}>
            <p className="text-muted-foreground/60">
              {t.total} {projects.length} {t.projects}
            </p>
            <ul className="mt-1 grid grid-cols-2 md:grid-cols-3 gap-x-5">
              {projects.map((p) => (
                <li key={p.id} className="truncate">
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener"
                    title={p.description}
                    className="text-sky-300/90 hover:text-sky-200 hover:underline underline-offset-4"
                  >
                    {p.title}/
                  </a>
                </li>
              ))}
            </ul>
          </Output>

          <Output active={cmd === "orion"} show={done}>
            <p className="text-amber-300"># Orion Marketing</p>
            <p className="mt-1 text-foreground/80 max-w-lg whitespace-normal">{t.orionDesc}</p>
            <p className="mt-3 text-emerald-300/80">{t.areas}:</p>
            <p className="text-foreground/80">├─ Marketing</p>
            <p className="text-foreground">
              ├─ Software <span className="text-purple-300">{t.me}</span>
            </p>
            <p className="text-foreground/80">└─ IT</p>
            <dl className="mt-3 grid grid-cols-[5.5rem_1fr] gap-x-2">
              <Row k="web" v={<Ext href={config.orion.url}>orionmkt.com.ar</Ext>} />
              <Row
                k={t.profile}
                v={<Ext href={config.orion.profile}>/equipo/lucas-damian-baez</Ext>}
              />
            </dl>
          </Output>

          <Output active={cmd === "contact"} show={done}>
            <dl className="grid grid-cols-[5.5rem_1fr] gap-x-2">
              <Row k="email" v={<Ext href={`mailto:${config.email}`}>{config.email}</Ext>} />
              <Row
                k="whatsapp"
                v={<Ext href="https://wa.me/5491156566083">{config.phone}</Ext>}
              />
              <Row k="linkedin" v={<Ext href={config.social.linkedin}>/in/ludelu</Ext>} />
              <Row k="github" v={<Ext href={config.social.github}>@LuDeLu</Ext>} />
              <Row k={t.form} v={<Ext href="#contact">{t.formLink}</Ext>} />
            </dl>
          </Output>
        </div>
      </div>

      {/* ── Comandos ── */}
      <div className="flex flex-wrap items-center gap-2 px-4 md:px-5 py-3 border-t border-border/40 bg-muted/15">
        <span className="hidden md:inline text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground/50 mr-1">
          {t.hint}
        </span>
        {COMMANDS.map(({ id }) => {
          const active = cmd === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => run(id)}
              aria-pressed={active}
              className={cn(
                "font-mono text-[11px] px-3 py-1.5 rounded-md border transition-all duration-200",
                "shadow-[0_2px_0_0_hsl(var(--border)/0.6)] active:translate-y-[2px] active:shadow-none",
                active
                  ? "border-primary/60 bg-primary/20 text-foreground"
                  : "border-border/50 bg-background/40 text-muted-foreground hover:text-foreground hover:border-primary/40",
              )}
            >
              <span className={active ? "text-purple-300" : "text-muted-foreground/50"}>❯ </span>
              {CHIP_LABEL[id]}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const Prompt = ({ children }: { children: ReactNode }) => (
  <p className="flex flex-wrap items-center gap-y-1">
    <span className="rounded-l-md bg-primary/30 text-purple-100 px-2 text-[11px] leading-5">
      lucas@orion
    </span>
    <span className="rounded-r-md bg-sky-500/15 text-sky-300 px-2 text-[11px] leading-5 mr-2">
      ~
    </span>
    <span className="text-emerald-400 mr-2">❯</span>
    {children}
  </p>
);

const Output = ({
  active,
  show,
  children,
}: {
  active: boolean;
  show: boolean;
  children: ReactNode;
}) => (
  <motion.div
    hidden={!active}
    initial={false}
    animate={{ opacity: active && show ? 1 : 0, y: active && show ? 0 : 6 }}
    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

const Row = ({ k, v, highlight }: { k: string; v: ReactNode; highlight?: boolean }) => (
  <>
    <dt className="text-purple-300/90 font-semibold">{k}</dt>
    <dd className={cn("truncate", highlight ? "text-amber-300" : "text-foreground/85")}>{v}</dd>
  </>
);

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    target={href.startsWith("#") || href.startsWith("mailto:") ? undefined : "_blank"}
    rel="noopener"
    className="text-sky-300/90 hover:text-sky-200 hover:underline underline-offset-4"
  >
    {children}
  </a>
);
