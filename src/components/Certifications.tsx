"use client";

import { useEffect, useRef, useState } from "react";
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

/** Bloque destacado de credenciales verificables, dentro del hero (primera pantalla) */
export default function HeroCerts() {
  const featured = certifications.filter((c) => c.featured);
  if (featured.length === 0) return null;
  return (
    <section
      aria-labelledby="hero-certs-title"
      className="relative rounded-3xl bg-gradient-to-br from-accent/60 via-line to-accent-2/40 p-px shadow-[0_0_60px_-20px] shadow-accent/50"
    >
      <div className="rounded-[calc(1.5rem-1px)] bg-surface/95 p-4 backdrop-blur sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 id="hero-certs-title" className="inline-flex items-center gap-2 font-display text-sm font-semibold">
            <Award className="size-4 text-accent" aria-hidden />
            Certificaciones verificadas
          </h2>
          <a href="#formacion" className="text-xs text-muted transition hover:text-accent">
            Ver todas →
          </a>
        </div>
        <ul className="grid gap-2.5 sm:grid-cols-3">
          {featured.map((c) => (
            <li key={c.name}>
              <a
                href={c.url}
                target="_blank"
                rel="noreferrer"
                title={`${c.name} — ${c.issuer}. Verificar credencial`}
                className="group flex h-full items-center gap-3 rounded-2xl border border-line bg-white/[0.03] p-2.5 transition hover:-translate-y-0.5 hover:border-accent/50 hover:bg-white/[0.06]"
              >
                <BadgeImage
                  cert={c}
                  className="size-12 shrink-0 rounded-lg transition duration-300 group-hover:scale-110 group-hover:-rotate-6"
                />
                <span className="min-w-0">
                  <span className="block text-sm leading-snug font-semibold">{c.shortName ?? c.name}</span>
                  <span className="mt-0.5 block text-xs text-muted">{c.issuer.split(" · ")[0]}</span>
                  <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400">
                    <BadgeCheck className="size-3.5" aria-hidden /> Verificable
                    <span className="sr-only">: abrir credencial de {c.name}</span>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
