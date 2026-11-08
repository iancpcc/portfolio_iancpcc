"use client";

import { useMotionTemplate, useMotionValue, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import { projects, type Project } from "@/data/profile";
import { asset } from "@/lib/asset";
import { Chip, Reveal, Section } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;
const inView = { once: true, margin: "-40px" } as const;

function Frame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={clsx("bg-grid relative flex size-full min-h-60 flex-col justify-center p-6 [mask-image:none] md:p-8", className)} aria-hidden>
      <div className="absolute top-1/2 left-1/2 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative">{children}</div>
    </div>
  );
}

/** Mini dashboard financiero: KPIs + gauge + barras vs. segmento */
function DashboardVisual() {
  const kpis = [
    { k: "Morosidad", v: "4,8%", d: "-0,6 pp", good: true },
    { k: "Liquidez", v: "21,3%", d: "+1,2 pp", good: true },
    { k: "ROE", v: "6,1%", d: "-0,3 pp", good: false },
  ];
  const bars = [62, 74, 58, 81, 69, 88];
  return (
    <Frame className="min-h-72">
      <div className="mb-3 grid grid-cols-3 gap-2.5">
        {kpis.map((k, i) => (
          <motion.div
            key={k.k}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ delay: 0.1 + i * 0.1, ease }}
            className="rounded-xl border border-line bg-surface/90 p-3"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted">{k.k}</p>
            <p className="font-display text-lg font-semibold md:text-xl">{k.v}</p>
            <p className={clsx("text-[10px]", k.good ? "text-emerald-400" : "text-rose-400")}>{k.d} vs segmento</p>
          </motion.div>
        ))}
      </div>
      <div className="grid grid-cols-[1fr_1.6fr] gap-2.5">
        <div className="flex flex-col items-center justify-center rounded-xl border border-line bg-surface/90 p-3">
          <svg viewBox="0 0 100 56" className="w-full max-w-28">
            <path d="M10 50 A40 40 0 0 1 90 50" fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="9" strokeLinecap="round" />
            <motion.path
              d="M10 50 A40 40 0 0 1 90 50"
              fill="none"
              stroke="url(#g)"
              strokeWidth="9"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 0.72 }}
              viewport={inView}
              transition={{ duration: 1.2, ease, delay: 0.3 }}
            />
            <defs>
              <linearGradient id="g" x1="0" x2="1">
                <stop offset="0" stopColor="var(--color-accent)" />
                <stop offset="1" stopColor="var(--color-accent-2)" />
              </linearGradient>
            </defs>
          </svg>
          <p className="mt-1 font-mono text-[10px] text-muted">solvencia</p>
        </div>
        <div className="flex h-28 items-end gap-1.5 rounded-xl border border-line bg-surface/90 p-3">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-accent/40 to-accent"
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={inView}
              transition={{ delay: 0.3 + i * 0.07, duration: 0.7, ease }}
            />
          ))}
        </div>
      </div>
    </Frame>
  );
}

/** Mini-mockup animado de una conversación de WhatsApp con el bot */
function ChatVisual() {
  const msgs = [
    { me: false, t: "Hola 👋 ¿Tienes hueco mañana para manicura?" },
    { me: true, t: "¡Claro! Tengo libre a las 10:30 o a las 17:00. ¿Cuál prefieres?" },
    { me: false, t: "17:00 perfecto" },
    { me: true, t: "Reservado ✅ Te he enviado la cita a tu calendario." },
  ];
  return (
    <div className="bg-grid relative flex size-full min-h-64 flex-col justify-center gap-2.5 p-6 [mask-image:none] md:p-10" aria-hidden>
      <div className="absolute top-1/2 left-1/2 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-3xl" />
      {msgs.map((m, i) => (
        <motion.p
          key={i}
          initial={{ opacity: 0, y: 10, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 + i * 0.45, duration: 0.4 }}
          className={clsx(
            "relative max-w-[80%] rounded-2xl px-3.5 py-2 text-xs leading-snug shadow-lg md:text-sm",
            m.me ? "self-end rounded-br-sm bg-accent text-bg" : "self-start rounded-bl-sm border border-line bg-surface text-fg",
          )}
        >
          {m.t}
        </motion.p>
      ))}
    </div>
  );
}

