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
  // WhatsApp: número en formato internacional sin "+", espacios ni guiones.
  whatsapp: {
    number: "593987001566",
    message: "Hola Christian, he visto tu portfolio y me gustaría hablar contigo.",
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
  /** Cliente final cuando el trabajo es de consultoría */
  client?: string;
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
    client: "Ávoris",
    role: "Desarrollador de software",
    period: "Ago 2025 — Actualidad",
    location: "Madrid, España",
    current: true,
    highlights: [
      "Evolución de la plataforma web de las líneas de negocio de Ávoris (WelcomeBeds, Muchoviaje, Halcón Viajes, Tubillete) en productos de vuelos, coches de alquiler y SIMs.",
      "Contenerización con Docker y pipelines de CI/CD; formación a los equipos de desarrollo, maquetación y diseño en SonarQube Cloud + Bitbucket y HTML semántico accesible.",
      "Trabajo ágil con Jira y desarrollo asistido por IA (spec-driven development).",
    ],
    stack: ["Angular", "LLMs", "Docker", "CI/CD", "SonarQube Cloud", "Bitbucket", "Jira", "Accesibilidad"],
  },
  {
    company: "agap2 España",
    client: "Ávoris",
    role: "Desarrollador front-end",
    period: "Jun 2024 — Jul 2025",
    location: "España",
    highlights: [
      "Desarrollo front-end para varias líneas de negocio turísticas de Ávoris — WelcomeBeds, Muchoviaje, Halcón Viajes y Tubillete — en los productos de vuelos, coches de alquiler y SIMs.",
      "Construcción de web components en Angular reutilizables entre marcas, documentados y probados de forma aislada en Storybook.",
      "Gestión de estado reactiva con RxJS y Signals, y builds rápidos con Vite.",
      "Calidad con tests unitarios en Jasmine y end-to-end con Playwright integrados en CI/CD.",
    ],
    stack: ["Angular", "Web Components", "Storybook", "RxJS", "Signals", "Vite", "Jasmine", "Playwright"],
  },
  {
    company: "Cooperativa Credil Ltda.",
    role: "Analista de TI",
    period: "Feb 2023 — Jun 2024",
    location: "Ecuador",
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
    location: "Ecuador",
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
  visual?: "chat" | "chart" | "dashboard";
  status?: string;
  link?: string;
};

// Solo proyectos desplegados.
export const projects: Project[] = [
  {
    title: "Chatbot SaaS para negocios de servicios",
    tag: "SaaS · IA",
    status: "Desplegado",
    description:
      "Plataforma multi-tenant para peluquerías y salones de uñas: asistente con LLM en WhatsApp Business, reservas automáticas y sincronización con Google y Apple Calendar.",
    stack: ["FastAPI", "PostgreSQL", "LLM", "WhatsApp API", "Docker", "Cloud Run"],
    visual: "chat",
  },
  {
    title: "Reporting financiero para cooperativas",
    tag: "SaaS · Data",
    status: "En producción",
    description:
      "Dashboards de cartera, liquidez, rentabilidad y solidez para cooperativas reguladas por la SEPS (Ecuador), comparando cada entidad con su segmento.",
    stack: ["Python", "Streamlit", "pandas", "Pytest", "Google Cloud"],
    visual: "dashboard",
  },
  {
    title: "Modelo de credit scoring",
    tag: "Data Science · TFM",
    status: "Producción",
    description:
      "Modelo de riesgo crediticio con pipeline de preprocesado sin fugas de datos, gradient boosting y explicabilidad con SHAP, servido como API con MLflow y Docker.",
    stack: ["Python", "LightGBM", "SHAP", "MLflow", "FastAPI", "Docker"],
    visual: "chart",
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
  /** Nombre corto para la fila del hero */
  shortName?: string;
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
    shortName: "AWS AI Practitioner",
    issuer: "Amazon Web Services",
    url: "https://www.credly.com/badges/04e075d0-f5f8-4b68-8d8a-cf7144e09de2",
    badge: "https://images.credly.com/size/220x220/images/4d4693bb-530e-4bca-9327-de07f3aa2348/image.png",
    featured: true,
  },
  {
    name: "Manage Kubernetes in Google Cloud",
    shortName: "Kubernetes · Google Cloud",
    issuer: "Google Cloud · Skill Badge",
    url: "https://www.credly.com/badges/ca632551-74d0-40c6-8290-a2f043f9bd88",
    badge: "https://images.credly.com/size/220x220/images/20cd679d-43c3-460e-979a-8feba38eaba6/image.png",
    featured: true,
  },
  {
    name: "Data Science & Machine Learning",
    shortName: "Data Science & ML · USFQ",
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
