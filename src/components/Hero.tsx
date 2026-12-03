"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";
import { GitHubIcon, LinkedInIcon } from "./ui";
import HeroCerts from "./Certifications";

const ease = [0.22, 1, 0.36, 1] as const;
const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } } };
const item = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease } },
};

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-grid whitespace-nowrap align-bottom">
      {/* reserva el ancho de la palabra más larga para evitar saltos */}
      <span className="invisible col-start-1 row-start-1" aria-hidden>
        {profile.roles.reduce((a, b) => (a.length > b.length ? a : b))}
      </span>
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[i]}
          initial={{ y: "60%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-60%", opacity: 0 }}
          transition={{ duration: 0.45, ease }}
          className="text-gradient col-start-1 row-start-1"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  // Luz que sigue al cursor
  const mx = useMotionValue(50);
  const my = useMotionValue(30);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const glow = useMotionTemplate`radial-gradient(600px circle at ${sx}% ${sy}%, rgb(245 176 65 / 0.12), transparent 60%)`;

  return (
    <section
      id="inicio"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100);
        my.set(((e.clientY - r.top) / r.height) * 100);
      }}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16"
    >
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden />
      <motion.div className="absolute inset-0 -z-10" style={{ background: glow }} aria-hidden />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.35fr_1fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          {profile.available && (
            <motion.p
              variants={item}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-xs text-muted"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              Disponible para proyectos freelance
            </motion.p>
          )}

          <motion.p variants={item} className="mb-3 font-mono text-sm text-muted">
            Hola, soy {profile.name} —
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Diseño y construyo <br />
            <RotatingWord />
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-7">
            <HeroCerts />
          </motion.div>

          <motion.div variants={item} className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#proyectos"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-bg transition hover:shadow-[0_0_40px_-8px] hover:shadow-accent"
            >
              Ver proyectos
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium transition hover:border-fg/40 hover:bg-white/[0.04]"
            >
              Contactar
            </a>
            {profile.cv && (
              <a
                href={asset(profile.cv)}
                download
                className="inline-flex items-center gap-2 px-2 py-3 text-sm text-muted transition hover:text-fg"
              >
                <Download className="size-4" /> CV
              </a>
            )}
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center gap-5 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4" /> {profile.location}
            </span>
            <span className="h-4 w-px bg-line" aria-hidden />
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-fg">
              <LinkedInIcon className="size-5" />
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:text-fg">
              <GitHubIcon className="size-5" />
            </a>
          </motion.div>
        </motion.div>

        {/* Retrato */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.35 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div aria-hidden className="absolute -inset-[2px] overflow-hidden rounded-[calc(2rem+2px)]">
            <motion.div
              className="absolute top-1/2 left-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2"
              style={{ background: "conic-gradient(from 0deg, var(--color-accent), transparent 25%, transparent 50%, var(--color-accent-2) 75%, var(--color-accent))" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
          </div>
          <div aria-hidden className="absolute -inset-10 -z-10 rounded-full bg-accent/15 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] bg-surface">
            <img
              src={asset("/img/profile-2.jpg")}
              alt={`Retrato de ${profile.name}`}
              width={977}
              height={550}
              className="block h-auto w-full grayscale-[25%] transition duration-700 hover:grayscale-0"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg/90 to-transparent p-5">
              <p className="font-display text-lg font-semibold">{profile.role}</p>
              <p className="text-xs text-muted">{profile.headline}</p>
            </div>
          </div>
          <motion.div
            aria-hidden
            className="absolute -top-4 -right-4 hidden rounded-2xl sm:block border border-line bg-surface-2/90 px-3 py-2 font-mono text-xs backdrop-blur"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="text-accent">const</span> stack = [<span className="text-emerald-300">&quot;web&quot;</span>, <span className="text-emerald-300">&quot;data&quot;</span>, <span className="text-emerald-300">&quot;ai&quot;</span>]
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#sobre-mi"
        aria-label="Bajar a Sobre mí"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted transition hover:text-fg md:block"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="size-5" />
      </motion.a>
    </section>
  );
}
