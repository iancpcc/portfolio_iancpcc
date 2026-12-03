"use client";

import { MotionConfig } from "motion/react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import WhatsAppButton from "@/components/WhatsAppButton";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-bg"
      >
        Saltar al contenido
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="border-t border-line py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 text-xs text-muted sm:flex-row md:px-8">
          <p>© {new Date().getFullYear()} {profile.name}. Hecho con Next.js, Tailwind y Motion.</p>
          <a href="#inicio" className="transition hover:text-fg">Volver arriba ↑</a>
        </div>
      </footer>
      <WhatsAppButton />
    </MotionConfig>
  );
}