/** Mini gráfico de importancia de variables (estilo SHAP) */
function ChartVisual() {
  const bars = [
    { k: "ingresos", v: 92 },
    { k: "historial", v: 78 },
    { k: "deuda/ingreso", v: 64 },
    { k: "antigüedad", v: 41 },
    { k: "edad", v: 27 },
  ];
  return (
    <div className="bg-grid relative flex size-full min-h-56 flex-col justify-center gap-3 p-6 [mask-image:none] md:p-8" aria-hidden>
      <p className="font-mono text-[10px] uppercase tracking-widest text-muted">feature importance</p>
      {bars.map((b, i) => (
        <div key={b.k} className="flex items-center gap-3">
          <span className="w-24 shrink-0 text-right font-mono text-[11px] text-muted">{b.k}</span>
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/5">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
              initial={{ width: 0 }}
              whileInView={{ width: `${b.v}%` }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  // Foco de luz que sigue al cursor dentro de la tarjeta
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${x}px ${y}px, rgb(245 176 65 / 0.10), transparent 70%)`;

  const Wrapper = project.link ? "a" : "div";

  return (
    <Wrapper
      {...(project.link ? { href: project.link, target: "_blank", rel: "noreferrer" } : {})}
      onPointerMove={(e: React.PointerEvent<HTMLElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => {
        x.set(-200);
        y.set(-200);
      }}
      className={clsx(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition duration-300 hover:border-accent/30",
        featured && "md:flex-row",
      )}
    >
      <motion.div className="pointer-events-none absolute inset-0 z-10" style={{ background: spotlight }} aria-hidden />

      {/* Visual */}
      <div
        className={clsx(
          "relative overflow-hidden border-line bg-surface-2",
          featured ? "aspect-[16/10] border-b md:aspect-auto md:w-1/2 md:border-r md:border-b-0" : "aspect-[16/9] border-b",
        )}
      >
        {project.image ? (
          <img
            src={asset(project.image)}
            alt={`Captura de ${project.title}`}
            loading="lazy"
            className={clsx(
              "size-full opacity-85 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100",
              project.imageFit === "contain" ? "object-contain p-8" : "object-cover object-top",
            )}
          />
        ) : project.visual === "chat" ? (
          <ChatVisual />
        ) : project.visual === "dashboard" ? (
          <DashboardVisual />
        ) : (
          <ChartVisual />
        )}
      </div>

      {/* Texto */}
      <div className={clsx("relative flex flex-1 flex-col p-6 md:p-7", featured && "md:justify-center md:p-10")}>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-accent">{project.tag}</span>
          {project.status && (
            <span className="rounded-full border border-accent/30 px-2 py-0.5 text-[11px] text-accent">{project.status}</span>
          )}
        </div>
        <h3 className={clsx("font-display font-semibold tracking-tight", featured ? "text-2xl md:text-3xl" : "text-xl")}>
          {project.title}
          {project.link && (
            <ArrowUpRight className="ml-1 inline size-5 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
          )}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted md:text-base">{project.description}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
      </div>
    </Wrapper>
  );
}

export default function Projects() {
  return (
    <Section id="proyectos" index="03" eyebrow="Proyectos" title="Cosas que he construido">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i === 0 ? 0 : ((i - 1) % 2) * 0.08} className={i === 0 ? "md:col-span-2" : undefined}>
            <ProjectCard project={p} featured={i === 0} />
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10 text-center">
        <a
          href="https://github.com/iancpcc?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-muted underline-offset-4 transition hover:text-fg hover:underline"
        >
          Ver más en GitHub <ArrowUpRight className="size-4" />
        </a>
      </Reveal>
    </Section>
  );
}
