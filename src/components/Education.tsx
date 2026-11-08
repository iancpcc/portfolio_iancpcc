"use client";

import { Award, GraduationCap } from "lucide-react";
import { certifications, education } from "@/data/profile";
import { Reveal, Section } from "./ui";

export default function Education() {
  return (
    <Section id="formacion" index="05" eyebrow="Formación" title="Formación y certificaciones">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <ul className="divide-y divide-line border-y border-line">
          {education.map((e, i) => (
            <Reveal key={e.school} delay={i * 0.06}>
              <li className="group flex items-start gap-4 py-6">
                <GraduationCap className="mt-1 size-5 shrink-0 text-muted transition group-hover:text-accent" aria-hidden />
                <div className="flex-1">
                  <p className="font-display text-lg font-semibold">{e.degree}</p>
                  <p className="text-sm text-muted">{e.school}</p>
                </div>
                {e.period && <span className="font-mono text-xs text-muted">{e.period}</span>}
              </li>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-line bg-surface p-6 md:p-8">
            <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-semibold">
              <Award className="size-5 text-accent" aria-hidden /> Certificaciones
            </h3>
            <ul className="space-y-3">
              {certifications.map((c) => (
                <li key={c} className="flex items-center gap-3 text-sm text-muted">
                  <span className="size-1.5 rounded-full bg-accent" aria-hidden />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
