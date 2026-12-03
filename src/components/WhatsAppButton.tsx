"use client";

import { motion } from "motion/react";
import { profile } from "@/data/profile";
import { WhatsAppIcon } from "./ui";

const href = `https://wa.me/${profile.whatsapp.number}?text=${encodeURIComponent(profile.whatsapp.message)}`;

/** Botón flotante para abrir un chat de WhatsApp con mensaje prellenado */
export default function WhatsAppButton() {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbeme por WhatsApp (se abre en una pestaña nueva)"
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-3 md:right-8 md:bottom-8"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-full border border-line bg-surface-2/95 px-3.5 py-2 text-sm font-medium opacity-0 shadow-lg backdrop-blur transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block">
        ¿Hablamos por WhatsApp?
      </span>
      <span className="relative flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgb(37_211_102/0.7)] transition duration-300 group-hover:scale-110 group-focus-visible:ring-2 group-focus-visible:ring-white">
        <span aria-hidden className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 motion-safe:animate-ping [animation-duration:2.5s]" />
        <WhatsAppIcon className="relative size-7" />
      </span>
    </motion.a>
  );
}
