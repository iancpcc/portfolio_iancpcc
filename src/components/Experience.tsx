"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MapPin } from "lucide-react";
import { experience } from "@/data/profile";
import { Chip, Reveal, Section } from "./ui";

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <Section id="experiencia" index="02" eyebrow="Experiencia" title="Dónde he trabajado">
      <ol ref={ref} className="relative ml-2 md:ml-0">
        {/* Línea de la timeline que se rellena con el scroll */}
        <div className="absolute top-2 bottom-2 left-0 w-px bg-line md:left-[11.5rem]" aria-hidden>
          <motion.div className="w-full bg-gradient-to-b from-accent to-accent-2" style={{ height }} />
        </div>

        {experience.map((job, i) => (
          <li key={`${job.company}-${job.role}`} className="relative pb-12 pl-8 last:pb-0 md:grid md:grid-cols-[11.5rem_1fr] md:pl-0">
            <Reveal className="mb-2 md:mb-0 md:pr-10 md:pt-1 md:text-right" y={12}>
              <p className="font-mono text-xs tracking-wide text-muted">{job.period}</p>
            </Reveal>

            <span
              aria-hidden
              className={`absolute top-1.5 left-[-5px] size-[11px] rounded-full border-2 md:left-[calc(11.5rem-5px)] ${
                job.current ? "border-accent bg-accent shadow-[0_0_0_6px] shadow-accent/15" : "border-muted/60 bg-bg"
              }`}
            />

            <Reveal delay={0.05} className="md:pl-10">
              <article className="group rounded-2xl border border-line bg-surface p-6 transition duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-surface-2">
                <header className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold">{job.role}</h3>
                    <p className="mt-0.5 text-accent">
                      {job.company}
                      {job.client && <span className="text-muted"> · consultor en <span className="text-fg">{job.client}</span></span>}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {job.current && (
                      <span className="rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">Actual</span>
                    )}
                    <span className="inline-flex items-center gap-1 text-xs text-muted">
                      <MapPin className="size-3.5" /> {job.location}
                    </span>
                  </div>
                </header>

                {job.highlights.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex gap-3">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-accent/70" aria-hidden />
                        {h}
                      </li>
                    ))}
                  </ul>
                )}

                {job.stack.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {job.stack.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
