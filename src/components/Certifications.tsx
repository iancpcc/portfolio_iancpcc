"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Award, BadgeCheck } from "lucide-react";
import { certifications, type Certification } from "@/data/profile";

/** Imagen del badge con fallback a icono si el host externo falla */
export function BadgeImage({ cert, className }: { cert: Certification; className?: string }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // Si la imagen falló antes de hidratar, onError no se dispara: lo comprobamos al montar
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  if (!cert.badge || failed)
    return (
      <span className={`inline-flex items-center justify-center rounded-full border border-line bg-surface-2 text-accent ${className}`}>
        <Award className="size-1/2" aria-hidden />
      </span>
    );
  return (
    <img
      ref={ref}
      src={cert.badge}
      alt=""
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-contain ${className}`}
    />
  );
}

/** Franja de credenciales verificables, justo después del hero */
export default function CertStrip() {
  const featured = certifications.filter((c) => c.featured);
  return (
    <section aria-label="Certificaciones destacadas" className="border-y border-line bg-surface/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-6 md:flex-row md:items-center md:gap-10 md:px-8">
        <p className="shrink-0 font-mono text-xs uppercase tracking-[0.2em] text-muted">Certificado por</p>
        <ul className="grid flex-1 gap-3 sm:grid-cols-3">
          {featured.map((c, i) => (
            <motion.li
              key={c.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
            >
              <a
                href={c.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-transparent p-2 transition hover:border-line hover:bg-white/[0.03]"
              >
                <BadgeImage cert={c} className="size-12 shrink-0 transition duration-300 group-hover:scale-110 group-hover:-rotate-6" />
                <span className="min-w-0">
                  <span className="line-clamp-2 block text-sm leading-snug font-medium">{c.name}</span>
                  <span className="flex items-center gap-1 text-xs text-muted">
                    <BadgeCheck className="size-3.5 text-emerald-400" aria-hidden /> Verificar · {c.issuer.split(" · ")[0]}
                  </span>
                </span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
