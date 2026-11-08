"use client";

import { motion } from "motion/react";
import { Brain, Cloud, Database, LayoutTemplate, Server, ShieldCheck } from "lucide-react";
import { skills } from "@/data/profile";
import { Reveal, Section } from "./ui";

const icons = { layout: LayoutTemplate, server: Server, database: Database, brain: Brain, cloud: Cloud, check: ShieldCheck } as const;

export default function Skills() {
  return (
    <Section id="stack" index="04" eyebrow="Stack" title="Con qué trabajo">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => {
          const Icon = icons[group.icon];
          return (
            <Reveal key={group.area} delay={(i % 3) * 0.08}>
              <div className="group h-full rounded-3xl border border-line bg-surface p-6 transition duration-300 hover:border-accent/30 md:p-8">
                <div className="mb-6 flex items-center gap-3">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl border border-line bg-surface-2 text-accent transition duration-300 group-hover:scale-110 group-hover:rotate-[-6deg]">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="font-display text-xl font-semibold">{group.area}</h3>
                </div>
                <motion.ul
                  className="flex flex-wrap gap-2"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-60px" }}
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04 } } }}
                >
                  {group.items.map((s) => (
                    <motion.li
                      key={s}
                      variants={{ hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1 } }}
                      className="rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-sm text-fg/90 transition hover:border-accent/50 hover:text-accent"
                    >
                      {s}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
