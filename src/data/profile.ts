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
    "Ingeniero en Sistemas y MSc en Big Data & Data Science. Construyo productos de principio a fin: interfaces cuidadas, APIs robustas, modelos de ML en producción y asistentes con IA generativa.",
  about: [
    "Llevo más de 5 años desarrollando software entre Ecuador y España: desde apps multiplataforma y dashboards financieros hasta seguridad de bases de datos y despliegues en la nube.",
    "Hoy combino desarrollo full stack con ingeniería de datos e IA aplicada: SaaS multi-tenant, RAG, MLOps con Docker y despliegues en Google Cloud. Trabajo con spec-driven development y agentes de IA como Claude Code, y cuido la calidad (SonarQube, tests, accesibilidad) desde el primer día.",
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
    // Consultoría en Ávoris (grupo turístico). Revisa que puedas mencionar el cliente y añade métricas si las tienes.
    highlights: [
      "Consultor en Ávoris: diseño y desarrollo de un ATS (reclutamiento) multi-tenant con IA — análisis de CVs, matching candidato-vacante y preselección con validación humana conforme al EU AI Act y al RGPD.",
      "Impulso de la calidad del código: formación a los equipos de desarrollo, maquetación y diseño en SonarQube Cloud + Bitbucket y HTML semántico accesible.",
      "Trabajo ágil con Jira y desarrollo asistido por IA (spec-driven development).",
    ],
    stack: ["IA generativa", "SonarQube Cloud", "Bitbucket", "Jira", "Accesibilidad"],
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
  visual?: "chat" | "dashboard" | "match" | "rag" | "pipeline";
  status?: string;
  link?: string;
};

export const projects: Project[] = [
  {
    title: "Reporting financiero para cooperativas",
    tag: "SaaS · Data",
    status: "En producción · piloto",
    description:
      "Plataforma de reporting para cooperativas de ahorro y crédito reguladas por la SEPS (Ecuador). Sustituye un Power BI difícil de leer por 5 vistas orientadas a preguntas de negocio: cartera y riesgo, liquidez, rentabilidad y solidez, comparando cada entidad con su segmento. Datos públicos 2018-2026, exportación a Excel y 130+ tests automatizados. Desplegada en Google Cloud con un piloto en una cooperativa del Segmento 2.",
    stack: ["Python", "Streamlit", "pandas", "Pytest", "Docker", "Google Cloud"],
    visual: "dashboard",
  },
  {
    title: "ATS con IA",
    tag: "HR Tech · IA · Ávoris",
    status: "En desarrollo",
    description:
      "Sistema de reclutamiento multi-tenant donde la IA es parte del flujo de decisión: análisis de CVs, matching candidato-vacante, preselección y explicación de decisiones, siempre con validación humana. Reglas de cumplimiento configurables por país (RGPD, EU AI Act, LOPDP).",
    stack: ["LLMs", "Multi-tenant", "Human-in-the-loop", "RGPD / EU AI Act"],
    visual: "match",
  },
  {
    title: "Chatbot SaaS para negocios de servicios",
    tag: "SaaS · IA",
    status: "En desarrollo",
    description:
      "Asistente multi-tenant para salones de uñas y peluquerías por WhatsApp y web. Arquitectura híbrida: un wizard determinista gestiona reservas y catálogo (cero alucinaciones en precios y disponibilidad) y un LLM resuelve la conversación libre. Sincroniza las citas con Google y Apple Calendar.",
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Llama 3.3 (Groq)", "WhatsApp API", "Cloud Run", "Docker"],
    visual: "chat",
  },
  {
    title: "CumplirIA",
    tag: "RegTech · RAG",
    status: "MVP",
    description:
      "Copiloto de cumplimiento normativo para los oficiales de cumplimiento de cooperativas ecuatorianas (SEPS/UAFE): responde con citas a la normativa a partir de un corpus regulatorio curado y flujos especializados.",
    stack: ["RAG", "LLMs", "LlamaIndex / LangChain", "FastAPI", "Python"],
    visual: "rag",
  },
  {
    title: "Credit risk · pipeline de MLOps",
    tag: "ML · MLOps · TFM",
    status: "Trabajo Fin de Máster",
    description:
      "Modelo de riesgo crediticio llevado a producción en 7 fases: datos, experimentación, gobierno, empaquetado, CI/CD, despliegue y monitorización. Registro de modelos con alias champion y API de predicción en contenedores.",
    stack: ["Python", "LightGBM", "SHAP", "MLflow", "FastAPI", "Docker Compose"],
    visual: "pipeline",
  },
];

