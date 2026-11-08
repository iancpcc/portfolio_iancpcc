// Todo el contenido del portfolio vive aquí. Edita este archivo para actualizar la web.

export const profile = {
  name: "Christian Paul",
  shortName: "Chris",
  role: "Software Engineer",
  headline: "Systems Engineer · MSc Big Data & Data Science",
  location: "Toledo, España",
  email: "ian.chasi1996@gmail.com",
  available: true,
  links: {
    linkedin: "https://www.linkedin.com/in/chris-chasi",
    github: "https://github.com/iancpcc",
  },
  // Pon aquí la ruta a tu CV actualizado (p. ej. "/cv/Christian-Paul-CV.pdf") para mostrar el botón de descarga.
  cv: null as string | null,
  roles: ["aplicaciones web", "productos SaaS", "soluciones de datos", "productos con IA"],
  intro:
    "Ingeniero en Sistemas y MSc en Big Data & Data Science. Construyo productos de principio a fin: interfaces cuidadas, APIs robustas y datos que se convierten en decisiones.",
  about: [
    "Llevo más de 5 años desarrollando software entre Ecuador y España: desde apps multiplataforma y dashboards financieros hasta seguridad de bases de datos y despliegues en la nube.",
    "Hoy combino desarrollo full stack con ingeniería de datos e IA aplicada. Me interesa construir productos útiles para negocios reales, con arquitectura limpia, buenas prácticas de calidad y accesibilidad desde el primer día.",
  ],
  stats: [
    { value: "5+", label: "años de experiencia" },
    { value: "2", label: "países" },
    { value: "MSc", label: "Big Data & Data Science" },
  ],
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  highlights: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "MinData",
    role: "Desarrollador de software",
    period: "Ago 2025 — Actualidad",
    location: "Madrid, España",
    current: true,
    // TODO: añade 2-3 logros concretos (idealmente con métricas).
    highlights: [],
    stack: [],
  },
  {
    company: "agap2 España",
    role: "Desarrollador front-end",
    period: "Jun 2024 — Jul 2025",
    location: "España",
    // TODO: añade 2-3 logros concretos (idealmente con métricas).
    highlights: [],
    stack: [],
  },
  {
    company: "Cooperativa Credil Ltda.",
    role: "Analista de TI",
    period: "Feb 2023 — Jun 2024",
    location: "Izamba, Ecuador",
    highlights: [
      "Gestión de usuarios y accesos con Active Directory y SQL Server, mejorando la seguridad un 60%.",
      "Encriptación (TDE) y enmascaramiento de datos sensibles.",
      "Backups automatizados en Azure para garantizar alta disponibilidad.",
      "Aplicaciones Angular desplegadas en IIS con un 99,9% de uptime.",
    ],
    stack: ["SQL Server", "Azure", "Angular", "IIS", "Active Directory"],
  },
  {
    company: "Cooperativa Credil Ltda.",
    role: "Analista de programación",
    period: "Feb 2023 — Feb 2024",
    location: "Ambato, Ecuador",
    highlights: [
      "Dashboards financieros con Angular 17, Tailwind, Chart.js y Power BI.",
      "APIs REST con ASP.NET Core y JWT; optimización de consultas T-SQL.",
    ],
    stack: ["Angular", "ASP.NET Core", "T-SQL", "Power BI"],
  },
  {
    company: "Black Level Tech",
    role: "Programador full stack",
    period: "Ene 2021 — Ene 2023",
    location: "Ecuador",
    highlights: [
      "Apps multiplataforma con Angular, Angular Material, Ionic y Firebase.",
      "Migración de código legacy a Angular con tests en Jasmine/Karma.",
      "Notificaciones push con Node.js, OneSignal, FCM y MongoDB.",
    ],
    stack: ["Angular", "Ionic", "Firebase", "Node.js", "MongoDB"],
  },
];

export type Project = {
  title: string;
  tag: string;
  description: string;
  stack: string[];
  image?: string;
  /** "contain" para ilustraciones/iconos, "cover" para capturas */
  imageFit?: "cover" | "contain";
  /** Visual generado si no hay imagen */
  visual?: "chat" | "chart";
  status?: string;
  link?: string;
};

export const projects: Project[] = [
  {
    title: "Chatbot SaaS para negocios de servicios",
    tag: "SaaS · IA",
    status: "En desarrollo",
    description:
      "Plataforma multi-tenant para peluquerías y salones de uñas: asistente con LLM en WhatsApp Business, reservas automáticas y sincronización con Google y Apple Calendar.",
    stack: ["LLM", "WhatsApp API", "PostgreSQL", "Arquitectura event-driven"],
    visual: "chat",
  },
  {
    title: "Modelo de credit scoring",
    tag: "Data Science · TFM",
    status: "Trabajo Fin de Máster",
    description:
      "Modelo de riesgo crediticio con pipeline de preprocesado sin fugas de datos, modelos de gradient boosting y explicabilidad con SHAP.",
    stack: ["Python", "LightGBM", "CatBoost", "SHAP"],
    visual: "chart",
  },
  {
    title: "Barrio Seguro",
    tag: "Móvil",
    description:
      "App tipo botón de pánico para la Policía: envío y recepción de alertas de auxilio con notificaciones push y mapas en tiempo real. Publicada en Play Store.",
    stack: ["Ionic", "Node.js", "MongoDB", "Mapbox"],
    image: "/img/bseguro.png",
    imageFit: "contain",
  },
  {
    title: "Monitor de casos COVID-19",
    tag: "Web · Sector público",
    description:
      "Panel de administración con mapas de calor para el seguimiento de casos en el municipio de Ambato.",
    stack: ["Angular", "Laravel", "Leaflet", "Mapbox"],
    image: "/img/vinculacion.png",
  },
];

export const skills = [
  {
    area: "Frontend",
    icon: "layout",
    items: ["Angular", "TypeScript", "React", "Next.js", "Tailwind CSS", "Ionic", "Accesibilidad (a11y)"],
  },
  {
    area: "Backend",
    icon: "server",
    items: ["Node.js", "ASP.NET Core", "REST APIs", "JWT / OAuth2", "Firebase"],
  },
  {
    area: "Datos & IA",
    icon: "brain",
    items: ["Python", "Machine Learning", "SHAP", "Power BI", "LLMs", "SQL Server", "PostgreSQL", "MongoDB"],
  },
  {
    area: "Cloud & DevOps",
    icon: "cloud",
    items: ["AWS", "Azure", "Google Cloud", "Kubernetes", "CI/CD", "SonarQube"],
  },
] as const;

export const education = [
  { school: "Universidad Autónoma de Madrid", degree: "Máster en Big Data y Data Science", period: "" },
  { school: "Universidad San Francisco de Quito", degree: "Data Science & Machine Learning · IA", period: "2023" },
  { school: "Universidad Técnica de Ambato", degree: "Ingeniería en Sistemas Computacionales e Informáticos", period: "2016 — 2021" },
];

export const certifications = [
  "AWS Certified AI Practitioner",
  "Google AI Fundamentals",
  "Manage Kubernetes in Google Cloud",
  "Data Science",
  "Technical Support Fundamentals",
];

export const nav = [
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "experiencia", label: "Experiencia" },
  { id: "proyectos", label: "Proyectos" },
  { id: "stack", label: "Stack" },
  { id: "formacion", label: "Formación" },
];
