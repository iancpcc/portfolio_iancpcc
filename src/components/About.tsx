"use client";

import { profile, skills } from "@/data/profile";
import { Reveal, Section } from "./ui";

export default function About() {
  const marquee = skills.flatMap((s) => s.items);
  return (
    <>
      <Section id="sobre-mi" index="01" eyebrow="Sobre mí" title={<>Del código a los datos, <span className="text-muted">con criterio de producto.</span></>}>
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {profile.about.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <dl className="grid grid-cols-3 gap-4 self-start md:grid-cols-1">
            {profile.stats.map((s, i) => (
              <Reveal key={s.label} delay={0.1 + i * 0.08}>
                <div className="rounded-2xl border border-line bg-surface p-5">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl font-semibold text-fg md:text-4xl">{s.value}</dd>
                  <dd className="mt-1 text-xs text-muted md:text-sm">{s.label}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </Section>

      {/* Cinta de tecnologías */}
      <div className="relative overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-lg text-muted/70 hover:[animation-play-state:paused]">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t} <span className="text-accent/60">✦</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
