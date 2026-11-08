"use client";

import { ArrowUpRight, GraduationCap } from "lucide-react";
import { certifications, education } from "@/data/profile";
import { BadgeImage } from "./Certifications";
import { Reveal, Section } from "./ui";

export default function Education() {
  return (
    <Section id="formacion" index="05" eyebrow="Formación" title="Formación y certificaciones">
      <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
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
          <ul className="space-y-3">
            {certifications.map((c) => {
              const body = (
                <>
                  <BadgeImage cert={c} className="size-11 shrink-0" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium">{c.name}</span>
                    <span className="block text-xs text-muted">
                      {c.issuer}
                      {c.date && ` · ${c.date}`}
                    </span>
                  </span>
                  {c.url && (
                    <span className="inline-flex items-center gap-0.5 text-xs text-muted transition group-hover:text-accent">
                      Verificar <ArrowUpRight className="size-3.5" />
                    </span>
                  )}
                </>
              );
              const cls = "group flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition";
              return (
                <li key={c.name}>
                  {c.url ? (
                    <a href={c.url} target="_blank" rel="noreferrer" className={`${cls} hover:-translate-y-0.5 hover:border-accent/30`}>
                      {body}
                    </a>
                  ) : (
                    <div className={cls}>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
