import type { Metadata, Viewport } from "next";
// Fuentes autoalojadas (sin peticiones a Google → mejor rendimiento y RGPD)
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import { profile } from "@/data/profile";
import "./globals.css";

const description =
  "Software Engineer y MSc en Big Data & Data Science. Desarrollo web full stack, ingeniería de datos e integración de IA.";

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description,
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description,
    type: "website",
    locale: "es_ES",
  },
  twitter: { card: "summary", title: profile.name, description },
};

export const viewport: Viewport = { themeColor: "#0a0b0f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="font-sans">{children}</body>
    </html>
  );
}
