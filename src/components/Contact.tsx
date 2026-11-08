"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon, Reveal } from "./ui";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="relative overflow-hidden py-28 md:py-40">
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden />
      <div className="absolute top-1/2 left-1/2 -z-10 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" aria-hidden />

      <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
        <Reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-accent">06 · Contacto</p>
          <h2 id="contacto-title" className="font-display text-4xl font-semibold tracking-tight md:text-6xl">
            ¿Tienes un proyecto en mente? <span className="text-gradient">Hablemos.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
            Desarrollo web, soluciones de datos o integración de IA en tu negocio. Respondo en menos de 48 horas.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent("Hola Christian — proyecto")}`}
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-semibold text-bg transition hover:shadow-[0_0_50px_-10px] hover:shadow-accent"
          >
            <Mail className="size-4" /> Escríbeme
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3.5 font-mono text-sm text-muted transition hover:border-fg/40 hover:text-fg"
            aria-label={`Copiar email ${profile.email}`}
          >
            <span className="relative inline-flex size-4">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? "ok" : "copy"}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  className="absolute inset-0"
                >
                  {copied ? <Check className="size-4 text-emerald-400" /> : <Copy className="size-4" />}
                </motion.span>
              </AnimatePresence>
            </span>
            {profile.email}
          </button>
          <span role="status" aria-live="polite" className="sr-only">
            {copied ? "Email copiado" : ""}
          </span>
        </Reveal>

        <Reveal delay={0.2} className="mt-8 flex justify-center gap-4">
          {[
            { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
            { href: profile.links.github, label: "GitHub", Icon: GitHubIcon },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted transition hover:-translate-y-0.5 hover:border-accent/40 hover:text-fg"
            >
              <Icon className="size-4" /> {label}
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