export const skills = [
  {
    area: "Frontend",
    icon: "layout",
    items: ["Angular", "TypeScript", "React", "Next.js", "Tailwind CSS", "Ionic", "Streamlit", "Accesibilidad (a11y)"],
  },
  {
    area: "Backend & APIs",
    icon: "server",
    items: ["Python", "FastAPI", "Node.js", "ASP.NET Core", "SQLAlchemy / Alembic", "REST", "JWT / OAuth2", "Webhooks"],
  },
  {
    area: "Datos & Machine Learning",
    icon: "database",
    items: ["pandas", "scikit-learn", "LightGBM / CatBoost", "SHAP", "MLflow", "Power BI", "PostgreSQL", "SQL Server", "MongoDB"],
  },
  {
    area: "IA generativa",
    icon: "brain",
    items: ["LLMs", "RAG", "LangChain / LlamaIndex", "Prompt engineering", "Agentes", "Claude Code"],
  },
  {
    area: "Cloud & DevOps",
    icon: "cloud",
    items: ["Docker", "Docker Compose", "Google Cloud (Cloud Run)", "AWS", "Azure", "Kubernetes", "GitHub Actions", "CI/CD"],
  },
  {
    area: "Calidad & método",
    icon: "check",
    items: ["SonarQube", "Pytest", "Jasmine / Karma", "Spec-driven development", "Scrum / Jira", "Git"],
  },
] as const;

export const education = [
  { school: "Universidad Autónoma de Madrid", degree: "Máster en Big Data y Data Science", period: "" },
  { school: "Universidad San Francisco de Quito", degree: "Data Science & Machine Learning · IA", period: "2023" },
  { school: "Universidad Técnica de Ambato", degree: "Ingeniería en Sistemas Computacionales e Informáticos", period: "2016 — 2021" },
];

export type Certification = {
  name: string;
  issuer: string;
  date?: string;
  url?: string;
  /** Imagen oficial del badge (se muestra en la franja destacada) */
  badge?: string;
  featured?: boolean;
};

export const certifications: Certification[] = [
  {
    name: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services",
    url: "https://www.credly.com/badges/04e075d0-f5f8-4b68-8d8a-cf7144e09de2",
    badge: "https://images.credly.com/images/4d4693bb-530e-4bca-9327-de07f3aa2348/linkedin_thumb_image.png",
    featured: true,
  },
  {
    name: "Manage Kubernetes in Google Cloud",
    issuer: "Google Cloud · Skill Badge",
    url: "https://www.credly.com/badges/ca632551-74d0-40c6-8290-a2f043f9bd88",
    badge: "https://images.credly.com/images/20cd679d-43c3-460e-979a-8feba38eaba6/linkedin_thumb_image.png",
    featured: true,
  },
  {
    name: "Data Science & Machine Learning",
    issuer: "Universidad San Francisco de Quito",
    date: "Dic 2023",
    url: "https://www.acreditta.com/credential/d26b9a21-8fcf-403a-a98a-401acaedc9f6",
    badge: "https://assets.acreditta.com/badge_templates/images/1288_badge_template_e0ce69b1-7b72-4cc8-8971-d84909d0eb04/medium.png",
    featured: true,
  },
  { name: "Google AI Fundamentals", issuer: "Google" },
  {
    name: "Technical Support Fundamentals",
    issuer: "Google · Coursera",
    url: "https://www.coursera.org/account/accomplishments/verify/MFPXHKMM4BBL",
  },
];

export const nav = [
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "experiencia", label: "Experiencia" },
  { id: "proyectos", label: "Proyectos" },
  { id: "stack", label: "Stack" },
  { id: "formacion", label: "Formación" },
];
